import { describe, expect, it } from "vitest";
import {
  analyserClz,
  consoleClz,
  estCodeJanJaponais,
  estDansCollectionClz,
  lireCsvClz,
  lireFichierClz,
  lireXmlClz,
  regionClz,
  type JeuClz,
} from "./clz";
import { cleVersion } from "./collection";

const NON_SORTI = { sortie: false, titre: null, titreRomanise: null };

function jeu(
  id: string,
  consoleSlug: string,
  consoleNom: string,
  sorties: Partial<
    Record<
      "JAP" | "US" | "PAL",
      { titre: string; titreRomanise?: string | null }
    >
  >,
): JeuClz {
  const s = (r: "JAP" | "US" | "PAL") => {
    const v = sorties[r];
    return v
      ? { sortie: true, titre: v.titre, titreRomanise: v.titreRomanise ?? null }
      : NON_SORTI;
  };
  return {
    id,
    slug: id,
    console: { slug: consoleSlug, nom: consoleNom },
    sorties: { JAP: s("JAP"), US: s("US"), PAL: s("PAL") },
  };
}

const CATALOGUE: JeuClz[] = [
  jeu("splatoon", "wii-u", "Wii U", {
    JAP: { titre: "スプラトゥーン", titreRomanise: "Splatoon" },
    US: { titre: "Splatoon" },
    PAL: { titre: "Splatoon" },
  }),
  jeu("bayonetta-2", "wii-u", "Wii U", {
    JAP: { titre: "ベヨネッタ2", titreRomanise: "Bayonetta 2" },
    US: { titre: "Bayonetta 2" },
    PAL: { titre: "Bayonetta 2" },
  }),
  jeu("kirby-rainbow", "wii-u", "Wii U", {
    JAP: {
      titre: "タッチ！カービィ スーパーレインボー",
      titreRomanise: "Touch! Kirby Super Rainbow",
    },
    US: { titre: "Kirby and the Rainbow Curse" },
    PAL: { titre: "Kirby and the Rainbow Paintbrush" },
  }),
  jeu("oot-n64", "n64", "Nintendo 64", {
    JAP: {
      titre: "ゼルダの伝説 時のオカリナ",
      titreRomanise: "Zelda no Densetsu: Toki no Ocarina",
    },
    US: { titre: "The Legend of Zelda: Ocarina of Time" },
    PAL: { titre: "The Legend of Zelda: Ocarina of Time" },
  }),
  jeu("mother-2", "snes", "Super Nintendo", {
    JAP: {
      titre: "MOTHER2 ギーグの逆襲",
      titreRomanise: "Mother 2: Gyiyg no Gyakushū",
    },
    US: { titre: "EarthBound" },
  }),
  jeu("sdk3", "snes", "Super Nintendo", {
    JAP: {
      titre: "スーパードンキーコング3 謎のクレミス島",
      titreRomanise: "Super Donkey Kong 3: Nazo no Krems-jima",
    },
    US: { titre: "Donkey Kong Country 3: Dixie Kong's Double Trouble!" },
    PAL: { titre: "Donkey Kong Country 3: Dixie Kong's Double Trouble!" },
  }),
  jeu("mario-world", "snes", "Super Nintendo", {
    JAP: {
      titre: "スーパーマリオワールド",
      titreRomanise: "Super Mario World",
    },
    US: { titre: "Super Mario World" },
    PAL: { titre: "Super Mario World" },
  }),
  jeu("pikmin-wii", "wii", "Wii", {
    JAP: {
      titre: "Wiiであそぶ ピクミン",
      titreRomanise: "Wii de Asobu Pikmin",
    },
    US: { titre: "New Play Control! Pikmin" },
    PAL: { titre: "New Play Control! Pikmin" },
  }),
  jeu("galaxy-1", "wii", "Wii", {
    JAP: {
      titre: "スーパーマリオギャラクシー",
      titreRomanise: "Super Mario Galaxy",
    },
    US: { titre: "Super Mario Galaxy" },
    PAL: { titre: "Super Mario Galaxy" },
  }),
  jeu("galaxy-2", "wii", "Wii", {
    JAP: {
      titre: "スーパーマリオギャラクシー2",
      titreRomanise: "Super Mario Galaxy 2",
    },
    US: { titre: "Super Mario Galaxy 2" },
    PAL: { titre: "Super Mario Galaxy 2" },
  }),
  jeu("sin-punishment", "wii", "Wii", {
    JAP: {
      titre: "罪と罰 宇宙の後継者",
      titreRomanise: "Tsumi to Batsu: Sora no Kōkeisha",
    },
    US: { titre: "Sin & Punishment: Star Successor" },
    PAL: { titre: "Sin and Punishment: Successor of the Skies" },
  }),
  jeu("balloon-fight", "nes", "NES", {
    JAP: { titre: "バルーンファイト", titreRomanise: "Balloon Fight" },
    US: { titre: "Balloon Fight" },
    PAL: { titre: "Balloon Fight" },
  }),
  jeu("echoes-wisdom", "switch", "Switch", {
    JAP: {
      titre: "ゼルダの伝説 知恵のかりもの",
      titreRomanise: "Zelda no Densetsu: Chie no Karimono",
    },
    US: { titre: "The Legend of Zelda: Echoes of Wisdom" },
    PAL: { titre: "The Legend of Zelda: Echoes of Wisdom" },
  }),
  jeu("totk", "switch", "Switch", {
    JAP: {
      titre: "ゼルダの伝説 ティアーズ オブ ザ キングダム",
      titreRomanise: "Zelda no Densetsu: Tears of the Kingdom",
    },
    US: { titre: "The Legend of Zelda: Tears of the Kingdom" },
    PAL: { titre: "The Legend of Zelda: Tears of the Kingdom" },
  }),
  jeu("mother-3", "gba", "Game Boy Advance", {
    JAP: { titre: "MOTHER3", titreRomanise: "Mother 3" },
  }),
  jeu("pokemon-pearl", "ds", "DS", {
    US: { titre: "Pokémon Pearl" },
    PAL: { titre: "Pokémon Pearl" },
  }),
  jeu("brain-training-switch", "switch", "Switch", {
    PAL: { titre: "Dr Kawashima's Brain Training for Nintendo Switch" },
  }),
];

