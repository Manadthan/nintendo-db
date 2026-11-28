"use server";

import { revalidatePath } from "next/cache";
import { REGIONS, type Region } from "@/lib/catalogue/types";
import { cleVersion, type Version } from "@/lib/collection/collection";
import { cheminPublic } from "@/lib/profil/adresse";
import { chargerPossessionsJeux } from "@/lib/profil/clz";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ResultatSynchroClz =
  | { ok: true; ajoutes: number; retires: number }
  | { ok: false; erreur: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TAILLE_LOT = 100;

function validerVersions(liste: unknown): Version[] {
  if (!Array.isArray(liste)) return [];
  const vus = new Set<string>();
  const valides: Version[] = [];
  for (const item of liste) {
    if (!item || typeof item !== "object") continue;
    const { gameId, region } = item as { gameId?: unknown; region?: unknown };
    if (
      typeof gameId !== "string" ||
      !UUID.test(gameId) ||
      typeof region !== "string" ||
      !REGIONS.includes(region as Region)
    ) {
      continue;
    }
    const r = region as Region;
    const cle = cleVersion(gameId, r);
    if (vus.has(cle)) continue;
    vus.add(cle);
    valides.push({ gameId, region: r });
  }
  return valides;
}

/**
 * Applique les ajouts et retraits choisis dans l'aperçu CLZ (US-34).
 * Vérifie la session et écrit uniquement dans `possessions` du compte connecté (RLS 0012).
 * Les jeux ajoutés sont automatiquement retirés de `souhaits` par le trigger de la base (0038).
 */
export async function synchroniserCollectionClz(entree: {
  ajouts: Version[];
  retraits: Version[];
}): Promise<ResultatSynchroClz> {
  const ajoutsDemandes = validerVersions(entree?.ajouts);
  const retraitsDemandes = validerVersions(entree?.retraits);
  if (ajoutsDemandes.length === 0 && retraitsDemandes.length === 0) {
    return { ok: true, ajoutes: 0, retires: 0 };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { ok: false, erreur: "Connexion requise." };

    const existantes = await chargerPossessionsJeux(supabase);
    const clesExistantes = new Set(
      existantes.map((l) => cleVersion(l.game_id, l.region)),
    );

    const aAjouter = ajoutsDemandes.filter(
      (v) => !clesExistantes.has(cleVersion(v.gameId, v.region)),
    );
    const aRetirer = retraitsDemandes.filter((v) =>
      clesExistantes.has(cleVersion(v.gameId, v.region)),
    );

    for (let i = 0; i < aAjouter.length; i += TAILLE_LOT) {
      const lot = aAjouter.slice(i, i + TAILLE_LOT).map((v) => ({
        user_id: user.id,
        game_id: v.gameId,
        region: v.region,
      }));
      const { error } = await supabase.from("possessions").insert(lot);
      if (error && error.code !== "23505") {
        return {
          ok: false,
          erreur: `Ajout impossible : ${error.message}`,
        };
      }
    }

    for (const region of REGIONS) {
      const ids = aRetirer
        .filter((v) => v.region === region)
        .map((v) => v.gameId);
      for (let i = 0; i < ids.length; i += TAILLE_LOT) {
        const { error } = await supabase
          .from("possessions")
          .delete()
          .eq("user_id", user.id)
          .eq("region", region)
          .in("game_id", ids.slice(i, i + TAILLE_LOT));
        if (error) {
          return {
            ok: false,
            erreur: `Retrait impossible : ${error.message}`,
          };
        }
      }
    }

    const { data: profil } = await supabase
      .from("profils")
      .select("pseudo")
      .eq("user_id", user.id)
      .maybeSingle();

    revalidatePath("/profil");
    revalidatePath("/profil/clz");
    if (profil) revalidatePath(cheminPublic(profil.pseudo));

    return {
      ok: true,
      ajoutes: aAjouter.length,
      retires: aRetirer.length,
    };
  } catch (e) {
    return {
      ok: false,
      erreur: `Synchronisation impossible : ${(e as Error).message}`,
    };
  }
}
