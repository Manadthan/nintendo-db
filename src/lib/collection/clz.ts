import { PREFERENCE_TOUS, REGIONS, type Region } from "@/lib/catalogue/types";
import { normaliser } from "@/lib/recherche/normaliser";
import { cleVersion } from "./collection";

/**
 * Synchronisation d'une collection depuis un export CLZ Games (US-34, DESIGN ADR-22) :
 * lecture des exports CSV et XML de CLZ Cloud, rapprochement avec le catalogue Nintendo DB
 * (console + titre + région), et calcul des ajouts / retraits à appliquer dans `possessions`.
 * Fonctions pures utilisables dans le navigateur comme en tests unitaires.
 */

export type LigneClz = {
  plateforme: string;
  titre: string;
  regionBrute: string | null;
  editeur: string | null;
  upc: string | null;
  statut: string | null;
};

export type SortieClz = {
  sortie: boolean;
  titre: string | null;
  titreRomanise: string | null;
};

export type JeuClz = {
  id: string;
  slug: string;
  console: { slug: string; nom: string };
  sorties: Record<Region, SortieClz>;
};

/** D'où vient la région proposée pour une ligne CLZ. */
export type SourceRegion = "clz" | "console" | "jan" | "unique" | "defaut";

export type PropositionAjout = {
  /** Clé unique `${gameId}:${region}` dans l'ensemble des possessions. */
  cle: string;
  gameId: string;
  slug: string;
  console: { slug: string; nom: string };
  /** Titre du jeu dans Nintendo DB pour la région choisie. */
  titre: string;
  /** Titre tel qu'il apparaît dans le fichier CLZ. */
  titreClz: string;
  region: Region;
  sourceRegion: SourceRegion;
  sortiesDisponibles: Region[];
  /** Vrai si le rapprochement du titre est approché (« ≈ »), à relire par le collectionneur. */
  approche: boolean;
  /** Nombre de lignes du fichier CLZ qui pointent vers cette même version (ex. édition standard + collector). */
  occurrences: number;
};

export type PropositionRetrait = {
  cle: string;
  gameId: string;
  slug: string;
  console: { slug: string; nom: string };
  titre: string;
  region: Region;
};

export type LigneNonReconnue = {
  plateforme: string;
  consoleSlug: string;
  titre: string;
  regionBrute: string | null;
  editeur: string | null;
  /** Vrai si l'éditeur CLZ mentionne Nintendo / Pokémon ou est vide (utile pour repérer un titre manqué). */
  editeurNintendo: boolean;
};

export type ApercuClz = {
  totalLignes: number;
  horsNintendo: number;
  horsCollection: number;
  dejaPresents: number;
  ajouts: PropositionAjout[];
  retraits: PropositionRetrait[];
  nonReconnus: LigneNonReconnue[];
};

type CorrespondanceConsole = { slug: string; regionConsole?: Region };

/** Correspondance entre les noms de plateformes de CLZ Games et les slugs de Nintendo DB. */
const CONSOLES_CLZ: Record<string, CorrespondanceConsole> = {
  nes: { slug: "nes" },
  "nintendo entertainment system": { slug: "nes" },
  "family computer famicom": { slug: "nes", regionConsole: "JAP" },
  "family computer": { slug: "nes", regionConsole: "JAP" },
  famicom: { slug: "nes", regionConsole: "JAP" },
  "famicom disk system": { slug: "nes", regionConsole: "JAP" },
  snes: { slug: "snes" },
  "super nintendo": { slug: "snes" },
  "super nintendo entertainment system": { slug: "snes" },
  "super famicom": { slug: "snes", regionConsole: "JAP" },
  "nintendo 64": { slug: "n64" },
  n64: { slug: "n64" },
  "nintendo 64dd": { slug: "n64", regionConsole: "JAP" },
  gamecube: { slug: "gamecube" },
  "nintendo gamecube": { slug: "gamecube" },
  wii: { slug: "wii" },
  "nintendo wii": { slug: "wii" },
  "wii u": { slug: "wii-u" },
  "nintendo wii u": { slug: "wii-u" },
  "nintendo switch": { slug: "switch" },
  switch: { slug: "switch" },
  "nintendo switch 2": { slug: "switch-2" },
  "switch 2": { slug: "switch-2" },
  "game boy": { slug: "gb" },
  "nintendo game boy": { slug: "gb" },
  "game boy color": { slug: "gbc" },
  "nintendo game boy color": { slug: "gbc" },
  "game boy advance": { slug: "gba" },
  "nintendo game boy advance": { slug: "gba" },
  "virtual boy": { slug: "vb" },
  "nintendo virtual boy": { slug: "vb" },
  "nintendo ds": { slug: "ds" },
  ds: { slug: "ds" },
  "nintendo 3ds": { slug: "3ds" },
  "3ds": { slug: "3ds" },
  "new nintendo 3ds": { slug: "3ds" },
};

