# Audit de cohérence — refonte.killian-lecrut.com

Date : 29/11/2026 · Périmètre : les 7 pages publiées (`/`, 3 × `/services/*`, `/realisations`, `/a-propos`, `/contact`).
Méthode : relevé des styles **calculés** au navigateur page par page, groupés par valeur — pas de jugement à l'œil.
Skills appliqués : `refonte-ui-site-client`, `contraste-couleurs-ui`, `frontend-layout-pieges`.

Direction visuelle : inchangée (crème/moka, Fraunces italique, habillage dessiné, relief doux). Aucune
page n'a été redessinée : uniquement des valeurs ramenées sur celles du système.

---

## 1. Ce qui était incohérent, et ce qui a été aligné

### 1.1 Teintes hors palette — 58 occurrences saisies à la main → 27 tokens

Le relevé des couleurs de texte rendues donnait **11 couleurs distinctes** sur l'accueil, dont six
absentes des tokens. Le CSS contenait **58 valeurs hexadécimales** hors `:root`.

| Avant | Après | Occurrences |
|---|---|---|
| `#5f452f`, `#7a6350` (deux bruns « secondaires ») | `--brown-mid` | 7 |
| `#43301f` | `--ink-doux` | 3 |
| `#3a2a1b` | `--encre-foncee` | 3 |
| `#fbf4e9`, `#fbf5ea`, `#fcf7ee`, `#fdf8ef` (quatre « haut de carte ») | `--carte-haut` | 18 |
| `#efe4d2`, `#efe3d2`, `#efe5d6` | `--carte-bas` | 7 |
| `#f1e7d7`, `#f0e6d6`, `#f4e9d8` | `--carte-mid` | 5 |
| `#e3d5c3`, `#e8dccb`, `#dfd1bf`, `#e5d7c5`, `#f2e9da` | `--relief`, `--relief-clair`, `--relief-bas` | 7 |
| `#33230f`, `#241809`, `#1d1307`, `#e8dac8`, `#efe2d0` | `--nuit-haut`, `--nuit-bas`, `--nuit`, `--sur-nuit`, `--sur-nuit-clair` | 5 |
| `#eaddcb`, `#dccbb6`, `#a9927e` | `--nuit-texte`, `--nuit-texte-faible`, `--nuit-texte-doux` | 8 |
| `#7e5446`, `#7c5145`, `#6e473b` | `--brun-haut`, `--brun-fonce`, `--brown` | 5 |
| `#e7efe4`, `#b9cfb2`, `#2f4a28`, `#fbeeec`, `#eed3ce` | `--succes*`, `--erreur-fond`, `--erreur-bord` | 5 |
| `#8c2f22`, `#8c3b34`, `#a13c2e` (trois rouges différents) | `--erreur` (un seul) | 4 |

Résultat mesuré : **58 → 29 occurrences** (27 tokens ajoutés à `:root`), dont **11 `#fff`** (rehauts de relief, convention) ;
les 18 restantes sont des arrêts de dégradé uniques (médaillon, boutons). Les teintes de texte
secondaires viennent désormais toutes des tokens.

### 1.2 Échelle typographique

| Niveau | Avant | Après |
|---|---|---|
| h2 de section | 43,2 px (`.head`) **et** 38,4 px (`.tib`) **et** 30,4 px (`.fiche`) | **43,2 px partout**, via `--titre-2` (une valeur, un point de changement, valeur mobile comprise) |
| h3 | 16 / 16,96 / 17 / 17,92 / 18,24 px | **18,24 px partout** |
| titre de carte de réalisation | 20,8 px en `h2` (`.real-corps h2`) et 18,7 px par défaut en `h3` | **18,24 px** quel que soit le niveau (`h2` ou `h3`) |
| doublon | `.work-body h3` défini deux fois (1,14 rem puis 1,15 rem) | une seule définition |

