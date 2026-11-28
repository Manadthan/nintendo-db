# Spécifications — Nintendo DB

> Étape 2 du playbook : **quoi construire**, pas comment (les choix techniques vont dans `docs/DESIGN.md`).
> Source : `intent/intent.md` v1.0.
>
> Version 1.59 — 28/11/2026 — statut : **à valider**
>
> | Version | Date | Changements |
> |---|---|---|
> | 1.59 | 28/11/2026 | **US-34 — Synchronisation CLZ Cloud** (demande du propriétaire du 28/11) : page `/profil/clz` accessible depuis Mon profil pour importer un export CLZ Games (XML ou CSV), prévisualiser les jeux reconnus (avec région JAP / US / PAL et rapprochements approchés « ≈ ») et les absents de CLZ, puis mettre à jour ses coches « Je l'ai » |
> | 1.58 | 28/11/2026 | US-17 & US-02 : la pastille de **note Metacritic** est retirée des vignettes du catalogue (grille, liste, frise) ; la note reste sur la fiche jeu, dans le tri « Mieux notés » et dans les statistiques (demande du propriétaire du 28/11) |
> | 1.57 | 28/11/2026 | US-32 : dans la bande « À venir » sur « Tous », le **titre et la jaquette** suivent la priorité **PAL → US → JAP** (comme US-03), tout en conservant la **date la plus proche** des trois régions (choix du propriétaire du 28/11) |
> | 1.56 | 28/11/2026 | US-02, US-03, US-32 : dans le catalogue (grille, liste, frise, bande « À venir ») et le tri A → Z, une version japonaise affiche son **titre romanisé** à la place de l'écriture japonaise (repli sur le titre japonais si absent) ; la fiche jeu garde le titre japonais avec le romanisé dessous (choix du propriétaire du 28/11) |
> | 1.55 | 28/11/2026 | US-06 & US-32 : deux coches dans le panneau Filtres — **« Déjà sortis uniquement »** (`?avenir=1` si décochée) et **« Avec image uniquement »** (`?sans-image=1` si décochée), toutes deux **cochées par défaut** ; hors bande « À venir » (inchangée) ; `/api/suivi` aligné (choix du propriétaire du 28/11) |
> | 1.54 | 27/11/2026 | US-29 : filtre **Type d'amiibo** (`?type=`, Figurine, Carte, Peluche, Bracelet, Bloc) dans le panneau Filtres lorsque « Amiibo » est coché ; cache les jeux et guides quand il est actif (choix du propriétaire du 27/11) |
> | 1.53 | 26/11/2026 | US-09 : « Se déconnecter » ne ferme que la session de **cet appareil** (choix du propriétaire du 26/11 ; avant : tous les appareils du compte) |
> | 1.52 | 26/11/2026 | **Couvertures des guides : Amazon Japon** (choix du propriétaire du 26/11, après l'étude des 159 guides : 159 couvertures Amazon sur 159, plus grandes et plus nettes que Google Books) : US-27, couvertures copiées chez nous depuis Amazon Japon, mention « Couverture : Amazon.co.jp » ; Google Books ne reste qu'en secours et pour le lien « Google Books › » |
> | 1.51 | 25/11/2026 | **À venir** (choix du propriétaire du 25/11) : US-32, une version annoncée n'a pas de coche « ✓ » (catalogue, fiche) avant sa sortie |
> | 1.50 | 25/11/2026 | **À venir** (étape 31, DESIGN §1 novodecies, choix du propriétaire du 25/11 : bande à faire défiler, jeux au catalogue dès l'annonce, guides plus tard) : US-32 (bande « À venir » de l'accueil, étiquette « À venir » au catalogue et sur la fiche), US-33 (importer les annonces de Nintendo) ; US-10 : un jeu à venir n'est plus écarté par l'import des annonces |
> | 1.49 | 25/11/2026 | **Amiibo** (étape 30, intention v1.8, choix du propriétaire du 25/11 : tous les éditeurs, images copiées chez nous, boîte US en plus) : US-29 (amiibo dans le catalogue, coche « Amiibo », fiche de l'amiibo, bloc « Amiibo » de la fiche du jeu), US-30 (« je l'ai » par amiibo), US-31 (ajout des amiibo par le propriétaire, après une planche) |
> | 1.48 | 25/11/2026 | **Guides : livres écartés d'office** (planche 3DS du 25/11, choix du propriétaire) : aussi les recueils de visuels (« 資料集 »), carnets de motifs (« デザインブック ») et imagiers (« ずかん ») |
> | 1.47 | 24/11/2026 | **Guides japonais** (étape 29, intention v1.7, choix du propriétaire du 24/11) : US-27 (guides dans le catalogue, coches « Jeux » / « Guides », page du guide, bloc « Guides » de la fiche ; 3DS et Switch d'abord) et US-28 (ajout des guides par le propriétaire, après une planche) |
> | 1.46 | 24/11/2026 | US-02 : le lien **« Retour au catalogue »** revient aussi **à la même hauteur**, comme « Précédent » (avant : en haut de la liste ; demande du propriétaire) |
> | 1.45 | 24/11/2026 | US-02 : le **tri** est gardé dans l'adresse (`?tri=`, rien pour le tri par défaut) ; « Précédent » depuis une fiche et le lien **« Retour au catalogue »** retrouvent recherche, marché, filtres et tri (bug signalé par le propriétaire, choix du 24/11) |
> | 1.44 | 23/11/2026 | **Jaquettes sans boîtier** (choix du propriétaire) : sur Switch et Switch 2, seule la jaquette est montrée, jamais le boîtier en plastique (gris ou rouge) des photos Nintendo et de gamecartdb, pour un catalogue homogène avec les scans GameTDB |
> | 1.43 | 22/11/2026 | **Captures de jeu** (étape 28, choix du propriétaire) : US-26, jusqu'à 6 captures RAWG par fiche, carrousel sous les informations, image agrandie au toucher, lien actif vers RAWG (conditions de RAWG) |
> | 1.42 | 22/11/2026 | **Prix eBay** (étape 25, étude du 22/11, choix du propriétaire) : US-25, prix **demandé** (médiane des annonces en cours) par version dans la fiche, en euros, JAP et US sur eBay US, PAL sur eBay France + Royaume-Uni ; jamais plus vieux que 6 h ; lien vers les ventes terminées d'eBay |
> | 1.41 | 22/11/2026 | US-02 : le catalogue affiche les **60 premiers jeux**, puis les suivants par lots de 60 **au défilement** (audit de performance, choix du propriétaire) ; compteurs inchangés ; « Précédent » depuis une fiche ramène à la même hauteur |
> | 1.40 | 22/11/2026 | US-19 : « copier à nouveau un lien » devient **« Nouveau lien »** (l'ancien lien cesse de marcher, 7 jours de plus) : la base ne garde que l'empreinte du jeton (ADR-16), le lien n'est donc montré qu'une fois |
> | 1.39 | 21/11/2026 | **Collectionneurs invités** (étape 27, intention v1.5) : US-19 à US-24 (invitation par lien à partager, compte, collection de chacun, profil, profil public, badges) ; US-16 reste valable pour le propriétaire |
> | 1.38 | 21/11/2026 | US-02 : vue **Frise** (demande du propriétaire, maquette validée `maquettes/frise.png`) : jeux en alternance de part et d'autre d'une ligne verticale, année seule au centre ; tris par date seulement |
> | 1.37 | 21/11/2026 | US-06 : filtre **Série** (demande du propriétaire) ; US-04 : séries sur la fiche ; US-11 : séries corrigées à la main, verrouillées. Un jeu peut appartenir à plusieurs séries (Dr. Mario : « Dr. Mario » et « Mario ») |
> | 1.36 | 20/11/2026 | **Ordinateur** (demande du propriétaire) : contenu centré et limité en largeur, catalogue de 2 à 6 colonnes selon l'écran, fiche en 2 colonnes (jaquette à gauche, informations à droite) ; administration inchangée (colonne centrée) |
> | 1.35 | 20/11/2026 | US-10 : l'**éditeur officiel de la région** l'emporte sur GameTDB (Switch, 3DS) ; cartes 3DS « 3DSWare » vendues en boîte selon Nintendo gardées (choix du propriétaire) |
> | 1.34 | 20/11/2026 | En-tête **toujours visible** pendant le défilement (comme gamecartdb) et bouton flottant **« Remonter en haut »** en bas à droite (demande du propriétaire) |
> | 1.33 | 20/11/2026 | US-10 : **jeux absents** (contrôle par les bases officielles de Nintendo) : DS, identifiants en Y et régions vides ; Switch et 3DS, éditeur repris de Nintendo Europe et Japon quand GameTDB n'en donne pas |
> | 1.32 | 20/11/2026 | US-18 : bascule **Tous / First party** en tête de la page Statistiques (demande du propriétaire) |
> | 1.31 | 20/11/2026 | US-02 : tri par défaut **plus récents d'abord** (demande du propriétaire ; avant : plus anciens d'abord) |
> | 1.30 | 20/11/2026 | US-17 : la note Metacritic du catalogue passe **en surimpression sur la jaquette** (coin en haut à droite, couleurs Metacritic), en grille et en liste, au lieu d'une étiquette (demande du propriétaire) |
> | 1.29 | 20/11/2026 | **Boîtes européennes officielles de Nintendo** (choix du propriétaire) : 39 jeux Wii U et Switch sans boîte française chez GameTDB reçoivent la boîte PEGI de nintendo.com, source citée ; boîtes JAP du site japonais écartées (illustrations carrées, pas des boîtes) |
> | 1.28 | 20/11/2026 | **Boîte PAL française d'abord** (Wii U, Switch ; choix du propriétaire) : l'anglaise de GameTDB est souvent un scan allemand (USK) ; jaquettes en place remplacées une fois |
> | 1.27 | 19/11/2026 | **NES** (étape 21) : US-10, 104 jeux ; boîte « (World) » jamais pour le Japon ; codes à la main |
> | 1.26 | 19/11/2026 | **Jaquettes Switch 2 de gamecartdb** (choix du propriétaire, revient sur v1.11) : boîtes américaine et européenne, source citée ; JAP à la main |
> | 1.25 | 19/11/2026 | **Super Nintendo** (étape 20) : US-10, 98 jeux ; boîtes japonaises par les titres japonais de Wikipédia ; codes à la main |
> | 1.24 | 19/11/2026 | **Virtual Boy** (étape 19) : US-10, 11 jeux, Japon et États-Unis seulement ; boîte « (Japan, USA) » réservée aux États-Unis |
> | 1.23 | 19/11/2026 | **Game Boy** (étape 18) : US-10, même recette que la Game Boy Color ; 91 jeux, codes à la main |
> | 1.22 | 19/11/2026 | **Game Boy Color** (étape 17) : US-10, même recette que N64 et GBA ; cartouches « Dual Mode » comprises ; codes DMG- / CGB- |
> | 1.21 | 19/11/2026 | US-02 : **tri par note Metacritic**, groupes par tranche, jeux sans note à la fin (demande du propriétaire) |
> | 1.20 | 19/11/2026 | **Statistiques** (étape 16) : US-18, page de l'administration (collection, régions, Metacritic, état du catalogue) ; compteurs de collection retirés du panneau Filtres (US-16) |
> | 1.19 | 19/11/2026 | **N64 et GBA complétées** (étape 15) : US-10, codes produit et boîtes japonaises retrouvés par le numéro de série No-Intro |
> | 1.18 | 19/11/2026 | **Nintendo 64 et Game Boy Advance** (étape 14) : US-10 (listes Wikipédia, boîtes libretro-thumbnails à leur forme réelle par région, codes à la main) |
> | 1.17 | 19/11/2026 | **Note Metacritic** (étape 13) : US-17, sur la fiche (note + lien) et en étiquette dans le catalogue ; Wikipédia + saisie à la main |
> | 1.16 | 19/11/2026 | US-16 : versions possédées en **étiquettes vertes** JAP / US / PAL, plus de coche sur la jaquette (demande du propriétaire) |
> | 1.15 | 19/11/2026 | US-09 : **icône de compte** en haut des pages publiques, à la place du lien « Administration » du pied de page ; Catalogue et À propos en icônes (demande du propriétaire) |
> | 1.14 | 19/11/2026 | **Ma collection** (étape 12) : US-16, versions régionales possédées, privée, propriétaire seul |
> | 1.13 | 18/11/2026 | **GameCube** (étape 11) : US-10 (disques du commerce, compilations Zelda Collector's Edition et Pac-Man Vs., petite image japonaise faute de scan) |
> | 1.12 | 18/11/2026 | US-06 : filtre **Développeur** (#89), divisions de Nintendo distinctes et entrée « Nintendo (first party) » |
> | 1.11 | 18/11/2026 | **Switch et Switch 2** (étape 10) : US-10 (cartouche mondiale, Switch 2 depuis Wikipédia, case « en boîte », jeux à venir cachés) ; **import des nouveautés** (US-10) |
> | 1.10 | 18/11/2026 | **DS et 3DS** (étape 9) : US-10 (règles des cartes, titres PAL anglais, scans de repli) ; jaquettes aux **proportions de chaque console** (US-02, US-04) |
> | 1.9 | 17/11/2026 | **Wii** (étape 8) : US-01 = un seul catalogue toutes consoles, filtre **Console** (US-06) ; US-10 : import Wii depuis **GameTDB seul**, jaquettes = face avant du scan complet |
> | 1.8 | 17/11/2026 | Référencement précisé (étape 7) : plan du site, robots sans l'administration, adresses canoniques, aperçu de partage avec la jaquette, données structurées |
> | 1.7 | 17/11/2026 | US-06 : filtre « sorti dans la région affichée » retiré (doublon du marché) ; genres = ceux de GameTDB, **tous traduits** en français |
> | 1.6 | 17/11/2026 | US-10 : **IGDB retiré** (#58), GameTDB donne aussi les titres japonais ; sans scan → vignette neutre |
> | 1.5 | 17/11/2026 | US-09 : lien discret « Administration » en pied de page (demande du propriétaire) |
> | 1.4 | 17/11/2026 | US-08 avancée, US-15 logo ; US-10 : **boîte Nintendo exigée**, sortie par région = en boîte dans la région, compilations ; jaquettes = **scans de boîtes** (GameTDB en priorité) et codes produit importés ; US-12 : page « Jaquettes » |
> | 1.3 | 16/11/2026 | Retour sur les maquettes (PR #3) : trame de gamecartdb ; région choisie **sur la fiche** (US-04) ; catalogue filtré par **marché** (US-03) ; recherche **dans le catalogue** (US-05) |
> | 1.2 | 16/11/2026 | **v1 = Wii U seule** ; US-01 en S ; US-10 depuis Wikipédia + IGDB ; US-12 : jaquettes copiées chez nous |
> | 1.1 | 16/11/2026 | US-12 : jaquette = **lien vers une image externe** (pas de copie, pas de photo en v1) |
> | 1.0 | 16/11/2026 | Validée (PR #1) |
> | 0.2 | 16/11/2026 | Questions 1 à 3 tranchées : titre JAP double, PAL par défaut, code produit complété à la main |
> | 0.1 | 16/11/2026 | Premier brouillon |

## 1. Contexte et objectif

Site public de référence des **jeux physiques édités par Nintendo**, sur **toutes les consoles Nintendo**
(**v1 : Wii U seule**, ≈ 50 jeux ; les autres consoles suivront avec la même structure),
avec une bascule **JAP / US / PAL** qui change le titre, la date, le code produit et la jaquette affichés.
Rendu dans l'esprit de gamecartdb.com, en français, pensé d'abord pour l'iPhone.

## 2. Utilisateurs et contexte d'usage

| Élément | Décision |
|---|---|
| Visiteurs | Tout le monde, **sans compte**, en lecture seule |
| Administrateur | Le propriétaire, seul à pouvoir modifier (compte créé à la main) |
| Appareil principal | iPhone 12 mini (375 × 812), Safari iOS ; **ordinateur** pris en charge (navigateur de bureau, dès 1024 px de large) |
| Langue | Interface en français ; titres des jeux tels que publiés dans chaque région ; titre JAP **romanisé** dans le catalogue (repli sur le japonais si absent), **japonais + romanisé** en dessous sur la fiche |

## 3. Vocabulaire

- **Console** : Game & Watch, NES, Super Nintendo, Switch 2… (liste complète en §6).
- **Jeu** : une œuvre (ex. *Super Mario 64*) sur une console donnée.
- **Sortie** : la version d'un jeu dans une région (JAP, US ou PAL) : titre, date, code produit, jaquette.
- **Région affichée** : la région choisie avec le sélecteur ; elle s'applique à tout le site.

## 4. User stories et critères d'acceptation

Priorités : **M** = indispensable (v1), **S** = souhaitable, **C** = bonus.

### Consultation (visiteurs)

#### US-01 — Toutes les consoles dans un seul catalogue (S — dès la 2ᵉ console, SPEC v1.9)
*En tant que visiteur, je parcours les jeux de toutes les consoles au même endroit, et je n'en garde qu'une si je veux.*
- [ ] L'accueil **est** le catalogue de **toutes les consoles** (US-02) ; « Tous les jeux » compte les jeux de toutes.
- [ ] Chaque vignette (grille et liste) indique sa **console**.
- [ ] Le panneau Filtres (US-06) propose **Console** : « Toutes » (par défaut) puis les consoles par ordre
      chronologique, avec leur nombre de jeux ; le choix est gardé dans l'adresse (`?console=wii`).
- [ ] La fiche d'un jeu garde son adresse `/jeux/{console}/{jeu}` ; « Retour au catalogue » ramène à l'accueil.

#### US-02 — Parcourir le catalogue d'une console (M)
*En tant que visiteur, je parcours les jeux Nintendo d'une console, présentés comme sur gamecartdb.*
- [ ] En tête de page : le nom du site, un menu (Catalogue, À propos) et une phrase de présentation.
- [ ] Section « Tous les jeux » avec le **nombre total**, puis la barre d'outils : recherche (US-05), marché (US-03),
      tri, grille / liste, filtres (US-06), et « N jeux affichés sur M ».
- [ ] Les jeux s'affichent en **grille de jaquettes** (2 par ligne sur iPhone) ou en **liste** ; le dernier choix est retenu.
- [ ] Les **60 premiers jeux** s'affichent d'abord, puis les suivants par lots de 60, **tout seuls en approchant du bas**
      (SPEC v1.41) ; « N jeux affichés sur M » et le nombre de jeux par année comptent tous les jeux, pas seulement ceux
      déjà dessinés ; une nouvelle recherche, un filtre, le marché, le tri ou la vue repartent des 60 premiers.
- [ ] Chaque jeu montre jaquette, titre, date et sa **disponibilité par région** (JAP · US · PAL, cochées si sorti).
- [ ] Tri : plus récents d'abord (par défaut, v1.31), plus anciens d'abord, A → Z, **mieux notés** (note Metacritic, v1.21 : de la meilleure
      à la moins bonne, à égalité par titre, jeux sans note à la fin) ; regroupement **par année** en tri par date, **par
      tranche** en tri par note (« 90 et plus », « 75 à 89 », « 50 à 74 », « Moins de 50 », « Sans note »).
- [ ] Le tri est **dans l'adresse** comme la recherche et les filtres (`?tri=anciens`, `az`, `note` ; rien pour « plus
      récents »), v1.45. Revenir d'une fiche, par « Précédent » ou par le lien **« Retour au catalogue »**, retrouve la
      recherche, le marché, les filtres et le tri ; tous deux reviennent à la même hauteur (v1.46). L'icône Catalogue de l'en-tête repart du haut, sans filtre.
- [ ] **Frise** (v1.38) : 3e vue à côté de grille et liste (dernier choix retenu). Une ligne verticale au centre ;
      les jeux, dans l'ordre de leur date de sortie (version du marché choisi), sont placés **en alternance à gauche et
      à droite** ; chacun montre une **grande jaquette**, puis le **titre** et la **console**
      dessous (pas d'étiquettes de régions). Seule l'**année** est marquée, au centre de la ligne, et reste visible en
      haut pendant le défilement. La frise ne connaît que les tris par date : la choisir passe un tri A → Z ou par note
      en « plus récents », et le menu de tri ne propose alors que « plus récents » et « plus anciens ». Recherche,
      marché et filtres s'appliquent comme dans les autres vues ; un jeu sans date est rangé sous « Date inconnue ».
- [ ] La page reste fluide avec 300 jeux (images chargées au fil du défilement).

#### US-03 — Filtrer le catalogue par marché (M)
*En tant que visiteur, je ne vois que les jeux sortis sur un marché, dans la version de ce marché.*
- [ ] Choix du marché : **Tous** (par défaut), **Europe**, **Amérique du Nord**, **Japon**.
- [ ] Avec un marché choisi : seuls les jeux sortis sur ce marché sont listés, avec **le titre, la date et la
      jaquette de ce marché**, sans recharger la page.
- [ ] Avec « Tous » : titre, date et jaquette **PAL**, sinon US, sinon JAP pour un jeu non sorti en Europe.
- [ ] Pour une version **japonaise** (marché Japon, ou « Tous » pour un jeu sorti uniquement au Japon), le catalogue
      (grille, liste, frise, bande « À venir ») et le tri A → Z affichent et trient sur le **titre romanisé** lorsqu'il
      est renseigné, sinon le titre japonais (v1.56) ; la fiche jeu conserve l'écriture japonaise avec la forme
      romanisée dessous.
- [ ] Le marché choisi est conservé à la visite suivante.

#### US-04 — Voir la fiche d'un jeu (M)
*En tant que visiteur, j'ouvre un jeu et je bascule entre ses versions JAP / US / PAL.*
- [ ] Sous la jaquette, un sélecteur **JAP / US / PAL** change la **jaquette**, le titre, la date et le code produit
      affichés ; une région où le jeu n'est pas sorti est désactivée (« non sorti »).
- [ ] La région ouverte par défaut est celle du marché choisi dans le catalogue, sinon PAL.
- [ ] Un bloc **Disponibilité** liste les 3 régions : coché ou non, date, titre s'il diffère.
- [ ] Sont aussi affichés : console, éditeur, développeur, **séries** (v1.37, remplace « franchise »), genre (si connus),
      lien « Retour au catalogue ».
- [ ] La **source** des données est citée (lien vers la fiche d'origine).
- [ ] Une donnée inconnue s'affiche « — », jamais vide ni inventée (fréquent pour le code produit au début, complété via US-11).
- [ ] La fiche a une adresse stable que l'on peut partager.

#### US-17 — Voir la note Metacritic d'un jeu (S, SPEC v1.17)
*En tant que visiteur, je vois d'un coup d'œil comment un jeu a été reçu par la critique.*
- [ ] Sur la fiche, dans le bloc d'informations : « Metacritic » et la note seule (« 85 », sans « /100 ») aux **couleurs Metacritic** (vert ≥ 75, jaune
      50 à 74, rouge < 50), avec un **lien** vers la page Metacritic du jeu quand il est connu ; « — » sans note. La source
      est citée en pied de fiche (« note Metacritic via Wikipédia »).
- [ ] La note n'est **pas** affichée sur les vignettes du catalogue (grille, liste, frise ; v1.58, demande du
      propriétaire) ; elle reste utilisée pour le tri « Mieux notés » et les statistiques.
- [ ] Une note par jeu (celle de sa console ; pas de note par région).

#### US-25 — Voir le prix demandé sur eBay (M, SPEC v1.42)
*En tant que visiteur ou collectionneur, je vois combien coûte à peu près chaque version d'un jeu sur eBay.*
- [x] Sur la fiche, sous « Disponibilité », un bloc **« Prix eBay »** avec une ligne par région (Japon, États-Unis,
      Europe) ; la version choisie sous la jaquette est surlignée. Maquette : `maquettes/prix-ebay.png`.
- [x] Prix = **médiane des annonces en cours** qui parlent bien de ce jeu (lots, guides, boîtes vides et autres
      versions écartés), en **euros** arrondis à l'euro, avec le nombre d'annonces et le marché : **JAP** et **US** sur
      eBay US (JAP : annonces qui mentionnent le Japon), **PAL** sur eBay France et Royaume-Uni réunis. Dollars et
      livres convertis au taux du jour de la Banque centrale européenne.
- [x] Moins de **5 annonces** : « Pas assez d'annonces (N) », sans prix. Version non sortie : « Non sorti », sans lien.
- [x] Un lien **« eBay › »** par version sortie ouvre, dans un nouvel onglet, la recherche des **objets vendus** de ce
      jeu sur le marché de la région (ebay.com, ebay.fr).
- [x] Sous le bloc : « Prix **demandé** : médiane des annonces en cours (pas des ventes), boîte complète ou jeu seul
      confondus », la conversion et l'ancienneté (« mis à jour il y a 2 h »). La source est citée en pied de fiche.
- [x] Un prix n'a jamais **plus de 6 heures** (contrat d'eBay). La fiche s'affiche sans attendre ; le prix arrive juste
      après (emplacement « Chargement du prix… »).
- [x] eBay indisponible ou quota du jour épuisé : le bloc entier est masqué, le reste de la fiche ne change pas.
- Hors périmètre : prix dans le catalogue, tri par prix, prix « complet » et « jeu seul » séparés (une annonce
      sur deux ne le précise pas), prix des ventes terminées (accès refusé par eBay au 22/11).

#### US-26 — Voir des captures du jeu (M, SPEC v1.43)
*En tant que visiteur, je vois à quoi ressemble le jeu, pas seulement sa boîte.*
- [x] Sur la fiche, sous les informations et avant « Disponibilité », un bloc **« Captures »** : jusqu'à **6 images**
      de jeu dans un **carrousel** qui défile au doigt (une image et le début de la suivante), avec des points de
      position. Maquettes : `maquettes/captures-rawg.png`, `maquettes/captures-rawg-agrandie.png`.
- [x] Un toucher ouvre l'image **en grand** sur fond sombre (« 2 / 6 », glisser pour la suivante, « Fermer »,
      touche Échap au clavier). Chaque image a un texte de remplacement (« Splatoon, capture 2 sur 6 »).
- [x] Les captures sont les mêmes pour les 3 régions (images du jeu, pas de la boîte).
- [x] Source : **RAWG**, avec un **lien actif** vers la page du jeu chez RAWG sous le carrousel (« Captures : RAWG »)
      et dans les sources du pied de fiche et de la page « À propos » (conditions d'utilisation de RAWG).
- [x] Un jeu sans captures, ou que RAWG ne permet pas de reconnaître avec certitude (titre **et** console), n'a pas
      de bloc ; jamais les captures d'un autre jeu.
- [x] Les images arrivent sans ralentir l'affichage de la fiche (petites images pour le carrousel, grande seulement
      à l'agrandissement) ; une image qui ne charge pas est retirée du carrousel.
- Hors périmètre : vidéos, captures dans le catalogue, choix des captures à la main (plus tard dans l'administration
      si besoin), captures propres à une région.

#### US-27 — Voir les guides japonais (L, SPEC v1.47)
*En tant que visiteur ou collectionneur, je trouve les guides de jeu japonais (攻略本) d'un jeu et où les acheter.*
- [ ] Un **guide** est un livre japonais de stratégie consacré à un ou plusieurs jeux du catalogue (guide officiel,
      « パーフェクトガイド », « 攻略本 »…) ; **jamais** un artbook, un livre de croquis, un magazine ou un manga. Un guide
      peut couvrir **plusieurs jeux** (Pokémon Or et Argent). Consoles : **3DS et Switch d'abord**, les autres ensuite.
- [ ] Dans la barre d'outils du catalogue, deux coches **« Jeux »** et **« Guides »** choisissent ce qui s'affiche ;
      à l'ouverture, **« Jeux » seule** est cochée (catalogue inchangé). Le choix est gardé dans l'adresse
      (`?voir=guides`, `?voir=jeux,guides` ; rien pour le défaut) ; on ne peut pas tout décocher.
- [ ] Les guides ne s'affichent que sur les marchés **« Tous »** et **« Japon »** (US-03) ; sur « Europe » ou
      « Amérique du Nord », la coche « Guides » est grisée avec la mention « Guides : marché Japon ».
- [ ] Chaque guide a **sa carte** (grille et liste) : **couverture**, titre japonais, éditeur, année, une étiquette
      **« Guide »** et la console du jeu ; sans couverture, une vignette neutre (titre, éditeur, année), comme un jeu
      sans jaquette. Compteur : « N jeux et M guides affichés ».
- [ ] La **recherche** (US-05) porte aussi sur le titre du guide, son éditeur et le titre des jeux qu'il couvre ; les
      **filtres** (US-06) Console, Année, Genre, Développeur et Série s'appliquent au **jeu** couvert (année : celle du
      guide) ; les **tris** par titre et par date classent jeux et guides ensemble ; le tri par note place les guides
      à la fin. Frise : les guides prennent la date de leur parution.
- [ ] Un toucher sur la carte ouvre la **page du guide** (`/guides/{isbn}`) : couverture en grand, titre japonais,
      éditeur, date de parution, **ISBN**, nombre de pages, le ou les **jeux couverts** (vignette et lien vers leur
      fiche), et des liens d'achat **« Amazon Japon › »** et **« Suruga-ya › »** (occasion) qui ouvrent, dans un nouvel
      onglet, la recherche de cet ISBN. Pas de prix affiché.
- [ ] Sur la **fiche du jeu**, un bloc **« Guides (N) »** après « Captures » liste ses guides (petite couverture, titre,
      éditeur, année), chacun menant à sa page ; pas de bloc si le jeu n'a aucun guide.
- [ ] Couvertures : **Amazon Japon**, copiées chez nous (SPEC v1.52 : plus grandes et plus nettes que Google Books,
      et présentes pour les guides que Google Books n'a pas), avec la mention **« Couverture : Amazon.co.jp »** ; un
      guide sans couverture Amazon prend celle de **Google Books**, affichée depuis Google avec la mention **« powered
      by Google »**. Sur la page du guide, un lien **« Google Books › »** vers la page du livre quand Google Books le
      connaît ; la liste des guides vient de la **Bibliothèque nationale de la Diète** (NDL Search). Sources citées en
      pied de page et dans « À propos ». Une couverture qui ne charge pas laisse place à la vignette neutre.
- [ ] La page du guide est préparée à l'avance comme la fiche d'un jeu, a son titre et sa description pour les
      moteurs de recherche, et figure dans le plan du site.
- Hors périmètre : case « j'ai ce guide » dans Ma collection (plus tard), prix des guides, scans ou aperçu du contenu,
      guides en anglais ou en français, guides du rétro avant les 3DS et Switch (couvertures quasi introuvables).

#### US-29 — Voir les amiibo (L, SPEC v1.49)
*En tant que visiteur ou collectionneur, je trouve tous les amiibo, leur sortie dans chaque région et les jeux qui les lisent.*
- [x] Un **amiibo** est un objet NFC de Nintendo : **figurine**, **carte** (Animal Crossing, Mario Sports Superstars…),
      **peluche** (Yoshi en laine), **bracelet** (Super Nintendo World) ou **bloc** (My Mario). **Tous les éditeurs**
      sont inclus (Street Fighter 6, Monster Hunter, Shovel Knight…), avec l'éditeur affiché sur la fiche.
- [x] Dans la barre d'outils du catalogue, une coche **« Amiibo »** s'ajoute à « Jeux » et « Guides » (US-27) ; à
      l'ouverture, « Jeux » seule est cochée. Le choix est gardé dans l'adresse (`?voir=amiibo`, `?voir=jeux,amiibo`…) ;
      on ne peut pas tout décocher.
- [x] Chaque amiibo a **sa carte** (grille et liste) : **image de la figurine**, nom, **série amiibo**, une étiquette
      du type (**« Figurine »**, « Carte », « Peluche », « Bracelet », « Bloc ») et la date de sortie du marché choisi
      (US-03) ; un amiibo non sorti sur ce marché est caché, comme un jeu. Compteur : « N jeux, M guides et P amiibo
      affichés » (seulement ce qui est coché).
- [x] La **recherche** (US-05) porte aussi sur le nom de l'amiibo, sa série amiibo et sa série de jeux ; filtres
      (US-06) : **Année** (date de sortie), **Série** (série de jeux) et **Console** (amiibo lu par au moins un jeu de
      cette console) s'appliquent ; Genre et Développeur ne concernent que les jeux et cachent les amiibo. Un filtre
      **Type d'amiibo** (`?type=`, v1.54 : Figurine, Carte, Peluche, Bracelet, Bloc, avec le nombre par type sur le
      marché) apparaît dans le panneau Filtres uniquement quand « Amiibo » est coché ; actif, il cache les jeux et les
      guides (et se retire si on décoche « Amiibo »). Les tris par titre et par date classent tout ensemble ; le tri
      par note place les amiibo à la fin. Frise : date de sortie.
- [x] Un toucher sur la carte ouvre la **fiche de l'amiibo** (`/amiibo/{nom-serie}`) : image en grand, **photo de la
      boîte américaine** quand Nintendo US la montre (264 amiibo ; sinon rien), nom, type, série amiibo, série de jeux,
      éditeur ; **bascule JAP / US / PAL** (même composant que la fiche du jeu) qui change la **date de sortie** (« Non
      sorti dans cette région » sinon).
- [x] Bloc **« Jeux compatibles (N) »** : les jeux qui lisent l'amiibo et ce qu'il y débloque (texte de la source, en
      anglais) ; un jeu du catalogue mène à sa fiche, un jeu absent du catalogue (autre éditeur, dématérialisé) est
      listé sans lien.
- [x] Bloc **« Prix eBay »** comme sur la fiche du jeu (US-25) : prix demandé de l'amiibo neuf ou d'occasion, masqué si
      eBay ne répond pas.
- [x] Sur la **fiche du jeu**, un bloc **« Amiibo (N) »** liste les amiibo qu'il lit (petite image, nom), chacun menant
      à sa fiche ; pas de bloc s'il n'en lit aucun.
- [x] Images **copiées chez nous** (comme les jaquettes) ; sources citées en pied de page et dans « À propos » :
      AmiiboAPI (liste, dates, jeux compatibles, images) et Nintendo (amiibo de 2026, boîtes US).
- [x] La fiche de l'amiibo est préparée à l'avance, a son titre et sa description pour les moteurs de recherche, et
      figure dans le plan du site.
- Hors périmètre : boîtes JAP et PAL, variantes de boîte (éditions limitées, packs), cartes en vente au détail
      regroupées par coffret, traduction en français de ce que débloque un amiibo, badges amiibo (plus tard).

#### US-32 — Voir ce qui arrive (M, SPEC v1.50)
*En tant que visiteur, je vois d'un coup d'œil les prochaines sorties de Nintendo, comme « Coming up » sur gamecartdb.*
- [ ] Sur l'accueil, sous le bandeau et avant « Tous les jeux », une section **« À venir »** avec leur nombre : une
      **bande à faire défiler** de côté, la sortie **la plus proche d'abord**. Pas de section s'il n'y a rien à venir.
- [ ] Une carte par élément à venir : image (jaquette officielle ou vignette neutre pour un jeu, image pour un amiibo),
      **date annoncée** sur l'image, titre, et l'étiquette de la console (jeu) ou « Amiibo » et sa série (amiibo). Un
      toucher ouvre la fiche.
- [ ] La date suit le marché choisi (US-03) ; un élément pas annoncé sur ce marché n'est pas dans la bande. Sur « Tous » :
      **titre et jaquette** suivent la priorité **PAL → US → JAP** (comme US-03, v1.57), et la date reste **la plus
      proche des trois régions**.
- [ ] Une date imprécise s'écrit comme annoncée : « 28 janv. 2027 », « Janvier 2027 », « Printemps 2027 », « 2027 » ;
      sans date, « Date à venir », en fin de bande. Une date « à déterminer » des sources (31/12/2050 chez Nintendo
      Europe, 31/12 de l'année chez Nintendo US) n'est jamais affichée telle quelle.
- [ ] **Jeux** : un jeu annoncé est **masqué par défaut dans « Tous les jeux »** (SPEC v1.55 ; visible dans la bande
      « À venir ») et s'y affiche en décochant **« Déjà sortis uniquement »** dans Filtres (`?avenir=1`), avec une
      étiquette **« À venir »** sur sa carte (grille, liste, frise) et sur sa fiche, et sa date annoncée ; recherche,
      filtres et tris s'appliquent comme aux autres jeux (tri par date : rangé à sa date annoncée ; une date à l'année
      seule ou à la saison va à la fin de son année). Le compteur de l'année dit « N jeux à venir » quand ils le sont tous.
- [ ] Le jour de sa sortie, l'étiquette disparaît et le jeu quitte la bande **sans intervention** (page refaite
      toutes les 5 minutes) ; jaquette de la boîte, code produit et date exacte arrivent avec l'import suivant (US-10).
- [ ] Sur la fiche d'un jeu à venir : pas de case « je l'ai » (US-16) ni de prix eBay (US-25) avant sa sortie.
- [ ] Une version annoncée garde son étiquette de région (JAP · US · PAL) **sans coche « ✓ »** avant sa sortie
      (catalogue et fiche, choix du 25/11) ; la coche arrive le jour de la sortie.
- [ ] **Amiibo** : les amiibo à venir entrent dans la bande quand l'étape 30 sera faite (US-29, mêmes règles de date).
- Hors périmètre : guides à venir (plus tard, après l'étape 29 et une vérification de NDL), précommandes et prix,
  alertes de sortie, jeux annulés affichés comme tels (retirés à la main par le propriétaire).

#### US-05 — Rechercher un jeu (M)
*En tant que visiteur, je trouve un jeu en tapant une partie de son titre, directement dans le catalogue.*
- [ ] Le champ de recherche est **dans la barre d'outils du catalogue** ; la liste se filtre **au fil de la frappe**.
- [ ] La recherche porte sur les titres des **3 régions**, l'éditeur et le développeur.
- [ ] Elle ignore majuscules, accents et ponctuation (« pokemon » trouve « Pokémon »).
- [ ] Aucun résultat → message clair et bouton pour effacer la recherche.

#### US-06 — Filtrer le catalogue (S)
- [ ] Filtres combinables : **console** (US-01), disponibilité (sorti dans les 3 régions / exclusif à une région :
      JAP, US ou PAL), année, genre. Le marché (US-03) filtre déjà sur « sorti dans cette région ».
- [ ] Les genres sont ceux de GameTDB, **tous traduits** en français ; un jeu peut en avoir plusieurs.
- [ ] Les filtres actifs sont visibles et effaçables en un tap.
- [ ] **Développeur** (SPEC v1.12, #89) : liste comme Genre, studios triés par nombre de jeux, avec ce nombre. Noms
      nettoyés à l'affichage, sans réimport (« LEVEL-5 », « Level 5 » → « Level-5 » ; « Inc. », « Ltd. » retirés) ;
      un jeu à plusieurs studios apparaît sous chacun. Les divisions de Nintendo (EAD, EPD, SPD…) restent distinctes,
      et une entrée **« Nintendo (first party) »** en tête regroupe les divisions et les filiales détenues par
      Nintendo (Retro Studios, Monolith Soft, NST, NDcube, 1-Up Studio, Next Level Games) ; HAL Laboratory,
      Intelligent Systems et Game Freak n'en font pas partie.
- [ ] **Série** (v1.37) : liste comme Développeur, « Toutes » puis les séries par **ordre alphabétique** avec leur
      nombre de jeux, puis **« Sans série »**. Un jeu peut appartenir à **plusieurs** séries, d'une série large à une
      sous-série (Dr. Mario : « Mario » et « Dr. Mario ») : il apparaît sous chacune. Noms de séries en français quand
      un nom français existe (« Professeur Layton »), sinon le nom anglais ; une même série a un seul nom.
- [ ] Les séries sont trouvées automatiquement (titre du jeu, puis Wikidata), pour les jeux existants comme pour les
      jeux importés ensuite ; un jeu sans série connue est « Sans série », jamais une série devinée au hasard.
- [ ] **Déjà sortis uniquement** et **Avec image uniquement** (v1.55) : deux coches dans le panneau Filtres,
      **cochées par défaut**, appliquées au catalogue (jeux, guides, amiibo) mais jamais à la bande « À venir ».
      Un item à venir est masqué tant que « Déjà sortis uniquement » est cochée (`?avenir=1` pour l'inclure) ; un item
      sans image (jaquette, couverture ou photo) est masqué tant que « Avec image uniquement » est cochée
      (`?sans-image=1` pour l'inclure). Décocher une coche ajoute une pastille active effaçable en un tap ;
      `/api/suivi` suit les mêmes règles.

#### US-07 — Mentions et sources (M)
- [ ] Une page « À propos » indique que le site est un projet de fan **non affilié à Nintendo**, que les titres et
      visuels appartiennent à leurs propriétaires, et liste les sources de données avec leur licence.

#### US-08 — Thème clair / sombre (S, avancée à l'étape 5)
- [ ] Le site suit le réglage de l'iPhone ; un bouton permet de forcer clair ou sombre.
- [ ] Le choix forcé est retenu d'une visite à l'autre ; aucun éclair blanc au chargement en mode sombre.

#### US-15 — Logo du site (S)
- [ ] Un petit logo **cartouche** (grise, étiquette bleue « DB », sans texte ni logo Nintendo) figure dans l'en-tête,
      lisible en clair comme en sombre.
- [ ] Il sert d'icône d'onglet et d'icône d'écran d'accueil iPhone.

### Collection (propriétaire connecté)

#### US-16 — Cocher les versions que je possède (M, SPEC v1.14)
*En tant que propriétaire connecté, je note les versions régionales de mes jeux pour savoir ce qui me manque.*
- [ ] Sur la fiche d'un jeu, chaque région **sortie** (JAP, US, PAL) a une case « Je l'ai » ; un tap coche ou décoche,
      immédiatement enregistré. Une région non sortie n'a pas de case.
- [ ] Sur le catalogue, les étiquettes **JAP / US / PAL** sous la jaquette passent en **vert** (texte, coche et contour)
      pour chaque version possédée (v1.16, demande du propriétaire : rien sur la jaquette).
- [ ] Filtre **Collection** dans le panneau : Tous / Possédés / Manquants, selon la version du marché affiché (marché
      « Tous » : au moins une version possédée).
- [ ] ~~Un compteur par console en tête du panneau Filtres~~ : déplacé dans la page **Statistiques** (US-18, v1.20).
- [ ] La collection est **privée** : un visiteur ne voit ni case, ni coche, ni filtre, ni compteur, et ne peut ni lire
      ni modifier la collection, même en appelant directement le serveur. Les pages publiques restent préparées à
      l'avance ; la collection s'ajoute dans le navigateur une fois connecté.
- [ ] Supprimer un jeu (US-11) retire aussi ses versions de la collection.

#### US-30 — Mes amiibo (S, SPEC v1.49)
*En tant que collectionneur connecté (propriétaire ou invité), je coche les amiibo que je possède.*
- [x] Sur la fiche de l'amiibo, une case **« Je l'ai »** (une seule par amiibo, pas par région), privée comme le reste
      de la collection (US-16, US-21) ; non connecté, elle n'apparaît pas.
- [x] Dans le catalogue, la carte d'un amiibo possédé porte une **marque verte** (jeton `possede`, comme les
      étiquettes JAP / US / PAL des jeux) ; le filtre « Ma collection » (`?collection=`) s'applique aussi aux amiibo.
- [x] **Mon profil** (US-22) et le **profil public** (US-23) ajoutent une ligne **« Amiibo : N / total »** et les
      derniers amiibo ajoutés figurent dans « Derniers ajouts ».
- Hors périmètre : badges amiibo, état de l'exemplaire (en boîte ou non), version régionale possédée.

### Collectionneurs invités (étape 27, intention v1.5 décision 9)

Vocabulaire : un **collectionneur** est un compte invité par le propriétaire ; il a sa collection, son profil et ses
badges, et **ne modifie jamais le catalogue** (l'administration lui reste fermée). Le propriétaire est aussi un
collectionneur. Une **version** est un jeu dans une région (JAP, US ou PAL).

#### US-19 — Inviter un collectionneur (S, SPEC v1.39)
*En tant que propriétaire, j'invite un ami pour qu'il tienne sa collection sur le site.*
- [x] Une page de l'administration « Collectionneurs » : je crée une invitation (avec un nom pour m'en souvenir,
      par exemple « Léa ») et j'obtiens un **lien à partager**, valable 7 jours et utilisable une seule fois, que
      j'envoie moi-même (SMS, messagerie) ; bouton « Copier le lien » (choix du propriétaire : aucun e-mail envoyé par
      le site, donc aucun service d'e-mail à configurer). Pas d'inscription ouverte : sans lien valide, aucun compte
      ne peut être créé.
- [x] La page liste les collectionneurs (pseudo, adresse e-mail de connexion, inscrit le, nombre de jeux) et les
      invitations en attente ; je peux créer un **nouveau lien** (le lien n'est montré qu'une fois : l'ancien cesse de marcher et le délai
      repart pour 7 jours, SPEC v1.40), l'annuler, ou **supprimer un compte** (avec
      confirmation : sa collection et son profil sont effacés).

#### US-20 — Accepter une invitation (S, SPEC v1.39)
*En tant qu'invité, je crée mon compte depuis le lien reçu.*
- [x] Le lien ouvre une page « Bienvenue » : je saisis mon **adresse e-mail** (elle sert à me connecter), un **mot de
      passe** (8 caractères au moins), un **pseudo** (3 à 20 lettres, chiffres, tirets ; unique, sans distinction de
      majuscules) et un avatar, puis j'arrive sur mon profil, déjà connecté.
- [x] Un lien expiré ou déjà utilisé affiche un message clair (« demandez une nouvelle invitation »).
- [x] Je me connecte ensuite par la même page de connexion que le propriétaire ; l'icône de compte de l'en-tête mène
      à **mon profil** (au propriétaire : à l'administration, avec un lien vers son profil).

#### US-21 — Tenir ma collection (S, SPEC v1.39)
*En tant que collectionneur connecté, je coche les versions que je possède, comme le propriétaire.*
- [x] Mêmes cases « Je l'ai » sur la fiche, étiquettes vertes et filtre **Collection** dans le catalogue que US-16 ;
      chaque compte ne voit et ne modifie que **sa** collection, même en appelant directement le serveur.
- [x] La date d'ajout de chaque version est gardée (pour « derniers ajouts », US-22).

#### US-22 — Mon profil (M, SPEC v1.39)
*En tant que collectionneur, je vois ma collection résumée et mes badges.*
- [x] Page « Mon profil » : **pseudo**, **avatar** choisi parmi une douzaine d'icônes du site (manette, cartouche,
      étoile, champignon…, dessinées pour le site : aucune image de Nintendo ; pas d'envoi de photo), modifiables.
- [x] **Statistiques** : nombre de jeux et de versions possédés ; par console (jeux possédés / jeux du catalogue,
      en barre de progression) ; par région (JAP, US, PAL).
- [x] **Derniers ajouts** : les 6 dernières versions cochées (jaquette, titre, région), liens vers les fiches.
- [x] **Badges** gagnés (US-24), puis les prochains badges à gagner avec leur progression (« 18 / 25 jeux »).
- [x] Interrupteur **« Profil public »**, éteint par défaut (US-23), avec l'adresse à partager quand il est allumé.

#### US-23 — Profil public (S, SPEC v1.39)
*En tant que visiteur, j'ouvre le profil qu'un collectionneur a partagé.*
- [x] Adresse `/collectionneurs/{pseudo}` : pseudo, avatar, badges, statistiques, derniers ajouts, et la liste des
      jeux possédés (par console). Jamais l'adresse e-mail.
- [x] Un profil non public, ou un pseudo inconnu, donne la page « introuvable » : on ne peut pas savoir si le compte
      existe. Les profils ne sont pas proposés aux moteurs de recherche (`noindex`), ni listés nulle part.
- [x] Rendre le profil privé le retire aussitôt (au plus le temps de rafraîchissement des pages, 5 minutes).

#### US-24 — Gagner des badges (M, SPEC v1.39)
*En tant que collectionneur, je gagne des badges selon ma collection.*
- [x] Badges calculés à partir de la collection (un **jeu** compte s'il est possédé dans au moins une région) ; ils se
      perdent si les versions sont décochées. Chacun a un nom, une icône et une explication.
- [x] **Total** : 10, 25, 50, 100, 250, 500 jeux (« Débutant », « Amateur », « Passionné », « Collectionneur »,
      « Expert », « Légende »).
- [x] **Par console** (pour chaque console) : 10 jeux ; la moitié des jeux de la console au catalogue ; tous
      (« Complet »). Le catalogue évolue : un badge « Complet » se perd si un jeu est ajouté à la console.
- [x] **Par série** : tous les jeux d'une série d'au moins 3 jeux (étape 23), sur toutes les consoles (« Série
      complète : Metroid »).
- [x] **Par région** : 10 et 50 versions japonaises (« Importateur ») ; 10 et 50 versions américaines ; un même jeu
      possédé dans les **3 régions** (« Tour du monde »), puis 10 jeux dans les 3 régions.

#### US-34 — Synchroniser ma collection depuis CLZ Cloud (M, SPEC v1.59)
*En tant que collectionneur connecté, je mets à jour mes coches « Je l'ai » à partir d'un export CLZ Games (XML ou CSV), depuis mon profil.*
- [x] Accessible depuis **Mon profil** (`/profil` → `/profil/clz`), réservé au compte connecté (renvoie vers la
      connexion si visiteur). Aucun secret CLZ ni scraping : le fichier exporté depuis `cloud.clz.com` (XML ou CSV)
      est lu localement dans le navigateur.
- [x] Les jeux sur d'autres consoles que Nintendo et les jeux hors collection (`Wish List`, `Sold`…) sont ignorés ;
      tous les jeux sur consoles Nintendo sont rapprochés du catalogue Nintendo DB (console + titre sur PAL, US, JAP
      et JAP romanisé), sans filtrer sur le champ éditeur de CLZ (ex. *Bayonetta 2*).
- [x] Les rapprochements approchés (préfixes de gamme *New Play Control!*, mot « Version », sous-titres légèrement
      différents) sont signalés par **« ≈ »** ; deux épisodes différents (ex. *Super Mario Galaxy* / *Galaxy 2*) ne
      sont jamais confondus.
- [x] La région (JAP / US / PAL) est lue dans CLZ (`Region`), sinon déduite de la console (`Famicom` / `Super Famicom`
      → JAP), du code-barres JAN (`45`/`49` sur 13 chiffres → JAP), d'une sortie unique, ou de la **région par défaut**
      choisie (PAL par défaut), et reste modifiable ligne par ligne dans l'aperçu.
- [x] Un **aperçu avant validation** sépare : **À ajouter** (pré-cochés), **Déjà cochés** (compteur), **Absents de
      CLZ** (décochés par défaut pour éviter tout retrait accidentel) et **Non reconnus** (filtrables sur éditeur
      Nintendo dans CLZ, avec lien vers la recherche du catalogue).
- [x] L'application met à jour uniquement les `possessions` du compte connecté (RLS), rafraîchit `/profil` et le profil
      public, et peut être relancée régulièrement sans créer de doublon.

### Administration (propriétaire)

#### US-09 — Se connecter (M)
- [ ] Une page de connexion (e-mail + mot de passe), atteinte par l'**icône de compte** en haut de chaque page
      publique (v1.15, remplace le lien « Administration » du pied de page, retiré) : non connecté, elle ouvre la
      connexion ; connecté, elle est pleine et colorée et ouvre directement l'administration (le propriétaire est
      le seul compte ; des profils utilisateurs viendront plus tard). Pour lui faire place sur 375 px, « Catalogue »
      et « À propos » deviennent des **icônes** (nommées pour les lecteurs d'écran, page courante en couleur).
- [ ] L'en-tête (logo, nom, icônes) **reste collé en haut de l'écran** pendant le défilement (v1.34) ; sur les pages
      publiques, un bouton rond **« Remonter en haut »** apparaît en bas à droite après un défilement et ramène en haut.
- [ ] Les fonctions de modification n'apparaissent qu'une fois connecté ; un visiteur ne peut rien modifier,
      même en appelant directement le serveur.
- [ ] Un bouton permet de se déconnecter, **sur cet appareil seulement** (v1.53) : les autres appareils du compte
      restent connectés.

#### US-10 — Importer les jeux d'une console depuis Wikipédia et GameTDB (M ; Wii : GameTDB seul)
*En tant que propriétaire, je remplis le catalogue d'une console sans tout saisir à la main.*
- [ ] Je choisis une console et lance l'import ; un **aperçu** montre les jeux trouvés avant d'enregistrer.
- [ ] Ne sont retenus que les jeux ayant **au moins une boîte éditée par Nintendo** (disque en boîte ; une boîte
      ne contenant qu'un code de téléchargement ne compte pas).
- [ ] Une région n'est affichée comme « sortie » que si le jeu y est sorti **en boîte** ; une sortie seulement en
      téléchargement compte comme non sortie.
- [ ] Un jeu vendu en boîte seulement dans une **compilation** (ex. NES Remix + NES Remix 2 → « NES Remix Pack »)
      a une fiche pour la compilation, pas pour chaque jeu.
- [ ] Un nouvel import **n'écrase pas** mes corrections manuelles ; il signale les différences.
- [ ] Un résumé indique : ajoutés, mis à jour, ignorés (avec la raison).
- [ ] Chaque jeu importé garde le lien vers sa fiche d'origine (Wikipédia).
- [ ] Le titre japonais (en japonais, avec sa forme romanisée) vient de GameTDB.
- [ ] Les **jaquettes de chaque région** sont récupérées et copiées chez nous : en priorité le **scan de la vraie
      boîte** (GameTDB) ; une région sans scan garde une vignette neutre, signalée dans le résumé.
- [ ] Le **code produit** de chaque région est importé quand la source le connaît (ex. `WUP-P-ALZP`).
- [ ] **Wii** (SPEC v1.9) : liste, titres par région, dates, développeurs, genres et titres japonais viennent de
      **GameTDB seul** (disques du commerce, identifiant en R ou S) ; la fiche cite GameTDB comme source. Même règle
      qu'en Wii U : au moins une boîte éditée par Nintendo, toutes les régions sorties en boîte listées. Un disque qui
      n'est pas un jeu (genre GameTDB « software », ex. Wii Startup Disc, #90) est écarté.
- [ ] Wii : code produit `RVL-` + 4 caractères (ex. `RVL-RMCP`) ; le suffixe de pays imprimé sur la boîte (`-UKV`,
      `-USA`…) n'est pas connu de la source, il se complète à la main.
- [ ] Wii : la jaquette est la **face avant** découpée dans le scan complet de la boîte (≈ 485 px de large, aucune
      source ouverte ne fait mieux) ; une photo (US-12) peut la remplacer.
- [ ] **DS et 3DS** (SPEC v1.10) : GameTDB seul, comme la Wii. Cartes du commerce seulement : ni démos, bornes ou
      téléchargements (DS : titres « (Demo) », « Download », « Kiosk » ; les identifiants en Y ne sont plus écartés
      depuis v1.33 : Kirby Super Star Ultra, Professeur Layton…), ni logiciels (genre « software »), ni jeux Super
      Nintendo ou eShop de la 3DS (seuls les identifiants en A, B, C, E sont gardés). DS : une carte sans région prend
      celle de son identifiant (Pokémon Noir et Blanc, v1.33).
- [ ] Switch et 3DS (v1.33) : quand GameTDB ne donne **pas d'éditeur**, le jeu compte comme édité par Nintendo si
      Nintendo Europe ou Nintendo Japon le disent (Fire Emblem: Three Houses, Pikmin 4…). Depuis v1.35, un éditeur
      renseigné par GameTDB cède devant l'éditeur officiel **de la région de la carte** : Nintendo Europe pour une carte
      européenne, Nintendo Japon pour une japonaise (Dragon Quest Builders : « Square Enix » chez GameTDB, Nintendo en
      Europe) ; une carte seulement américaine garde l'éditeur de GameTDB (pas de base officielle américaine).
- [ ] 3DS (v1.35) : une carte classée « 3DSWare » (téléchargement) par GameTDB compte comme une boîte si la base
      officielle de sa région la dit vendue en boîte par Nintendo (Fire Emblem Fates, Ever Oasis, Culdcept) ; une carte
      américaine suit l'Europe ou le Japon.
- [ ] DS et 3DS : en Europe, le titre est celui de la carte anglaise quand il y en a plusieurs (pas « Professor Layton
      und… ») ; codes produit `NTR-` (DS), `CTR-P-` (3DS), `KTR-P-` (New 3DS).
- [ ] DS et 3DS : jaquette = scan de la face (haute définition, sinon scan moyen de 400 px si c'est tout ce qui existe).
- [ ] Les jaquettes gardent les **proportions de la boîte de leur console** : presque carrées pour DS et 3DS, en
      hauteur pour Wii et Wii U (vignettes, fiche, page « Jaquettes »).
- [ ] **Switch** (SPEC v1.11) : GameTDB seul. Une cartouche « ALL » (mondiale) vaut sortie dans les 3 régions, avec
      la **même date et le même code produit** (`HAC-P-` + identifiant, ex. `HAC-P-AAAAA`) ; une cartouche propre à une
      région la remplace dans cette région. Cartouches seulement chinoises ou coréennes ignorées ; packs et éditions
      spéciales (identifiant terminé par un chiffre) écartés ; une réédition avec extension (« + … Expansion ») cède
      la place à la cartouche d'origine.
- [ ] Switch : jaquette **propre à chaque région** : US (scan US), PAL (scan FR, sinon EN, sinon DE : SPEC v1.28 ; sinon boîte européenne officielle de Nintendo quand elle existe, SPEC v1.29), JAP (scan japonais,
      352 × 570 px, le plus grand qui existe) ; proportions de la boîte Switch (en hauteur, ≈ 0,62).
- [ ] Switch et Switch 2 : **la jaquette seule, sans le boîtier** en plastique autour (SPEC v1.44) ; une photo de
      boîte (Nintendo, gamecartdb) est recadrée. Exceptions : boîtes Nintendo Labo (en largeur, boîte en carton).
- [ ] **Switch 2** (SPEC v1.11) : GameTDB n'a pas de base. Liste Wikipédia « List of Nintendo Switch 2 games » :
      jeux dont l'éditeur contient Nintendo ; titre, développeur et **une date commune aux 3 régions** ; pas de code
      produit. Jaquettes US et PAL copiées de **gamecartdb.com** (v1.26 : boîte américaine ESRB, européenne PEGI ;
      source « gamecartdb » citée sur la fiche et dans À propos ; jamais remplacées par un import) ; japonaise :
      vignette neutre, **photo ajoutée à la main** (US-12).
- [ ] Switch 2 : chaque nouveau jeu a une case **« en boîte »** dans l'aperçu ; un jeu décoché (téléchargement
      seul, ex. Welcome Tour) est **mémorisé** et n'est plus reproposé aux imports suivants (réactivable).
- [ ] Toutes consoles : un jeu **pas encore sorti** (toutes ses dates connues sont futures) n'est pas importé ; il est
      ignoré avec la raison « à venir » et arrivera avec un import suivant. Switch 2 : un jeu sans date au jour près
      (« 2027 », « Q2 2027 », « TBA ») est aussi « à venir ».
      **SPEC v1.50** : cette règle reste pour l'import d'une console ; les jeux à venir entrent par l'**import des
      annonces** (US-33), et l'import de la console complète ensuite le même jeu à sa sortie (pas de doublon).
- [ ] **Import des nouveautés** (SPEC v1.11) : l'aperçu classe chaque jeu en **nouveau**, **modifié** (avec les champs
      qui changent) ou **inchangé** par rapport à la base ; par défaut seuls les nouveaux et modifiés sont enregistrés,
      et seules les jaquettes **manquantes** sont copiées. « Tout réenregistrer » reste possible.
- [ ] **GameCube** (SPEC v1.13) : GameTDB seul (base Wii avec les jeux GameCube), même règle « boîte Nintendo ».
      Disques du commerce (identifiant en G) ; écartés : démos (« Interactive Multi-Game Demo », « Gekkan Nintendo
      Tentou Demo »), disques bonus, Game Boy Player Start-Up Disc ; **gardés** comme jeux à part : The Legend of
      Zelda: Collector's Edition et Pac-Man Vs. (choix du propriétaire), et Pokémon Channel (que GameTDB classe à tort
      « logiciel »). Codes produit `DOL-` + 4 caractères (ex. `DOL-GALE`).
- [ ] GameCube : jaquette = face avant découpée dans le scan de la boîte dépliée, comme la Wii ; sans ce scan (surtout
      au Japon), la **petite image** de GameTDB (160 × 224 px), floue en grand, remplaçable par une photo (US-12).
- [ ] **Nintendo 64 et Game Boy Advance** (SPEC v1.18) : GameTDB ne les couvre pas. Liste, éditeurs et dates par région
      viennent des listes **Wikipédia** (« List of Nintendo 64 games », « List of Game Boy Advance games ») : jeux édités
      par Nintendo dans au moins une région ; toutes les cartouches sont en boîte ; « Unreleased » = non sorti.
- [ ] N64 et GBA : jaquettes de **libretro-thumbnails** (scans de boîtes par région, 512 px), retrouvées par le titre et
      la région ; mention « Jaquette : libretro-thumbnails ». Chaque jaquette garde sa **forme réelle** (N64 en largeur
      aux États-Unis et en Europe, en hauteur au Japon ; GBA carrée ou en largeur), entière dans le cadre du catalogue.
      Boîte japonaise nommée en japonais (« Zelda no Densetsu ») : retrouvée par le **numéro de série** de la cartouche
      (v1.19), qui relie les versions JAP, US et PAL d'un même jeu ; sinon vignette neutre, photo à la main (US-12).
- [ ] N64 et GBA : **code produit** = préfixe de la console + numéro de série No-Intro de la région (`NUS-NZSE`,
      `AGB-AMKJ`), sans suffixe de pays (v1.19) ; série inconnue : « — », complété à la main (US-11), et un code saisi
      à la main n'est jamais remplacé. Titre japonais = titre anglais faute de source. Notes Metacritic manquantes :
      saisie à la main seulement (choix du propriétaire).
- [ ] **Game Boy Color** (v1.22) : même recette que la N64 et la GBA (liste Wikipédia « List of Game Boy Color games »,
      boîtes libretro-thumbnails, séries No-Intro). Les 45 jeux édités par Nintendo, **cartouches noires « Dual Mode »
      comprises** (jouables aussi sur Game Boy ; le Game Boy d'origine viendra à part). Code produit : **`DMG-`** pour
      une cartouche Dual Mode, **`CGB-`** pour une cartouche Game Boy Color seulement, suivi de la série No-Intro quand
      elle est connue (peu de jeux) ; sinon « — », saisi à la main (US-11). Boîtes US et Europe carrées, japonaises en
      hauteur (forme réelle).
- [ ] **Game Boy** (v1.23) : même recette (liste Wikipédia « List of Game Boy games », boîtes libretro-thumbnails, séries
      No-Intro). Les 91 jeux édités par Nintendo dans au moins une région, **dont 25 en Europe seulement** (jeux d'autres
      éditeurs que Nintendo distribuait en Europe : Mega Man II, Final Fantasy Adventure…). Code produit **`DMG-`** +
      série quand No-Intro la connaît (rare : les cartouches d'avant 1996 ne la portent pas) ; sinon « — », saisi à la
      main depuis la liste « sans code produit » (US-18). Boîtes carrées, japonaises presque carrées (forme réelle).
- [ ] **Virtual Boy** (v1.24) : même recette (liste « List of Virtual Boy games »). 11 jeux édités par Nintendo, sortis
      au **Japon et aux États-Unis seulement** (pas de version PAL). Une boîte libretro nommée « (Japan, USA) » est la
      boîte américaine : elle ne sert **qu'aux États-Unis**, la version japonaise garde la vignette neutre en attendant une
      photo (choix du propriétaire, règle valable pour toutes les consoles à cartouches). Code **`VUE-`** + série No-Intro
      de la région : la série japonaise est connue pour presque tous les jeux, l'américaine pour 5 ; sinon « — », à la
      main (US-11).
- [ ] **Super Nintendo** (v1.25) : même recette (liste « List of Super Nintendo Entertainment System games »). Les 98
      jeux édités par Nintendo dans au moins une région, dont 19 en Europe seulement. « Cancelled » = non sorti. Boîte
      japonaise (Super Famicom) cherchée aussi sous les **titres japonais** que Wikipédia cite dans la cellule du titre
      (« Super Mario World • Super Mario Bros. 4 ») ; règle valable pour toutes les consoles à cartouches. Codes produit
      (SHVC- au Japon, SNS- aux États-Unis, SNSP- en Europe) **à la main** : No-Intro ne les donne pas pour ces
      cartouches. Boîtes en largeur aux États-Unis et en Europe, en hauteur au Japon (forme réelle).
- [ ] **NES** (v1.27) : même recette (liste « List of Nintendo Entertainment System games »). Les 104 jeux édités par
      Nintendo dans au moins une région, dont 24 en Europe seulement. Une boîte libretro « (World) » montre la boîte
      américaine ou européenne : elle ne sert **jamais au Japon** (choix du propriétaire, règle valable pour toutes les
      consoles à cartouches), comme « (Japan, USA) » (v1.24). Codes produit (HVC- au Japon, NES- ailleurs) **à la
      main**. Boîtes en hauteur (forme réelle).

#### US-11 — Corriger une fiche (M)
- [ ] Je modifie les champs du jeu et de chacune de ses 3 sorties (titre, date, code produit, éditeur, sorti oui/non).
- [ ] J'ajoute un jeu manquant à la main, ou je supprime un jeu (avec confirmation).
- [ ] Les champs obligatoires sont vérifiés (titre non vide, date valide).
- [ ] Je saisis ou corrige la **note Metacritic** (0 à 100) et l'adresse de sa page ; une note saisie à la main est
      verrouillée contre la mise à jour automatique (SPEC v1.17).
- [ ] Je corrige les **séries** d'un jeu (ajout, retrait) ; des séries corrigées à la main sont verrouillées : ni
      l'import ni le remplissage automatique ne les changent (v1.37).
- [ ] Une page d'administration met à jour les **notes Metacritic** d'une console depuis Wikipédia (aperçu puis
      enregistrement, comme l'import) : notes trouvées, jeux sans article ou sans note, notes **ambiguës** (article couvrant
      plusieurs consoles sans note propre à celle du jeu) laissées vides et signalées, à saisir à la main.

#### US-12 — Ajouter une jaquette à une sortie (S)
- [ ] Je remplace la jaquette d'une région par une **photo** ou l'**adresse d'une image** ; elle est copiée chez nous.
- [ ] Les jaquettes sont affichées en **haute définition** (nettes sur l'écran Retina de l'iPhone), chargées au fil du défilement.
- [ ] Une page d'administration « Jaquettes » montre toutes les jaquettes côte à côte, avec leur source et un
      bouton **Remplacer** sur chacune, pour repérer d'un coup d'œil celles qui ne sont pas des scans de boîte.
- [ ] La source de la jaquette est mentionnée (ex. « Jaquette : GameTDB »).
- [ ] Sans jaquette, une vignette neutre affiche le titre et la console.

#### US-28 — Ajouter les guides d'une console (M, SPEC v1.47)
*En tant que propriétaire, je fais entrer les guides d'une console sans en ajouter de faux.*
- [ ] Pour une console, Claude cherche les guides de chaque jeu (titre japonais du jeu, et aussi son titre en lettres
      latines : « PIKMIN4 パーフェクトガイド ») et les couvertures, puis montre une **planche numérotée** : couverture,
      titre du guide, éditeur, année et jeu rattaché.
- [ ] Sont écartés d'office : artbooks et livres de croquis (« アート », « Art of », « 設定資料集 », « ビジュアル資料集 »), carnets
      de motifs (« デザインブック »), imagiers (« どうぶつずかん »), magazines
      (« Walker », numéros de revues), suppléments de magazines, livres d'un autre jeu au titre proche (« ゼノブレイドクロス »
      n'est pas « ゼノブレイド »).
- [ ] Seuls les guides **avec un ISBN** entrent (adresse de la page, liens d'achat, couverture).
- [ ] Le propriétaire écarte des numéros de la planche ; seuls les guides gardés sont écrits. Relancer ne crée pas de
      doublon (un ISBN = un guide) et ne remet pas un guide écarté.
- [ ] Un guide supprimé ou corrigé à la main le reste (comme les verrous des jeux, US-11).
- Hors périmètre (pour l'instant) : page d'administration des guides ; l'ajout passe par Claude et la planche.

#### US-31 — Ajouter les amiibo (M, SPEC v1.49)
*En tant que propriétaire, je fais entrer tous les amiibo et leurs jeux compatibles sans en ajouter de faux.*
- [x] Claude lit AmiiboAPI (932 amiibo jusqu'au 4/12/2025) et la liste Nintendo US (amiibo de 2026, photos des boîtes),
      rattache les jeux compatibles au catalogue par le titre et la console, puis montre une **planche numérotée par
      série amiibo** : image, nom, type, dates JAP / US / PAL, jeux rattachés (« ≈ » quand le titre n'est pas
      identique).
- [x] Le propriétaire écarte des numéros de la planche ; seuls les amiibo gardés sont écrits avec leurs images. Relancer
      ne crée pas de doublon (un identifiant amiibo = un amiibo) et ne remet pas un amiibo écarté.
- [x] Les amiibo de 2026 absents d'AmiiboAPI sont ajoutés depuis Nintendo US ; leurs dates JAP et PAL sont complétées
      quand une source officielle les donne, sinon laissées vides (« Date inconnue »).
- [x] Un amiibo corrigé à la main le reste (comme les verrous des jeux, US-11).
- Hors périmètre (pour l'instant) : page d'administration des amiibo ; l'ajout passe par Claude et la planche.

#### US-33 — Importer les annonces de Nintendo (S, SPEC v1.50)
*En tant que propriétaire, j'ajoute au catalogue les jeux que Nintendo a annoncés, sans attendre leur sortie.*
- [ ] Dans l'administration, « Import » propose **« Annonces »** : la liste des jeux **édités par Nintendo** (et The
      Pokémon Company) **pas encore sortis**, lue dans les bases officielles de **Nintendo Japon**, **Europe** et **US**
      (DESIGN §1 novodecies), avec titre et date annoncée par région.
- [ ] Sont écartés d'office : contenus téléchargeables, consoles et accessoires, applications ; un jeu déjà au
      catalogue est reconnu (titre de la région ou code produit) et seulement **mis à jour** (date annoncée), sans
      doublon.
- [ ] Chaque jeu a une case **« en boîte »** cochée par défaut (comme pour la Switch 2, US-10) ; un jeu décoché est
      **mémorisé** et n'est plus reproposé.
- [ ] Une date annoncée garde sa précision (jour, mois, saison, année, « à déterminer ») ; une date corrigée à la main
      est verrouillée (US-11) et jamais écrasée.
- [ ] Jaquette : la **jaquette officielle** de Nintendo quand elle existe (source « nintendo »), sinon vignette
      neutre ; un jeu annulé se retire à la main (US-11).
- [ ] Le résumé indique : ajoutés, mis à jour, écartés (avec la raison).

#### US-18 — Voir mes statistiques (M, SPEC v1.20)
*En tant que propriétaire connecté, je vois où en est ma collection et ce qui manque au catalogue, hors du catalogue
public (demande du propriétaire : rien dans le panneau Filtres).*
- [ ] Une page **Statistiques** dans l'administration, ouverte depuis un bouton en tête de son accueil ; maquette :
      `docs/maquettes/statistiques.png`. Privée comme toute l'administration.
- [ ] Une bascule **Tous / First party** en tête de page (v1.32, « Tous » par défaut, gardée dans l'adresse) : « First
      party » ne compte, dans Ma collection, Par région et Notes Metacritic, que les jeux développés par les studios
      internes de Nintendo (même règle que le filtre « Nintendo (first party) », US-06). L'État du catalogue compte
      toujours tous les jeux.
- [ ] **Ma collection** : jeux possédés / jeux du catalogue et pourcentage, au total puis par console (ordre
      chronologique), avec une barre de progression verte. Un jeu compte comme possédé dès **une** version possédée.
- [ ] **Par région** : nombre de versions possédées en JAP, US et PAL (un jeu possédé en JAP et PAL compte une fois
      dans « Ma collection », deux fois ici).
- [ ] **Notes Metacritic** : note moyenne des jeux possédés qui ont une note (aux couleurs Metacritic, US-17) ; les 3
      jeux possédés les mieux notés ; les 3 jeux les mieux notés qui ne sont pas possédés. Sans note : bloc
      « Aucune note ».
- [ ] **État du catalogue** : nombre de jeux ; pour les versions **sorties** : jaquettes manquantes (vignette neutre ou
      à remplacer), codes produit manquants ; jeux sans note Metacritic. Chaque ligne ouvre la **liste des jeux
      concernés** : page Jaquettes filtrée « à remplacer », liste Jeux filtrée « sans code produit » (nouveau filtre),
      page Notes Metacritic.
- [ ] Les chiffres sont toujours à jour (calculés à l'ouverture de la page, jamais stockés).

## 5. Exigences non fonctionnelles

| Sujet | Exigence |
|---|---|
| Mobile | Tout est utilisable à une main sur 375 px ; zones tactiles ≥ 44 px |
| Ordinateur | Pages publiques centrées, jamais plus larges que 1280 px ; catalogue en 2 colonnes (téléphone) jusqu'à 6 (grand écran) ; fiche en 2 colonnes dès 1024 px ; aucun défilement horizontal ; effet au survol des jeux |
| Rapidité | Catalogue affiché en moins de 2 s en 4G ; pages publiques préparées à l'avance |
| Sécurité | Écriture réservée au propriétaire, vérifiée côté serveur ; aucun secret dans le dépôt |
| Données | Chaque jeu cite sa source ; licences respectées (attribution si exigée) |
| Référencement | Chaque fiche a un titre, une description, une **adresse canonique**, un **aperçu de partage** avec sa jaquette et des **données structurées** (schema.org `VideoGame`) ; **plan du site** (`sitemap.xml`) ; l'administration est exclue des moteurs (`robots.txt`) |
| Accessibilité | Contrastes suffisants, images avec texte alternatif, navigation possible au clavier |
| Tests | Import testé sur des **fixtures**, jamais sur la source en direct |

## 6. Consoles couvertes

**v1 : Wii U.** Puis **Wii** (étape 8), **DS + 3DS** (étape 9), **Switch + Switch 2** (étape 10), **GameCube** (étape 11),
**Nintendo 64 + Game Boy Advance** (étape 14), puis les autres :
**Salon** : Color TV-Game, NES / Famicom (+ Famicom Disk System), Super Nintendo / Super Famicom (+ Satellaview),
Nintendo 64 (+ 64DD), GameCube, Wii, Wii U, Switch, Switch 2.
**Portables** : Game & Watch, Game Boy, Game Boy Color, Virtual Boy, Game Boy Advance (+ e-Reader), Pokémon Mini,
DS, 3DS.

## 7. Hors périmètre (v1)

- Suivi de collection au-delà de US-16 et US-19 à US-24 : inscription ouverte, état des exemplaires (complet, sans notice…), liste de
  souhaits, page publique de collection — étapes ultérieures.
- Rééditions (Player's Choice, Nintendo Selects…) et variantes de pays au sein de PAL.
- Jeux dématérialisés uniquement (eShop, WiiWare, DSiWare…).
- Inscription ouverte (comptes sur invitation seulement : US-19), commentaires, bandes-annonces ; note par région ou autres sites de critiques (OpenCritic…).
- Régions hors JAP / US / PAL (Corée, Chine…).

## 8. Décisions

| # | Question | Décision |
|---|---|---|
| 1 | Titre japonais | Sur la fiche : écriture **japonaise** avec la version **romanisée** en dessous ; dans le catalogue (grille, liste, frise, bande « À venir ») et le tri A → Z : version **romanisée** à la place du japonais, avec repli sur le japonais si absent (v1.56) |
| 2 | Région par défaut | **PAL** |
| 3 | Code produit | **Importé de GameTDB** (v1.4) ; sinon « — », complété à la main |
| 4 | Images | Jaquettes par région **copiées chez nous** : scans de boîtes GameTDB (v1.4) ; IGDB retiré (v1.6) |
| 5 | Périmètre v1 | **Wii U seule** ; l'architecture reste multi-consoles |
| 7 | DS et 3DS (v1.10) | Ensemble à l'étape 9, GameTDB seul ; Switch à l'étape 10 (régions, import automatique) |
| 8 | Switch, Switch 2, nouveautés (v1.11) | Switch : GameTDB, cartouche mondiale = mêmes date et code dans les 3 régions, jaquette par région ; Switch 2 : Wikipédia + photos à la main (IGDB écarté : illustrations, pas des boîtes ; gamecartdb écarté en v1.11, retenu en v1.26 pour les boîtes US et PAL, source citée) ; case « en boîte » mémorisée ; jeux à venir cachés ; nouveautés par **bouton manuel** (pas d'import automatique) |
| 6 | Consoles suivantes (v1.9) | **Wii** ; un seul catalogue filtré par console ; règle « boîte Nintendo » inchangée (les 14 jeux Wii édités par Nintendo dans une seule région restent, toutes régions listées) |

## 9. Prochaine étape

Valider avec les maquettes v0.2 (2 écrans : catalogue, fiche) → issues de l'étape 1.