/** Associe le nom de plateforme CLZ à une console Nintendo DB (`null` pour les autres constructeurs). */
export function consoleClz(plateforme: string): CorrespondanceConsole | null {
  return CONSOLES_CLZ[normaliser(plateforme)] ?? null;
}

const REGIONS_CLZ: Record<string, Region> = {
  japan: "JAP",
  japon: "JAP",
  jap: "JAP",
  jp: "JAP",
  jpn: "JAP",
  "ntsc j": "JAP",
  usa: "US",
  us: "US",
  "united states": "US",
  "etats unis": "US",
  "north america": "US",
  "amerique du nord": "US",
  canada: "US",
  "ntsc u": "US",
  "ntsc u c": "US",
  ntsc: "US",
  europe: "PAL",
  eu: "PAL",
  pal: "PAL",
  france: "PAL",
  uk: "PAL",
  "united kingdom": "PAL",
  "royaume uni": "PAL",
  germany: "PAL",
  allemagne: "PAL",
  spain: "PAL",
  espagne: "PAL",
  italy: "PAL",
  italie: "PAL",
  netherlands: "PAL",
  "pays bas": "PAL",
  australia: "PAL",
  australie: "PAL",
  belgium: "PAL",
  belgique: "PAL",
  switzerland: "PAL",
  suisse: "PAL",
};

/** Traduit une valeur de région CLZ (ex. « Europe », « Japan », « USA ») vers JAP / US / PAL. */
export function regionClz(valeur: string | null): Region | null {
  if (!valeur) return null;
  const cle = normaliser(valeur);
  if (!cle) return null;
  return REGIONS_CLZ[cle] ?? null;
}

/** Un code-barres EAN-13 commençant par 45 ou 49 est un code JAN japonais. */
export function estCodeJanJaponais(upc: string | null): boolean {
  if (!upc) return false;
  const chiffres = upc.replace(/\D/g, "");
  return (
    chiffres.length === 13 &&
    (chiffres.startsWith("49") || chiffres.startsWith("45"))
  );
}

/**
 * La ligne CLZ correspond-elle à un jeu possédé ?
 * Sans colonne de statut (export CSV simple), on considère que le fichier contient la collection.
 */
export function estDansCollectionClz(statut: string | null): boolean {
  if (!statut) return true;
  const cle = normaliser(statut);
  if (!cle) return true;
  return cle === "in collection" || cle === "en collection" || cle === "owned";
}

function decoderEntitesXml(texte: string): string {
  return texte.replace(
    /&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g,
    (m, code: string) => {
      if (code === "amp") return "&";
      if (code === "lt") return "<";
      if (code === "gt") return ">";
      if (code === "quot") return '"';
      if (code === "apos") return "'";
      if (code.startsWith("#x"))
        return String.fromCodePoint(parseInt(code.slice(2), 16));
      if (code.startsWith("#"))
        return String.fromCodePoint(parseInt(code.slice(1), 10));
      return m;
    },
  );
}

function nettoyerTexteXml(brut: string): string {
  const sansCdata = brut.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  return decoderEntitesXml(sansCdata).trim();
}

function extraireBaliseXml(bloc: string, balise: string): string | null {
  const re = new RegExp(
    `<${balise}(?:\\s[^>]*)?>([\\s\\S]*?)</${balise}>`,
    "i",
  );
  const m = re.exec(bloc);
  return m?.[1] ?? null;
}