describe("consoleClz / regionClz / JAN / statut", () => {
  it("reconnaît les consoles Nintendo et la région implicite Famicom / Super Famicom", () => {
    expect(consoleClz("Nintendo Switch")).toEqual({ slug: "switch" });
    expect(consoleClz("Nintendo Switch 2")).toEqual({ slug: "switch-2" });
    expect(consoleClz("Family Computer / Famicom")).toEqual({
      slug: "nes",
      regionConsole: "JAP",
    });
    expect(consoleClz("Super Famicom")).toEqual({
      slug: "snes",
      regionConsole: "JAP",
    });
    expect(consoleClz("Dreamcast")).toBeNull();
    expect(consoleClz("PlayStation 2")).toBeNull();
  });

  it("traduit les régions CLZ vers JAP / US / PAL", () => {
    expect(regionClz("Europe")).toBe("PAL");
    expect(regionClz("France")).toBe("PAL");
    expect(regionClz("Japan")).toBe("JAP");
    expect(regionClz("USA")).toBe("US");
    expect(regionClz("North America")).toBe("US");
    expect(regionClz("")).toBeNull();
    expect(regionClz(null)).toBeNull();
  });

  it("repère un code-barres JAN japonais (45 / 49 sur 13 chiffres)", () => {
    expect(estCodeJanJaponais("4902370552409")).toBe(true);
    expect(estCodeJanJaponais("4521329346045")).toBe(true);
    // Code UPC Nintendo (12 chiffres) utilisé en Europe et US : pas un JAN.
    expect(estCodeJanJaponais("045496478728")).toBe(false);
    expect(estCodeJanJaponais(null)).toBe(false);
  });

  it("ne garde que les jeux en collection", () => {
    expect(estDansCollectionClz(null)).toBe(true);
    expect(estDansCollectionClz("In Collection")).toBe(true);
    expect(estDansCollectionClz("Wish List")).toBe(false);
    expect(estDansCollectionClz("Sold")).toBe(false);
  });
});

