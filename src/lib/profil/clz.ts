import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { REGIONS, type Region } from "@/lib/catalogue/types";
import type { JeuClz, SortieClz } from "@/lib/collection/clz";
import { TAG_CATALOGUE } from "@/lib/statistiques/charger";
import { toutesLesPages } from "@/lib/supabase/pages";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import type { Database } from "@/types/database";

type LigneJeuClz = {
  id: string;
  slug: string;
  consoles: { slug: string; nom: string };
  releases: {
    region: Region;
    sortie: boolean;
    titre: string | null;
    titre_romanise: string | null;
  }[];
};

const NON_SORTI: SortieClz = {
  sortie: false,
  titre: null,
  titreRomanise: null,
};

async function lireCatalogueClz(
  supabase: SupabaseClient<Database>,
): Promise<JeuClz[]> {
  const lignes = await toutesLesPages<LigneJeuClz>(
    (de, a) =>
      supabase
        .from("games")
        .select(
          "id, slug, consoles!inner(slug, nom), releases(region, sortie, titre, titre_romanise)",
        )
        .order("id")
        .range(de, a)
        .overrideTypes<LigneJeuClz[], { merge: false }>(),
    "Catalogue CLZ",
    2,
  );

  return lignes.map((l) => {
    const parRegion = new Map(l.releases.map((r) => [r.region, r]));
    const sorties = Object.fromEntries(
      REGIONS.map((r) => {
        const s = parRegion.get(r);
        return [
          r,
          s
            ? {
                sortie: s.sortie,
                titre: s.titre,
                titreRomanise: s.titre_romanise,
              }
            : NON_SORTI,
        ];
      }),
    ) as Record<Region, SortieClz>;
    return {
      id: l.id,
      slug: l.slug,
      console: { slug: l.consoles.slug, nom: l.consoles.nom },
      sorties,
    };
  });
}

/** Catalogue léger (titres et sorties par console) mis en cache 5 min (ADR-11, étiquette `catalogue`). */
export const chargerCatalogueClz = unstable_cache(
  () => lireCatalogueClz(createSupabasePublicClient()),
  ["profil-clz-catalogue"],
  { revalidate: 300, tags: [TAG_CATALOGUE] },
);

/** Possessions de jeux du compte connecté (RLS 0012 : uniquement ses lignes). */
export async function chargerPossessionsJeux(
  supabase: SupabaseClient<Database>,
): Promise<{ game_id: string; region: Region }[]> {
  return toutesLesPages<{ game_id: string; region: Region }>(
    (de, a) =>
      supabase
        .from("possessions")
        .select("game_id, region")
        .order("game_id")
        .order("region")
        .range(de, a),
    "Possessions CLZ",
  );
}