function extraireToutesBalisesXml(bloc: string, balise: string): string[] {
  const re = new RegExp(
    `<${balise}(?:\\s[^>]*)?>([\\s\\S]*?)</${balise}>`,
    "gi",
  );
  const valeurs: string[] = [];
  for (const m of bloc.matchAll(re)) {
    if (m[1]) valeurs.push(m[1]);
  }
  return valeurs;
}

/**
 * Lit un export XML de CLZ Games (`<collectorz>…<game>…</game>…</collectorz>`).
 * Ignore les matériels / accessoires (`gameitemtype` non nul).
 */
export function lireXmlClz(texte: string): LigneClz[] {
  const propre = texte.replace(/^\uFEFF/, "");
  const lignes: LigneClz[] = [];
  let pos = 0;
  while (pos < propre.length) {
    const debut = propre.indexOf("<game>", pos);
    if (debut === -1) break;
    const fin = propre.indexOf("</game>", debut + 6);
    if (fin === -1) break;
    pos = fin + 7;

    // Retire <description> (souvent plusieurs Ko de HTML en CDATA) avant de lire les autres champs.
    const bloc = propre
      .slice(debut + 6, fin)
      .replace(/<description(?:\s[^>]*)?>[\s\S]*?<\/description>/gi, "");

    // gameitemtype = 0 pour un jeu vidéo ; autre valeur = matériel ou accessoire.
    const typeBrut = extraireBaliseXml(bloc, "gameitemtype");
    const type = typeBrut ? nettoyerTexteXml(typeBrut) : "";
    if (type && type !== "0") continue;

    const titreBrut = extraireBaliseXml(bloc, "title");
    const plateformeBloc = extraireBaliseXml(bloc, "platform");
    const plateformeBrute = plateformeBloc
      ? (extraireBaliseXml(plateformeBloc, "displayname") ?? plateformeBloc)
      : null;

    const titre = titreBrut ? nettoyerTexteXml(titreBrut) : "";
    const plateforme = plateformeBrute ? nettoyerTexteXml(plateformeBrute) : "";
    if (!titre || !plateforme) continue;

    const regionBloc = extraireBaliseXml(bloc, "region");
    const regionBrute = regionBloc
      ? nettoyerTexteXml(
          extraireBaliseXml(regionBloc, "displayname") ?? regionBloc,
        ) || null
      : null;

    const editeursBloc = extraireBaliseXml(bloc, "publishers");
    const editeurs = editeursBloc
      ? extraireToutesBalisesXml(editeursBloc, "displayname")
          .map(nettoyerTexteXml)
          .filter(Boolean)
      : [];

    const statutBrut = extraireBaliseXml(bloc, "collectionstatus");
    const statut = statutBrut ? nettoyerTexteXml(statutBrut) || null : null;

    const upcBrut = extraireBaliseXml(bloc, "upc");
    const upc = upcBrut ? nettoyerTexteXml(upcBrut) || null : null;

    lignes.push({
      plateforme,
      titre,
      regionBrute,
      editeur: editeurs.length ? editeurs.join(", ") : null,
      upc,
      statut,
    });
  }

  if (lignes.length === 0) {
    throw new Error(
      "Aucun jeu trouvé dans ce fichier XML. Vérifiez qu'il s'agit bien d'un export XML CLZ Games.",
    );
  }
  return lignes;
}

/** Détecte le séparateur CSV (`,`, `;` ou tabulation) depuis la ligne d'en-tête. */
function detecterSeparateurCsv(texte: string): string {
  const premiereLigne = texte.split(/\r?\n/, 1)[0] ?? "";
  let dansGuillemets = false;
  let virgules = 0;
  let pointsVirgules = 0;
  let tabulations = 0;
  for (const c of premiereLigne) {
    if (c === '"') dansGuillemets = !dansGuillemets;
    else if (!dansGuillemets) {
      if (c === ",") virgules++;
      else if (c === ";") pointsVirgules++;
      else if (c === "\t") tabulations++;
    }
  }
  if (pointsVirgules > virgules && pointsVirgules >= tabulations) return ";";
  if (tabulations > virgules) return "\t";
  return ",";
}