describe("lireCsvClz", () => {
  it("lit un CSV CLZ avec guillemets, virgules internes et colonne Region", () => {
    const csv = [
      '\uFEFFPlatform,Title,"Release Date",Publisher,Region',
      'Dreamcast,"18 Wheeler, American Pro Trucker","Jun 01, 2001",Sega,USA',
      'Wii U,"Bayonetta 2","Oct 24, 2014","Sega of America",Europe',
      '"Super Famicom","Mother 2","Aug 27, 1994",Nintendo,',
    ].join("\r\n");

    const lignes = lireCsvClz(csv);
    expect(lignes).toHaveLength(3);
    expect(lignes[0]).toEqual({
      plateforme: "Dreamcast",
      titre: "18 Wheeler, American Pro Trucker",
      regionBrute: "USA",
      editeur: "Sega",
      upc: null,
      statut: null,
    });
    expect(lignes[1]?.regionBrute).toBe("Europe");
    expect(lignes[2]?.regionBrute).toBeNull();
  });

  it("supporte le séparateur point-virgule et les colonnes sans Region", () => {
    const csv = "Platform;Title;Publisher\nWii U;Splatoon;Nintendo\n";
    expect(lireCsvClz(csv)).toEqual([
      {
        plateforme: "Wii U",
        titre: "Splatoon",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: null,
      },
    ]);
  });

  it("refuse un CSV sans colonnes Platform / Title", () => {
    expect(() => lireCsvClz("Nom,Note\nSplatoon,90\n")).toThrow(
      /Platform.*Title/,
    );
  });
});

