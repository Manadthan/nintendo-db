"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { synchroniserCollectionClz } from "@/app/actions/clz";
import { REGIONS, type Region } from "@/lib/catalogue/types";
import {
  analyserClz,
  lireFichierClz,
  titreJeuPourRegion,
  type JeuClz,
  type LigneClz,
  type SourceRegion,
} from "@/lib/collection/clz";
import { cleVersion, type Version } from "@/lib/collection/collection";
import { rechargerCollection } from "@/lib/collection/navigateur";

const CLE_DERNIERE_SYNCHRO = "nintendo-db:clz-derniere-synchro";
const abonnesSynchro = new Set<() => void>();

function lireDerniereSynchro(): string | null {
  try {
    return window.localStorage.getItem(CLE_DERNIERE_SYNCHRO);
  } catch {
    return null;
  }
}

function ecrireDerniereSynchro(iso: string) {
  try {
    window.localStorage.setItem(CLE_DERNIERE_SYNCHRO, iso);
  } catch {
    // Stockage local indisponible (navigation privée stricte) : sans incidence.
  }
  for (const rappel of abonnesSynchro) rappel();
}

function abonnerDerniereSynchro(rappel: () => void) {
  abonnesSynchro.add(rappel);
  return () => {
    abonnesSynchro.delete(rappel);
  };
}

const LIBELLE_SOURCE: Record<SourceRegion, string | null> = {
  clz: null,
  console: "Console JAP",
  jan: "Code-barres JAP",
  unique: "Sortie unique",
  defaut: "Par défaut",
};

const pluriel = (n: number, singulier: string, motPluriel = `${singulier}s`) =>
  `${n} ${n > 1 ? motPluriel : singulier}`;

function formaterDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Synchronisation CLZ (US-34) : lecture locale du fichier XML / CSV, aperçu, puis écriture dans `possessions`. */
export function SynchronisationClz({
  jeux,
  possessionsInitiales,
}: {
  jeux: JeuClz[];
  possessionsInitiales: { game_id: string; region: Region }[];
}) {
  const [possessions, setPossessions] = useState<ReadonlySet<string>>(
    () =>
      new Set(possessionsInitiales.map((p) => cleVersion(p.game_id, p.region))),
  );
  const [lignesClz, setLignesClz] = useState<LigneClz[] | null>(null);
  const [nomFichier, setNomFichier] = useState<string | null>(null);
  const [erreurFichier, setErreurFichier] = useState<string | null>(null);
  const [regionDefaut, setRegionDefaut] = useState<Region>("PAL");
  const [ajoutsDecoches, setAjoutsDecoches] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [regionsModifiees, setRegionsModifiees] = useState<
    Readonly<Record<string, Region>>
  >({});
  const [retraitsCoches, setRetraitsCoches] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [filtreNintendoSeul, setFiltreNintendoSeul] = useState(true);
  const [enCours, setEnCours] = useState(false);
  const [resultat, setResultat] = useState<{
    ajoutes: number;
    retires: number;
  } | null>(null);
  const [erreurEnvoi, setErreurEnvoi] = useState<string | null>(null);
  const derniereSynchro = useSyncExternalStore(
    abonnerDerniereSynchro,
    lireDerniereSynchro,
    () => null,
  );

  const jeuxParId = useMemo(() => new Map(jeux.map((j) => [j.id, j])), [jeux]);

  const apercu = useMemo(
    () =>
      lignesClz
        ? analyserClz(lignesClz, jeux, possessions, regionDefaut)
        : null,
    [lignesClz, jeux, possessions, regionDefaut],
  );

  async function choisirFichier(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    setErreurFichier(null);
    setErreurEnvoi(null);
    setResultat(null);
    try {
      const texte = await fichier.text();
      const lignes = lireFichierClz(texte, fichier.name);
      setLignesClz(lignes);
      setNomFichier(fichier.name);
      setAjoutsDecoches(new Set());
      setRegionsModifiees({});
      setRetraitsCoches(new Set());
    } catch (err) {
      setLignesClz(null);
      setNomFichier(null);
      setErreurFichier((err as Error).message);
    }
  }

  function basculerAjout(cle: string) {
    setAjoutsDecoches((precedent) => {
      const suite = new Set(precedent);
      if (suite.has(cle)) suite.delete(cle);
      else suite.add(cle);
      return suite;
    });
  }

  function basculerRetrait(cle: string) {
    setRetraitsCoches((precedent) => {
      const suite = new Set(precedent);
      if (suite.has(cle)) suite.delete(cle);
      else suite.add(cle);
      return suite;
    });
  }

  const ajoutsSelectionnes: Version[] = useMemo(() => {
    if (!apercu) return [];
    const vus = new Set<string>();
    const liste: Version[] = [];
    for (const a of apercu.ajouts) {
      if (ajoutsDecoches.has(a.cle)) continue;
      const region = regionsModifiees[a.cle] ?? a.region;
      const cleFinale = cleVersion(a.gameId, region);
      if (possessions.has(cleFinale) || vus.has(cleFinale)) continue;
      vus.add(cleFinale);
      liste.push({ gameId: a.gameId, region });
    }
    return liste;
  }, [apercu, ajoutsDecoches, regionsModifiees, possessions]);

  const retraitsSelectionnes: Version[] = useMemo(() => {
    if (!apercu) return [];
    return apercu.retraits
      .filter((r) => retraitsCoches.has(r.cle))
      .map((r) => ({ gameId: r.gameId, region: r.region }));
  }, [apercu, retraitsCoches]);

  async function appliquer() {
    if (
      enCours ||
      (ajoutsSelectionnes.length === 0 && retraitsSelectionnes.length === 0)
    ) {
      return;
    }
    setEnCours(true);
    setErreurEnvoi(null);
    setResultat(null);
    try {
      const res = await synchroniserCollectionClz({
        ajouts: ajoutsSelectionnes,
        retraits: retraitsSelectionnes,
      });
      if (!res.ok) {
        setErreurEnvoi(res.erreur);
        return;
      }
      setPossessions((precedent) => {
        const suite = new Set(precedent);
        for (const a of ajoutsSelectionnes)
          suite.add(cleVersion(a.gameId, a.region));
        for (const r of retraitsSelectionnes)
          suite.delete(cleVersion(r.gameId, r.region));
        return suite;
      });
      setAjoutsDecoches(new Set());
      setRegionsModifiees({});
      setRetraitsCoches(new Set());
      setResultat({ ajoutes: res.ajoutes, retires: res.retires });
      ecrireDerniereSynchro(new Date().toISOString());
      void rechargerCollection().catch(() => {});
    } catch (err) {
      setErreurEnvoi(`Synchronisation impossible : ${(err as Error).message}`);
    } finally {
      setEnCours(false);
    }
  }

  const nonReconnusAffiches = useMemo(() => {
    if (!apercu) return [];
    return filtreNintendoSeul
      ? apercu.nonReconnus.filter((n) => n.editeurNintendo)
      : apercu.nonReconnus;
  }, [apercu, filtreNintendoSeul]);

  return (
    <div className="flex flex-col gap-4">
      <section
        aria-label="Fichier CLZ"
        className="flex flex-col gap-3 rounded-xl border border-bordure bg-carte p-4"
      >
        <div className="flex flex-col gap-1">
          <h1 className="font-titre text-[24px] leading-tight font-bold tracking-tight">
            Synchroniser avec CLZ
          </h1>
          <p className="text-sm text-texte-doux">
            Importez un export <strong>XML</strong> (recommandé, avec les
            régions et le statut) ou <strong>CSV</strong> depuis CLZ Cloud pour
            mettre à jour vos coches « Je l&apos;ai ».
          </p>
          {derniereSynchro && (
            <p className="text-xs text-texte-discret">
              Dernière synchronisation sur cet appareil :{" "}
              {formaterDate(derniereSynchro)}
            </p>
          )}
        </div>

        <details className="rounded-[10px] border border-bordure bg-surface px-3 py-2 text-sm">
          <summary className="cursor-pointer font-semibold">
            Comment exporter depuis CLZ Cloud ?
          </summary>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-texte-doux">
            <li>
              Connectez-vous sur <strong>cloud.clz.com</strong> dans Safari.
            </li>
            <li>
              Ouvrez le menu <strong>Export</strong> et choisissez{" "}
              <strong>Export to XML</strong> (ou <strong>CSV</strong> avec la
              colonne <em>Region</em>).
            </li>
            <li>Sélectionnez le fichier téléchargé ci-dessous.</li>
          </ol>
        </details>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="fichier-clz"
            className="text-[13px] font-semibold text-texte-doux"
          >
            Fichier d&apos;export CLZ (.xml ou .csv)
          </label>
          <input
            id="fichier-clz"
            type="file"
            accept=".xml,.csv,.txt,text/csv,application/xml,text/xml"
            onChange={choisirFichier}
            className="block w-full cursor-pointer rounded-[10px] border border-champ bg-carte p-2.5 text-sm text-texte file:mr-3 file:min-h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-inverse"
          />
          {nomFichier && (
            <p className="text-xs text-texte-discret">
              Fichier chargé : {nomFichier}
            </p>
          )}
        </div>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="text-[13px] font-semibold text-texte-doux">
            Région par défaut (si absente du fichier CLZ)
          </legend>
          <div className="grid grid-cols-3 gap-1 rounded-[10px] bg-segment p-1">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={regionDefaut === r}
                onClick={() => {
                  setRegionDefaut(r);
                  setRegionsModifiees({});
                  setAjoutsDecoches(new Set());
                }}
                className={`min-h-10 rounded-lg text-sm font-semibold transition-colors ${
                  regionDefaut === r
                    ? "bg-carte text-texte shadow-xs"
                    : "text-texte-doux"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>

        {erreurFichier && (
          <p
            role="alert"
            className="rounded-[10px] border border-erreur-bordure bg-erreur-fond px-3 py-2.5 text-sm text-erreur"
          >
            {erreurFichier}
          </p>
        )}
      </section>

      {resultat && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-xl border border-possede bg-carte p-4 text-sm"
        >
          <p className="font-semibold text-possede">
            Synchronisation enregistrée : {pluriel(resultat.ajoutes, "ajout")},{" "}
            {pluriel(resultat.retires, "retrait")}.
          </p>
          <div className="flex gap-3">
            <Link href="/profil" className="font-semibold text-accent">
              Voir mon profil
            </Link>
            <Link href="/" className="font-semibold text-accent">
              Retour au catalogue
            </Link>
          </div>
        </div>
      )}

      {erreurEnvoi && (
        <p
          role="alert"
          className="rounded-[10px] border border-erreur-bordure bg-erreur-fond px-3 py-2.5 text-sm text-erreur"
        >
          {erreurEnvoi}
        </p>
      )}

      {apercu && (
        <>
          <section
            aria-label="Résumé de l'analyse CLZ"
            className="flex flex-col gap-3 rounded-xl border border-bordure bg-carte p-4"
          >
            <h2 className="font-titre text-lg font-bold">Aperçu</h2>
            <dl className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
              <div className="rounded-[10px] border border-bordure p-2.5">
                <dt className="text-xs text-texte-doux">À ajouter</dt>
                <dd className="font-titre text-2xl font-bold text-possede">
                  {apercu.ajouts.length}
                </dd>
              </div>
              <div className="rounded-[10px] border border-bordure p-2.5">
                <dt className="text-xs text-texte-doux">Déjà cochés</dt>
                <dd className="font-titre text-2xl font-bold">
                  {apercu.dejaPresents}
                </dd>
              </div>
              <div className="rounded-[10px] border border-bordure p-2.5">
                <dt className="text-xs text-texte-doux">Absents de CLZ</dt>
                <dd className="font-titre text-2xl font-bold">
                  {apercu.retraits.length}
                </dd>
              </div>
              <div className="rounded-[10px] border border-bordure p-2.5">
                <dt className="text-xs text-texte-doux">Non reconnus</dt>
                <dd className="font-titre text-2xl font-bold text-texte-doux">
                  {apercu.nonReconnus.length}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-texte-discret">
              {pluriel(apercu.totalLignes, "ligne lue", "lignes lues")}
              {apercu.horsNintendo > 0 &&
                ` · ${pluriel(apercu.horsNintendo, "jeu hors consoles Nintendo ignoré", "jeux hors consoles Nintendo ignorés")}`}
              {apercu.horsCollection > 0 &&
                ` · ${pluriel(apercu.horsCollection, "jeu hors collection ignoré", "jeux hors collection ignorés")}`}
            </p>
          </section>

          {apercu.ajouts.length > 0 && (
            <section
              aria-label="Jeux à ajouter"
              className="flex flex-col gap-3 rounded-xl border border-bordure bg-carte p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-titre text-lg font-bold">
                  À ajouter ({ajoutsSelectionnes.length} /{" "}
                  {apercu.ajouts.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setAjoutsDecoches(
                      ajoutsDecoches.size === 0
                        ? new Set(apercu.ajouts.map((a) => a.cle))
                        : new Set(),
                    )
                  }
                  className="min-h-11 px-2 text-xs font-semibold text-accent"
                >
                  {ajoutsDecoches.size === 0 ? "Tout décocher" : "Tout cocher"}
                </button>
              </div>

              <ul className="divide-y divide-separateur">
                {apercu.ajouts.map((a) => {
                  const coche = !ajoutsDecoches.has(a.cle);
                  const regionChoisie = regionsModifiees[a.cle] ?? a.region;
                  const jeuObjet = jeuxParId.get(a.gameId);
                  const titreAffiche = jeuObjet
                    ? titreJeuPourRegion(jeuObjet, regionChoisie)
                    : a.titre;
                  const dejaPossedeAvecRegion = possessions.has(
                    cleVersion(a.gameId, regionChoisie),
                  );
                  const noteSource =
                    regionsModifiees[a.cle] &&
                    regionsModifiees[a.cle] !== a.region
                      ? "Modifiée"
                      : LIBELLE_SOURCE[a.sourceRegion];

                  return (
                    <li
                      key={a.cle}
                      className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={coche && !dejaPossedeAvecRegion}
                          disabled={dejaPossedeAvecRegion}
                          onChange={() => basculerAjout(a.cle)}
                          aria-label={`Ajouter ${titreAffiche} (${a.console.nom}, ${regionChoisie})`}
                          className="mt-1 size-5 shrink-0 accent-possede"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Link
                              href={`/jeux/${a.console.slug}/${a.slug}`}
                              className="text-sm font-semibold text-texte hover:text-accent"
                            >
                              {titreAffiche}
                            </Link>
                            {a.approche && (
                              <span
                                title="Rapprochement approché : vérifiez que c'est bien le même jeu"
                                className="rounded bg-avenir-fond px-1.5 py-0.5 text-[11px] font-semibold text-avenir"
                              >
                                ≈
                              </span>
                            )}
                            {a.occurrences > 1 && (
                              <span className="rounded bg-surface px-1.5 py-0.5 text-[11px] font-semibold text-texte-doux">
                                ×{a.occurrences}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-texte-doux">
                            {a.console.nom}
                            {noteSource ? ` · ${noteSource}` : ""}
                            {dejaPossedeAvecRegion
                              ? " · Déjà dans ta collection"
                              : ""}
                          </p>
                          {(a.approche ||
                            a.titreClz.toLowerCase() !==
                              titreAffiche.toLowerCase()) && (
                            <p className="text-xs text-texte-discret">
                              CLZ : {a.titreClz}
                            </p>
                          )}
                        </div>
                      </div>

                      {a.sortiesDisponibles.length > 1 ? (
                        <div
                          role="group"
                          aria-label={`Région pour ${titreAffiche}`}
                          className="flex gap-1.5 pl-8"
                        >
                          {a.sortiesDisponibles.map((r) => (
                            <button
                              key={r}
                              type="button"
                              aria-pressed={regionChoisie === r}
                              onClick={() =>
                                setRegionsModifiees((prec) => ({
                                  ...prec,
                                  [a.cle]: r,
                                }))
                              }
                              className={`min-h-9 rounded-lg border px-2.5 text-xs font-semibold ${
                                regionChoisie === r
                                  ? "border-possede bg-possede text-inverse"
                                  : "border-bordure bg-carte text-texte-doux"
                              }`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="ml-8 w-fit rounded border border-possede px-1.5 py-0.5 text-[11px] font-semibold text-possede">
                          {regionChoisie}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {apercu.retraits.length > 0 && (
            <section
              aria-label="Jeux absents de CLZ"
              className="flex flex-col gap-3 rounded-xl border border-bordure bg-carte p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-titre text-lg font-bold">
                    Absents de CLZ ({retraitsSelectionnes.length} /{" "}
                    {apercu.retraits.length})
                  </h2>
                  <p className="text-xs text-texte-doux">
                    Décochés par sécurité : cochez uniquement les jeux vendus ou
                    retirés de votre collection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setRetraitsCoches(
                      retraitsCoches.size === apercu.retraits.length
                        ? new Set()
                        : new Set(apercu.retraits.map((r) => r.cle)),
                    )
                  }
                  className="min-h-11 shrink-0 px-2 text-xs font-semibold text-accent"
                >
                  {retraitsCoches.size === apercu.retraits.length
                    ? "Tout décocher"
                    : "Tout cocher"}
                </button>
              </div>

              <ul className="divide-y divide-separateur">
                {apercu.retraits.map((r) => (
                  <li key={r.cle} className="flex items-start gap-3 py-2.5">
                    <input
                      type="checkbox"
                      checked={retraitsCoches.has(r.cle)}
                      onChange={() => basculerRetrait(r.cle)}
                      aria-label={`Retirer ${r.titre} (${r.console.nom}, ${r.region})`}
                      className="mt-1 size-5 shrink-0 accent-erreur"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{r.titre}</p>
                      <p className="text-xs text-texte-doux">
                        {r.console.nom} · {r.region}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {apercu.ajouts.length === 0 && apercu.retraits.length === 0 && (
            <p className="rounded-xl border border-bordure bg-carte p-4 text-sm text-texte-doux">
              Votre collection Nintendo DB est déjà synchronisée avec ce fichier
              CLZ.
            </p>
          )}

          {(apercu.ajouts.length > 0 || apercu.retraits.length > 0) && (
            <button
              type="button"
              disabled={
                enCours ||
                (ajoutsSelectionnes.length === 0 &&
                  retraitsSelectionnes.length === 0)
              }
              onClick={appliquer}
              className="h-12 w-full rounded-xl bg-accent px-4 text-base font-semibold text-inverse disabled:opacity-50"
            >
              {enCours
                ? "Synchronisation en cours…"
                : `Appliquer la synchronisation (+${ajoutsSelectionnes.length}${retraitsSelectionnes.length > 0 ? ` / -${retraitsSelectionnes.length}` : ""})`}
            </button>
          )}

          {apercu.nonReconnus.length > 0 && (
            <details className="rounded-xl border border-bordure bg-carte p-4">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-semibold">
                <span>
                  Non reconnus sur consoles Nintendo (
                  {apercu.nonReconnus.length})
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-3">
                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-texte-doux">
                  <input
                    type="checkbox"
                    checked={filtreNintendoSeul}
                    onChange={(e) => setFiltreNintendoSeul(e.target.checked)}
                    className="size-4 accent-accent"
                  />
                  Afficher seulement les jeux avec éditeur Nintendo (ou vide)
                  dans CLZ (
                  {apercu.nonReconnus.filter((n) => n.editeurNintendo).length})
                </label>
                {nonReconnusAffiches.length === 0 ? (
                  <p className="text-xs text-texte-discret">
                    Aucun jeu avec éditeur Nintendo n&apos;a été manqué. Les
                    autres lignes sont des jeux d&apos;éditeurs tiers hors
                    catalogue Nintendo DB.
                  </p>
                ) : (
                  <ul className="divide-y divide-separateur text-sm">
                    {nonReconnusAffiches.map((n, i) => (
                      <li
                        key={`${n.plateforme}-${n.titre}-${i}`}
                        className="flex items-center justify-between gap-2 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium">{n.titre}</p>
                          <p className="truncate text-xs text-texte-doux">
                            {n.plateforme}
                            {n.editeur ? ` · ${n.editeur}` : ""}
                            {n.regionBrute ? ` · ${n.regionBrute}` : ""}
                          </p>
                        </div>
                        <Link
                          href={`/?console=${encodeURIComponent(n.consoleSlug)}&q=${encodeURIComponent(n.titre)}`}
                          className="shrink-0 text-xs font-semibold text-accent"
                        >
                          Chercher
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}