/** Découpe un CSV conforme RFC 4180 (guillemets, guillemets doublés, sauts de ligne internes). */
function decouperCsv(texte: string, separateur: string): string[][] {
  const lignes: string[][] = [];
  let ligne: string[] = [];
  let champ = "";
  let dansGuillemets = false;

  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (dansGuillemets) {
      if (c === '"') {
        if (texte[i + 1] === '"') {
          champ += '"';
          i++;
        } else {
          dansGuillemets = false;
        }
      } else {
        champ += c;
      }
      continue;
    }

    if (c === '"') {
      dansGuillemets = true;
    } else if (c === separateur) {
      ligne.push(champ);
      champ = "";
    } else if (c === "\r" || c === "\n") {
      if (c === "\r" && texte[i + 1] === "\n") i++;
      ligne.push(champ);
      if (ligne.some((cellule) => cellule.trim() !== "")) lignes.push(ligne);
      ligne = [];
      champ = "";
    } else {
      champ += c;
    }
  }
  ligne.push(champ);
  if (ligne.some((cellule) => cellule.trim() !== "")) lignes.push(ligne);
  return lignes;
}

const COLONNES_PLATEFORME = new Set(["platform", "plateforme", "console"]);
const COLONNES_TITRE = new Set(["title", "titre", "name", "nom"]);
const COLONNES_REGION = new Set(["region", "country", "pays"]);
const COLONNES_EDITEUR = new Set(["publisher", "editeur"]);
const COLONNES_STATUT = new Set(["collection status", "status", "statut"]);
const COLONNES_UPC = new Set(["upc", "barcode", "code barres", "ean"]);

/** Lit un export CSV / TXT de CLZ Cloud (avec ou sans colonne Region). */
export function lireCsvClz(texte: string): LigneClz[] {
  const propre = texte.replace(/^\uFEFF/, "");
  if (!propre.trim()) {
    throw new Error("Le fichier CSV est vide.");
  }
  const separateur = detecterSeparateurCsv(propre);
  const tableau = decouperCsv(propre, separateur);
  const ligneEntete = tableau[0];
  if (!ligneEntete || tableau.length < 2) {
    throw new Error("Le fichier CSV ne contient aucune ligne de jeu.");
  }

  const entetes = ligneEntete.map((h) => normaliser(h));
  const iPlateforme = entetes.findIndex((h) => COLONNES_PLATEFORME.has(h));
  const iTitre = entetes.findIndex((h) => COLONNES_TITRE.has(h));
  if (iPlateforme === -1 || iTitre === -1) {
    throw new Error(
      "Colonnes « Platform » et « Title » introuvables. Exportez votre liste depuis CLZ Cloud en CSV ou XML.",
    );
  }
  const iRegion = entetes.findIndex((h) => COLONNES_REGION.has(h));
  const iEditeur = entetes.findIndex((h) => COLONNES_EDITEUR.has(h));
  const iStatut = entetes.findIndex((h) => COLONNES_STATUT.has(h));
  const iUpc = entetes.findIndex((h) => COLONNES_UPC.has(h));

  const lire = (row: string[], index: number): string | null => {
    if (index === -1) return null;
    const v = (row[index] ?? "").trim();
    return v || null;
  };

  const lignes: LigneClz[] = [];
  for (const row of tableau.slice(1)) {
    const plateforme = lire(row, iPlateforme);
    const titre = lire(row, iTitre);
    if (!plateforme || !titre) continue;
    lignes.push({
      plateforme,
      titre,
      regionBrute: lire(row, iRegion),
      editeur: lire(row, iEditeur),
      upc: lire(row, iUpc),
      statut: lire(row, iStatut),
    });
  }
  return lignes;
}

/** Détecte automatiquement le format (XML ou CSV) et lit les lignes CLZ. */
export function lireFichierClz(texte: string, nomFichier?: string): LigneClz[] {
  const debut = texte.replace(/^\uFEFF/, "").trimStart();
  const estXml =
    debut.startsWith("<") ||
    (nomFichier ? nomFichier.toLowerCase().endsWith(".xml") : false);
  return estXml ? lireXmlClz(texte) : lireCsvClz(texte);
}

/** Clé de titre normalisée : `&` → `and`, sans accents ni ponctuation, article « the » retiré. */
function cleTitre(texte: string): string {
  return normaliser(texte.replace(/&/g, " and ")).replace(/^the\s+/, "");
}