Reste volontairement : `.panel h3` à 24 px (grande carte d'offre de l'accueil, famille distincte) ;
`h1` de l'accueil à 34,88 px contre 48 px ailleurs — voir § 3.

### 1.3 Mesure de lecture

Les paragraphes allaient de **62 caractères à 95** selon la page. Un token `--mesure: 52ch`
(≈ 72 caractères, identique quelle que soit la taille de police puisque `ch` suit la police) est
appliqué à `.lead`, `.situation p`, `.cas dd`, `.nuance`, `ul.changements p`, `.aide`, `.champ .aide`.
Relevé après : **71 à 79 caractères** sur les sept pages (l'écart restant vient de l'estimation, pas
de la mise en page — tous les blocs partagent la même largeur en `ch`).

### 1.4 Composants

- **Rayons** : `.panel` (cartes d'offre) était à **34 px** quand toutes les autres grandes cartes
  (`.carte-prix`, `.cas`, `.real`, `.encart`) sont à `--radius-lg` (32 px) → aligné sur 32 px.
- **Dégradés de carte** : cinq recettes différentes pour le même objet (2 arrêts, 3 arrêts, tons
  décalés de 1 à 8 unités) → un seul dégradé, `--carte-haut → --carte-mid → --carte-bas`.
- **Survols** : 24 éléments cliquables sur 44 n'avaient **aucune** règle de survol, dont le logotype,
  les liens du pied du menu mobile, « Voir les six projets », « En savoir plus sur moi », les liens
  du formulaire et les liens en ligne du pied de page. Ajoutés ; `.lien-fleche` fait maintenant réagir
  le texte, pas seulement la flèche. Relevé après : **0 élément cliquable sans survol** sur les sept
  pages, aux deux largeurs.
- **Étiquettes** : `dt` du cas réel, `figcaption` des avis, libellés de champs étaient en trois bruns
  différents (dont un à 3,06:1) → `--brown-deep` / `--brown-mid`.

### 1.5 Contrastes — deux défauts réels corrigés

Mesure des paires texte/fond réellement rendues (le fond est cherché en remontant les ancêtres) :

| Élément | Avant | Après |
|---|---|---|
| Aide de champ, mentions légales, libellés d'article (`#7a6350` sur crème) | **3,86:1** | `--brown-mid` → **6,05:1** |
| Signature d'un avis (`#8a7361` sur crème, 12 px) | **3,06:1** | `--brown-mid` → **6,05:1** |
| Croix de l'invitation de l'assistant (`--taupe` sur crème) | **2,14:1** | `--brown` → **5,48:1** |

Contrôles restants conformes : encre 11,37 · brun 5,48 · brun profond 7,06 · brun moyen 6,05 ·
encre douce 8,56 sur crème ; textes de nuit 11,72 · 7,65 · 9,31 sur `#1d1307`.
Aucune paire texte/fond sous son seuil sur `/contact` ; les seules paires « basses » restantes sont des
textes crème posés sur un **dégradé sombre** (le fond calculé est transparent, la mesure automatique
retombe sur le crème de page : faux positifs, vérifiés à l'œil sur capture).

### 1.6 Détails

- **Apostrophes** : aucune apostrophe droite dans le texte rendu (`'` → `’` partout, vérifié sur les
  sept pages).
- **Puces** : un seul style par famille — `.puces` (coche/puce moka) pour les listes de contenu,
  `ul.signes` (trait) pour les symptômes, `.steps` numéroté. Aucun mélange sur une même page.
- **Étiquettes** : même traitement partout (capitales, interlettrage 0,08–0,14 em, brun).
- **Mobile** : marges latérales identiques (`--pad`), encarts qui passent en pleine largeur, aucun
  débordement (`scrollWidth = innerWidth` à 390 px sur les sept pages).

## 2. Ce qui a été laissé volontairement

| Écart | Raison |
|---|---|
| `h1` de l'accueil à 34,88 px, 48 px ailleurs | Le héros de l'accueil est une composition à deux colonnes (texte 529 px + carte) validée. Passer à 48 px ferait passer le titre de 2 à 4 lignes et casserait l'équilibre du bloc. **À trancher par Killian** (voir § 3). |
| `.panel h3` à 24 px (cartes d'offre) vs 18,24 px ailleurs | Grande carte tarifaire de l'accueil, famille distincte des cartes de contenu. Unifier reviendrait à rapetisser la seule carte qui doit se lire de loin. |
| Cartes du rail à 26 px de rayon vs 32 px pour les grandes cartes | Deux familles de cartes assumées : la vignette de rail et la carte de contenu. |
| Rythme vertical : `.sect` 124 px sur `/`, `/realisations`, `/a-propos` ; 13–46 px sur les pages d'offre | Les pages d'offre ont été resserrées à ta demande explicite (« plus aucun vide de plus de 120 px entre deux sections »). **Les deux règles se contredisent** — voir § 3. |
| `#fff` (11 occurrences) | Rehauts de relief sur dégradés (haut de bouton, médaillon). Convention, pas une teinte de palette. |
| 18 arrêts de dégradé uniques | Reliefs ponctuels (médaillon du logotype, boutons crème). Les tokeniser demanderait de choisir une valeur unique pour des objets différents : à faire si tu veux aller au bout, sans effet visible. |
| Vert de succès / rouge d'erreur | Seules teintes hors palette chaude, mais **sémantiques**. Centralisées en tokens (`--succes*`, `--erreur*`), pas remplacées par du moka : un message de succès doit rester vert. |

## 3. Ce qui demandait de changer la direction — **arbitré le 29/11** (voir `DECISIONS.md`)

1. **`h1` de l'accueil vs pages intérieures** (34,88 / 48 px). → **Arbitré : échelle unique**
   (`--titre-1`, 48 px), colonne du héros élargie de 22ch à 30ch. Le titre tient en 2 lignes et le
   bouton principal reste à 529 px du haut sur un écran de 900 px. Détail : `DECISIONS.md` §1.
2. **Rythme vertical du site.** → **Arbitré : `--rythme-section: 56px` partout, à toutes les
   largeurs** (112 px entre deux sections). Les modificateurs `sect--serre` et `sect--fiche` sont
   supprimés. Conséquence mesurée : les pages d'offre grandissent de 130 px à 1440 et de 436 px à
   390 ; `site-de-reservation` passe à 6,01 écrans sur mobile. Détail : `DECISIONS.md` §2.
3. **Ordre des teintes de nuit.** → **Arbitré : les deux familles restent, nommées et documentées**
   (`--nuit-*` pour le pied de page, `--brun-*` pour les bandeaux), avec une troisième famille
   `--sur-sombre*` pour le texte posé sur l'une comme sur l'autre. Aucune valeur de `--nuit-*`
   n'apparaît hors de `.foot`, aucune valeur de `--brun-*` dans `.foot`. Détail : `DECISIONS.md` §3.

## 4. Preuves

- Relevés de styles calculés : 7 pages × (h1/h2/h3, rayons, couleurs, mesure de lecture, survols,
  contrastes), aux largeurs 1440 et 390.
- Hauteurs après audit (390 px) : accueil 8 003 · vitrine **4 486** (5,32 écrans) · boutique **4 509**
  (5,34) · réservation **4 640** (5,50) · réalisations 5 733. Les trois pages d'offre restent sous la
  barre des 5,5 écrans malgré l'unification des titres (le resserrage mobile a compensé les +85 px).
- Hauteurs après audit (1440 px) : accueil 8 565 · vitrine 3 997 · boutique 3 748 · réservation 3 929 ·
  réalisations 4 394.
- Captures : `shots-verif/audit-1440-*.png` et `shots-verif/audit-390-*.png` (5 pages × 2 largeurs).
- `eslint` 0, build vert, aucun secret dans `out/`.