describe("lireXmlClz et lireFichierClz", () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<collectorz><data><gamelist>
<game>
  <gameitemtype id='0'>0</gameitemtype>
  <title>Sin &amp; Punishment: Star Successor</title>
  <platform><displayname>Wii</displayname></platform>
  <collectionstatus listid='3'>In Collection</collectionstatus>
  <publishers><publisher><displayname>Nintendo</displayname></publisher></publishers>
  <description><![CDATA[Texte avec <title>Faux titre</title> et <region>USA</region>]]></description>
  <region><displayname>Europe</displayname></region>
  <upc>045496369999</upc>
</game>
<game>
  <gameitemtype id='0'>0</gameitemtype>
  <title>The Legend of Zelda: Echoes of Wisdom</title>
  <platform><displayname>Nintendo Switch</displayname></platform>
  <collectionstatus listid='3'>In Collection</collectionstatus>
  <publishers><publisher><displayname>Nintendo</displayname></publisher></publishers>
  <upc>4902370552409</upc>
</game>
<game>
  <gameitemtype id='0'>0</gameitemtype>
  <title>Splatoon</title>
  <platform><displayname>Wii U</displayname></platform>
  <collectionstatus listid='2'>Wish List</collectionstatus>
  <publishers><publisher><displayname>Nintendo</displayname></publisher></publishers>
</game>
<game>
  <gameitemtype id='1'>1</gameitemtype>
  <title>Nintendo Switch Pro Controller</title>
  <platform><displayname>Nintendo Switch</displayname></platform>
  <collectionstatus listid='3'>In Collection</collectionstatus>
</game>
</gamelist></data></collectorz>`;

  it("extrait les jeux XML en ignorant les descriptions CDATA et le matériel", () => {
    const lignes = lireFichierClz(xml, "export.xml");
    expect(lignes).toHaveLength(3);
    expect(lignes[0]).toEqual({
      plateforme: "Wii",
      titre: "Sin & Punishment: Star Successor",
      regionBrute: "Europe",
      editeur: "Nintendo",
      upc: "045496369999",
      statut: "In Collection",
    });
    expect(lignes[1]?.upc).toBe("4902370552409");
    expect(lignes[1]?.regionBrute).toBeNull();
    expect(lignes[2]?.statut).toBe("Wish List");
  });

  it("refuse un XML sans balise <game>", () => {
    expect(() => lireXmlClz("<collectorz><data /></collectorz>")).toThrow(
      /Aucun jeu/,
    );
  });
});

describe("analyserClz — rapprochement, régions et diff", () => {
  it("rapproche exacts, approchés (≈), régions, doublons et retraits sans faux positifs sur les suites", () => {
    const lignes = [
      // Hors Nintendo -> ignoré
      {
        plateforme: "Dreamcast",
        titre: "ChuChu Rocket!",
        regionBrute: "Europe",
        editeur: "Sega",
        upc: null,
        statut: "In Collection",
      },
      // Wish List -> ignoré
      {
        plateforme: "Wii U",
        titre: "Splatoon",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: "Wish List",
      },
      // Éditeur tiers dans CLZ mais présent dans Nintendo DB -> reconnu !
      {
        plateforme: "Wii U",
        titre: "Bayonetta 2",
        regionBrute: "Europe",
        editeur: "Sega of America",
        upc: null,
        statut: "In Collection",
      },
      // Titre US dans CLZ sans région -> reconnu, région par défaut (PAL)
      {
        plateforme: "Wii U",
        titre: "Kirby and the Rainbow Curse",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Même jeu en 2 régions (N64 PAL + JAP) -> 2 lignes distinctes
      {
        plateforme: "Nintendo 64",
        titre: "The Legend of Zelda: Ocarina of Time",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      {
        plateforme: "Nintendo 64",
        titre: "The Legend of Zelda: Ocarina of Time",
        regionBrute: "Japan",
        editeur: "Nintendo",
        upc: "4902370503760",
        statut: "In Collection",
      },
      // Doublon même région (standard + collector) -> dédoublonné avec occurrences = 2
      {
        plateforme: "Nintendo Switch",
        titre: "The Legend of Zelda: Tears of the Kingdom",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      {
        plateforme: "Nintendo Switch",
        titre: "The Legend of Zelda: Tears of the Kingdom",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Super Famicom sans région -> JAP par la console ; titre raccourci -> approché (≈)
      {
        plateforme: "Super Famicom",
        titre: "Mother 2",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Super Famicom sous-titre légèrement différent -> approché (≈)
      {
        plateforme: "Super Famicom",
        titre: "Super Donkey Kong 3: Nazo no Krems Shima",
        regionBrute: "Japan",
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Famicom sans région -> JAP par la console
      {
        plateforme: "Family Computer / Famicom",
        titre: "Balloon Fight",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Wii « Pikmin » -> « New Play Control! Pikmin » (≈)
      {
        plateforme: "Wii",
        titre: "Pikmin",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // JAN japonais sans région -> JAP détecté par code-barres
      {
        plateforme: "Nintendo Switch",
        titre: "The Legend of Zelda: Echoes of Wisdom",
        regionBrute: null,
        editeur: "Nintendo",
        upc: "4902370552409",
        statut: "In Collection",
      },
      // Sortie unique JAP sur GBA même sans région -> JAP (source unique)
      {
        plateforme: "Game Boy Advance",
        titre: "Mother 3",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Déjà possédé : Super Mario Galaxy PAL (ne doit PAS aussi matcher Galaxy 2)
      {
        plateforme: "Wii",
        titre: "Super Mario Galaxy",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
      // Jeu tiers absent du catalogue -> nonReconnus (editeurNintendo = false)
      {
        plateforme: "Nintendo Switch",
        titre: "DRAGON BALL FighterZ",
        regionBrute: "Europe",
        editeur: "Bandai Namco",
        upc: null,
        statut: "In Collection",
      },
      // Jeu Nintendo introuvable -> nonReconnus (editeurNintendo = true)
      {
        plateforme: "Wii",
        titre: "Jeu Nintendo Inconnu",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: "In Collection",
      },
    ];

    const possessions = new Set<string>([
      cleVersion("galaxy-1", "PAL"),
      cleVersion("galaxy-2", "PAL"), // Absent de CLZ -> proposé en retrait
      "amiibo:abc", // Amiibo jamais proposé en retrait
      "guide:def", // Guide jamais proposé en retrait
    ]);

    const apercu = analyserClz(lignes, CATALOGUE, possessions, "PAL");

    expect(apercu.totalLignes).toBe(lignes.length);
    expect(apercu.horsNintendo).toBe(1);
    expect(apercu.horsCollection).toBe(1);
    expect(apercu.dejaPresents).toBe(1);

    const parCle = new Map(apercu.ajouts.map((a) => [a.cle, a]));
    expect(parCle.get("bayonetta-2:PAL")).toMatchObject({
      region: "PAL",
      sourceRegion: "clz",
      approche: false,
    });
    expect(parCle.get("kirby-rainbow:PAL")).toMatchObject({
      region: "PAL",
      sourceRegion: "defaut",
      approche: false,
    });
    expect(parCle.get("oot-n64:PAL")?.sourceRegion).toBe("defaut");
    expect(parCle.get("oot-n64:JAP")?.sourceRegion).toBe("clz");
    expect(parCle.get("totk:PAL")?.occurrences).toBe(2);
    expect(parCle.get("mother-2:JAP")).toMatchObject({
      region: "JAP",
      sourceRegion: "console",
      approche: true,
    });
    expect(parCle.get("sdk3:JAP")).toMatchObject({
      region: "JAP",
      sourceRegion: "clz",
      approche: true,
    });
    expect(parCle.get("balloon-fight:JAP")?.sourceRegion).toBe("console");
    expect(parCle.get("pikmin-wii:PAL")).toMatchObject({
      region: "PAL",
      approche: true,
    });
    expect(parCle.get("echoes-wisdom:JAP")?.sourceRegion).toBe("jan");
    expect(parCle.get("mother-3:JAP")?.sourceRegion).toBe("unique");
    // Super Mario Galaxy 2 ne doit pas avoir été confondu avec Galaxy 1 : il reste en retrait.
    expect(parCle.has("galaxy-2:PAL")).toBe(false);
    expect(apercu.retraits.map((r) => r.cle)).toEqual(["galaxy-2:PAL"]);

    expect(apercu.nonReconnus).toHaveLength(2);
    expect(
      apercu.nonReconnus.find((n) => n.titre === "DRAGON BALL FighterZ")
        ?.editeurNintendo,
    ).toBe(false);
    expect(
      apercu.nonReconnus.find((n) => n.titre === "Jeu Nintendo Inconnu")
        ?.editeurNintendo,
    ).toBe(true);
  });

  it("respecte la région par défaut choisie et retombe sur une région disponible si non sorti", () => {
    const lignes = [
      {
        plateforme: "SNES",
        titre: "EarthBound",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: null,
      },
      {
        plateforme: "Wii U",
        titre: "Splatoon",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: null,
      },
    ];
    // EarthBound (mother-2) n'est pas sorti en PAL -> repli sur US même si défaut = PAL.
    const apercuPal = analyserClz(lignes, CATALOGUE, new Set(), "PAL");
    expect(apercuPal.ajouts.find((a) => a.gameId === "mother-2")?.region).toBe(
      "US",
    );
    expect(apercuPal.ajouts.find((a) => a.gameId === "splatoon")?.region).toBe(
      "PAL",
    );

    const apercuUs = analyserClz(lignes, CATALOGUE, new Set(), "US");
    expect(apercuUs.ajouts.find((a) => a.gameId === "splatoon")?.region).toBe(
      "US",
    );
  });

  it("rapproche les variantes « Version » et « for Nintendo Switch » en approché (≈)", () => {
    const lignes = [
      {
        plateforme: "Nintendo DS",
        titre: "Pokémon Pearl Version",
        regionBrute: null,
        editeur: "Nintendo",
        upc: null,
        statut: null,
      },
      {
        plateforme: "Nintendo Switch",
        titre: "Dr Kawashima's Brain Training",
        regionBrute: "Europe",
        editeur: "Nintendo",
        upc: null,
        statut: null,
      },
    ];
    const apercu = analyserClz(lignes, CATALOGUE, new Set(), "PAL");
    expect(apercu.ajouts).toHaveLength(2);
    expect(
      apercu.ajouts.find((a) => a.gameId === "pokemon-pearl"),
    ).toMatchObject({
      region: "PAL",
      approche: true,
    });
    expect(
      apercu.ajouts.find((a) => a.gameId === "brain-training-switch"),
    ).toMatchObject({
      region: "PAL",
      approche: true,
    });
  });
});