const CHIFFRES_ROMAINS: Record<string, string> = {
  ii: "2",
  iii: "3",
  iv: "4",
  vi: "6",
  vii: "7",
  viii: "8",
};

function cleNumerique(cle: string): string {
  return cle
    .split(" ")
    .map((mot) => CHIFFRES_ROMAINS[mot] ?? mot)
    .join(" ");
}

const PREFIXES_GAMME = [
  "new play control ",
  "classic nes series ",
  "nes classics ",
  "famicom mini ",
  "wii de asobu ",
];

function sansPrefixeGamme(cle: string): string {
  for (const prefixe of PREFIXES_GAMME) {
    if (cle.startsWith(prefixe)) return cle.slice(prefixe.length).trim();
  }
  return cle;
}

/** Retire le mot isolé « version » (ex. « Pokémon Pearl Version » → « Pokémon Pearl ») et « for Nintendo … ». */
function formeSouple(cle: string): string {
  return sansPrefixeGamme(cle)
    .replace(/\bversion\b/g, " ")
    .replace(/\bfor (?:nintendo )?(?:switch|3ds|wii u)\b$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const SUFFIXES_EDITION = [
  " 25th anniversary edition",
  " 30th anniversary edition",
  " 35th anniversary edition",
  " collectors edition",
  " collector edition",
  " limited edition",
  " special edition",
  " standard edition",
  " day one edition",
];

function nettoyerEditionClz(titre: string): string {
  const sansParentheses = titre.replace(/\s*\([^)]*\)\s*$/g, "").trim();
  let cle = cleTitre(sansParentheses);
  for (const suffixe of SUFFIXES_EDITION) {
    if (cle.endsWith(suffixe)) {
      cle = cle.slice(0, -suffixe.length).trim();
    }
  }
  return cle;
}

/** Extrait la partie avant un séparateur de sous-titre (`:` ou ` - `), si elle est assez spécifique. */
function prefixeSousTitre(titre: string): {
  prefixe: string;
  aSousTitre: boolean;
} {
  const m = /^([^:]+?)(?::|\s+-\s+).+$/.exec(titre.trim());
  const avant = m?.[1];
  if (!avant) return { prefixe: cleTitre(titre), aSousTitre: false };
  return { prefixe: cleTitre(avant), aSousTitre: true };
}

function prefixeAssezSpecifique(prefixe: string): boolean {
  return prefixe.length >= 6 || prefixe.includes(" ");
}

type IndexConsole = {
  exact: Map<string, JeuClz[]>;
  numerique: Map<string, JeuClz[]>;
  souple: Map<string, JeuClz[]>;
  prefixeAvecSousTitre: Map<string, JeuClz[]>;
};

function ajouterIndex(map: Map<string, JeuClz[]>, cle: string, jeu: JeuClz) {
  if (!cle) return;
  const liste = map.get(cle);
  if (!liste) {
    map.set(cle, [jeu]);
  } else if (!liste.some((j) => j.id === jeu.id)) {
    liste.push(jeu);
  }
}

function indexerCatalogue(catalogue: JeuClz[]): Map<string, IndexConsole> {
  const parConsole = new Map<string, IndexConsole>();

  for (const jeu of catalogue) {
    let idx = parConsole.get(jeu.console.slug);
    if (!idx) {
      idx = {
        exact: new Map(),
        numerique: new Map(),
        souple: new Map(),
        prefixeAvecSousTitre: new Map(),
      };
      parConsole.set(jeu.console.slug, idx);
    }

    for (const region of REGIONS) {
      const sortie = jeu.sorties[region];
      if (!sortie.sortie) continue;
      const titres = [sortie.titre, sortie.titreRomanise].filter(
        (t): t is string => Boolean(t),
      );
      for (const t of titres) {
        const cle = cleTitre(t);
        ajouterIndex(idx.exact, cle, jeu);
        ajouterIndex(idx.numerique, cleNumerique(cle), jeu);
        const souple = formeSouple(cle);
        ajouterIndex(idx.souple, souple, jeu);
        const { prefixe, aSousTitre } = prefixeSousTitre(t);
        if (aSousTitre && prefixeAssezSpecifique(prefixe)) {
          ajouterIndex(idx.prefixeAvecSousTitre, prefixe, jeu);
        }
      }
    }
  }

  return parConsole;
}

function jeuUnique(liste: JeuClz[] | undefined): JeuClz | null {
  return liste && liste.length === 1 ? (liste[0] ?? null) : null;
}

function rapprocherJeu(
  titreClz: string,
  idx: IndexConsole | undefined,
): { jeu: JeuClz; approche: boolean } | null {
  if (!idx) return null;
  const cle = cleTitre(titreClz);
  if (!cle) return null;

  const exact = jeuUnique(idx.exact.get(cle));
  if (exact) return { jeu: exact, approche: false };

  const num = jeuUnique(idx.numerique.get(cleNumerique(cle)));
  if (num) return { jeu: num, approche: false };

  // Niveau 2 : rapprochement approché (« ≈ »), uniquement quand un seul jeu correspond sur cette console.
  const parSouple = jeuUnique(idx.souple.get(formeSouple(cle)));
  if (parSouple) return { jeu: parSouple, approche: true };

  const cleSansEdition = nettoyerEditionClz(titreClz);
  if (cleSansEdition && cleSansEdition !== cle) {
    const parEdition =
      jeuUnique(idx.exact.get(cleSansEdition)) ??
      jeuUnique(idx.numerique.get(cleNumerique(cleSansEdition))) ??
      jeuUnique(idx.souple.get(formeSouple(cleSansEdition)));
    if (parEdition) return { jeu: parEdition, approche: true };
  }

  const { prefixe, aSousTitre } = prefixeSousTitre(titreClz);
  if (prefixeAssezSpecifique(prefixe)) {
    const parPrefixe = jeuUnique(idx.prefixeAvecSousTitre.get(prefixe));
    if (parPrefixe) return { jeu: parPrefixe, approche: true };
    if (aSousTitre) {
      const exactPrefixe = jeuUnique(idx.exact.get(prefixe));
      if (exactPrefixe) return { jeu: exactPrefixe, approche: true };
    }
  }

  return null;
}

function sortiesDuJeu(jeu: JeuClz): Region[] {
  return REGIONS.filter((r) => jeu.sorties[r].sortie);
}

/** Titre lisible d'un jeu pour une région (romanisé pour le Japon, sinon repli sur les autres régions). */
export function titreJeuPourRegion(jeu: JeuClz, region: Region): string {
  const s = jeu.sorties[region];
  if (s.sortie) {
    if (region === "JAP" && s.titreRomanise) return s.titreRomanise;
    if (s.titre) return s.titre;
  }
  for (const r of PREFERENCE_TOUS) {
    const alt = jeu.sorties[r];
    if (alt.sortie) {
      if (r === "JAP" && alt.titreRomanise) return alt.titreRomanise;
      if (alt.titre) return alt.titre;
    }
  }
  return jeu.slug;
}

function resoudreRegion(
  ligne: LigneClz,
  regionConsole: Region | undefined,
  disponibles: Region[],
  regionDefaut: Region,
): { region: Region; source: SourceRegion } {
  const explicite = regionClz(ligne.regionBrute);
  if (explicite && disponibles.includes(explicite)) {
    return { region: explicite, source: "clz" };
  }
  if (regionConsole && disponibles.includes(regionConsole)) {
    return { region: regionConsole, source: "console" };
  }
  if (estCodeJanJaponais(ligne.upc) && disponibles.includes("JAP")) {
    return { region: "JAP", source: "jan" };
  }
  const uniqueRegion = disponibles.length === 1 ? disponibles[0] : undefined;
  if (uniqueRegion) {
    return { region: uniqueRegion, source: "unique" };
  }
  if (disponibles.includes(regionDefaut)) {
    return { region: regionDefaut, source: "defaut" };
  }
  const repli = PREFERENCE_TOUS.find((r) => disponibles.includes(r));
  return { region: repli ?? "PAL", source: "defaut" };
}

function estEditeurNintendoClz(editeur: string | null): boolean {
  if (!editeur || !editeur.trim()) return true;
  const cle = normaliser(editeur);
  return cle.includes("nintendo") || cle.includes("pokemon");
}

const PRIORITE_SOURCE: Record<SourceRegion, number> = {
  clz: 4,
  console: 3,
  jan: 2,
  unique: 1,
  defaut: 0,
};

/**
 * Compare un export CLZ au catalogue Nintendo DB et aux possessions actuelles du collectionneur.
 * Ne modifie rien : retourne l'aperçu complet des ajouts, retraits potentiels et lignes non reconnues.
 */
export function analyserClz(
  lignes: LigneClz[],
  catalogue: JeuClz[],
  possessions: ReadonlySet<string>,
  regionDefaut: Region = "PAL",
): ApercuClz {
  const index = indexerCatalogue(catalogue);
  const jeuxParId = new Map(catalogue.map((j) => [j.id, j]));

  let horsNintendo = 0;
  let horsCollection = 0;
  const nonReconnus: LigneNonReconnue[] = [];
  const reconnusParCle = new Map<string, PropositionAjout>();

  for (const ligne of lignes) {
    if (!estDansCollectionClz(ligne.statut)) {
      horsCollection++;
      continue;
    }
    const console = consoleClz(ligne.plateforme);
    if (!console) {
      horsNintendo++;
      continue;
    }
    const match = rapprocherJeu(ligne.titre, index.get(console.slug));
    if (!match) {
      nonReconnus.push({
        plateforme: ligne.plateforme,
        consoleSlug: console.slug,
        titre: ligne.titre,
        regionBrute: ligne.regionBrute,
        editeur: ligne.editeur,
        editeurNintendo: estEditeurNintendoClz(ligne.editeur),
      });
      continue;
    }

    const disponibles = sortiesDuJeu(match.jeu);
    if (disponibles.length === 0) continue;

    const { region, source } = resoudreRegion(
      ligne,
      console.regionConsole,
      disponibles,
      regionDefaut,
    );
    const cle = cleVersion(match.jeu.id, region);
    const existant = reconnusParCle.get(cle);
    if (existant) {
      existant.occurrences++;
      if (PRIORITE_SOURCE[source] > PRIORITE_SOURCE[existant.sourceRegion]) {
        existant.sourceRegion = source;
      }
      if (!match.approche) existant.approche = false;
    } else {
      reconnusParCle.set(cle, {
        cle,
        gameId: match.jeu.id,
        slug: match.jeu.slug,
        console: match.jeu.console,
        titre: titreJeuPourRegion(match.jeu, region),
        titreClz: ligne.titre,
        region,
        sourceRegion: source,
        sortiesDisponibles: disponibles,
        approche: match.approche,
        occurrences: 1,
      });
    }
  }

  let dejaPresents = 0;
  const ajouts: PropositionAjout[] = [];
  for (const prop of reconnusParCle.values()) {
    if (possessions.has(prop.cle)) {
      dejaPresents++;
    } else {
      ajouts.push(prop);
    }
  }

  const retraits: PropositionRetrait[] = [];
  for (const cle of possessions) {
    if (cle.startsWith("amiibo:") || cle.startsWith("guide:")) continue;
    if (reconnusParCle.has(cle)) continue;
    const sep = cle.lastIndexOf(":");
    if (sep === -1) continue;
    const gameId = cle.slice(0, sep);
    const region = cle.slice(sep + 1) as Region;
    if (!REGIONS.includes(region)) continue;
    const jeu = jeuxParId.get(gameId);
    if (!jeu) continue;
    retraits.push({
      cle,
      gameId,
      slug: jeu.slug,
      console: jeu.console,
      titre: titreJeuPourRegion(jeu, region),
      region,
    });
  }

  const trier = (
    a: { console: { nom: string }; titre: string; region: Region },
    b: { console: { nom: string }; titre: string; region: Region },
  ) =>
    a.console.nom.localeCompare(b.console.nom, "fr") ||
    a.titre.localeCompare(b.titre, "fr") ||
    a.region.localeCompare(b.region);

  ajouts.sort(trier);
  retraits.sort(trier);
  nonReconnus.sort(
    (a, b) =>
      a.plateforme.localeCompare(b.plateforme, "fr") ||
      a.titre.localeCompare(b.titre, "fr"),
  );

  return {
    totalLignes: lignes.length,
    horsNintendo,
    horsCollection,
    dejaPresents,
    ajouts,
    retraits,
    nonReconnus,
  };
}
