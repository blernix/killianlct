# Décisions — refonte.killian-lecrut.com

Trois arbitrages tranchés après l'audit de cohérence, plus le nettoyage qui allait avec.
Tout est sur `dev`, rien sur `main`, rien dans `/var/www/moi`.

---

## 1. Le `h1` de l'accueil passe à l'échelle commune

**Décision : un seul titre principal, `--titre-1 = clamp(1.9rem, 4.4vw, 3rem)` (48 px à 1440,
30,4 px à 390). Il sert le héros de l'accueil comme les en-têtes de pages intérieures.**

Ce qui a été fait pour que la composition tienne, plutôt qu'une exception de taille :

- `.hero h1` passe de `clamp(1.48rem, 2.9vw, 2.18rem)` (34,88 px) à `var(--titre-1)`, et l'interligne
  de 1,16 à **1,08**, comme les pages intérieures.
- La colonne de texte du héros est élargie de **22ch à 30ch** : à 48 px, l'ancienne largeur aurait
  cassé le titre en quatre lignes. Aucun `clamp` propre au héros n'a été ajouté.
- Il n'y a pas de carte à réduire : le héros est une pile centrée (label → nom → titre → chapô →
  boutons). Le levier de composition était donc la largeur du titre.

**Résultat mesuré** : 1440 → **48 px, 2 lignes** (avant 34,88 px, 2 lignes), bouton principal à
**529 px** du haut de page sur une fenêtre de 900 px : il reste au-dessus de la ligne de flottaison.
390 → **30,4 px, 3 lignes**, boutons pleine largeur, aucun débordement.

---

## 2. Un seul rythme vertical

**Décision : `--rythme-section: 56px`, appliqué à `.sect` partout, à toutes les largeurs.
Deux sections voisines laissent donc 112 px.**

- `.sect` : `clamp(72px, 9vw, 124px)` → `var(--rythme-section)`.
- Les deux modificateurs de rythme sont **supprimés** (`sect--serre` à 26–46 px, `sect--fiche` à
  18/44 px) ainsi que leur version mobile (13 px et 6/14 px). Leur raison d'être — resserrer deux
  sections voisines — n'existe plus avec une valeur unique.
- Les surcharges mobiles de `.sect` (26 px puis 20 px, empilées au fil des passes précédentes) sont
  supprimées : elles contredisaient la valeur unique.
- Le resserrage **interne** voulu sur les pages d'offre est conservé : ce sont les marges des blocs
  (`.cas`, `.etapes .step`, `ul.puces`, `.nuance`, `.exemple-large .real-corps`), pas l'espace entre
  sections.
- Aucune marge interne n'a été gonflée pour compenser sur l'accueil : les sections respirent
  désormais par leur contenu, et le rythme reste la valeur unique.

**Palier mobile (29/11)** : `--rythme-section` vaut **56 px au-dessus de 700 px et 40 px en dessous**
(80 px entre deux sections sur téléphone). Le rythme reste unique *par palier* — un seul point de
changement, dans le `:root` de la requête média.

Conséquence mesurée à 390 px, trois pages d'offre : **4 762 / 4 785 / 4 916 px**, soit
**5,64 / 5,67 / 5,82 écrans**. Pour situer : 5,83 / 5,86 / 6,01 avec 56 px, et 5,32 / 5,34 / 5,50
avec l'ancien rythme mobile de 20 px — que la consigne de rythme unique avait supprimé.

**La cible de 5,5 écrans n'est pas atteinte.** L'arithmétique, mesurée : les pages d'offre comptent
5 intervalles entre sections, donc 56 → 40 px ne rend que 160 px. Pour repasser sous 4 642 px il
faudrait **28 px** sur la vitrine et la boutique, et **13 px** sur la réservation (la plus longue).
13 px de respiration entre deux sections n'est pas un rythme : c'est un empilement. Trois issues :
descendre à 28 px et retirer ~150 px de contenu sur la réservation, accepter 5,64–5,82, ou resserrer
les marges internes de la page réservation. Je n'ai fait aucun des trois sans ton accord.

Hauteurs avant → après :

| Page | 1440 avant | 1440 après | 390 avant | 390 à 56 px | **390 à 40 px** |
|---|---|---|---|---|---|
| Accueil | 8 565 | **7 521** | 7 993 | 8 671 | **8 383** |
| site-vitrine | 3 997 | **4 127** | 4 486 | 4 922 | **4 762** |
| boutique-en-ligne | 3 748 | **3 878** | 4 509 | 4 945 | **4 785** |
| site-de-reservation | 3 929 | **4 059** | 4 640 | 5 076 | **4 916** |
| réalisations | 4 394 | **4 298** | 5 713 | 5 957 | **5 861** |
| à-propos | 2 774 | **2 542** | 2 882 | 3 198 | **3 070** |
| contact | 1 758 | **1 778** | 2 396 | 2 482 | **2 450** |

---

## 3. Les deux familles sombres, nommées et documentées

En tête de `globals.css`, chacune avec son intention :

```
--nuit-*   le pied de page (dégradé presque noir, vertical) ;
--brun-*   la matière brune des bandeaux (.tib, carte d'offre sombre) et des
           deux surfaces levées qui doivent s'y accorder (bouton plein,
           médaillon du logotype).
```

- `--nuit-haut #33230f`, `--nuit-bas #241809`, `--nuit #1d1307` : utilisés **uniquement** par
  `.foot`. Vérifié : aucune de ces trois valeurs n'apparaît hors du pied de page.
- `--brun-haut #7e5446`, `--brun-fonce #7c5145` : utilisés par `.tib`, `.panel-dark`, `.btn-solid`
  et `.brand .seal`. Aucune n'apparaît dans `.foot`.
- **Troisième famille, `--sur-sombre*`** : le texte posé sur l'une ou l'autre surface. Les trois
  tons crème étaient dupliqués sous des noms « nuit » alors qu'ils servaient aussi sur les bandeaux
  bruns (`.tib .label`, `.tib p`, `.panel-dark ul`…). Renommés `--sur-sombre`, `--sur-sombre-doux`,
  `--sur-sombre-faible`, `--sur-sombre-lien`, `--sur-sombre-appui` : **une seule définition pour les
  deux surfaces**, valeurs inchangées, donc contrastes inchangés. C'est ce qui permet à aucune
  valeur « nuit » de servir dans un bandeau.

---

## 3 bis. La marque (favicon et avatar de l'assistant)

Fichiers fournis dans `/opt/data/projets/refonte-killian/logos5/`, copiés tels quels dans `public/`
(tracés purs, aucune police, palette du site) : `favicon.svg`, `favicon-sombre.svg`, `avatar.svg`,
`favicon-32.png`, `favicon-180.png`, `favicon-192.png`, `favicon-512.png`. Aucun nom n'entrait en
collision avec l'existant.

- Onglets clairs : `favicon.svg` (anneau moka, « kl » moka). Onglets sombres : `favicon-sombre.svg`,
  déclaré **deux fois** — par les `metadata` et par un `<link media="(prefers-color-scheme: dark)">`
  explicite dans le `<head>`, pour ne pas dépendre du rendu des métadonnées.
- Android : `favicon-192.png` et `favicon-512.png` ; iOS : `favicon-180.png` en `apple-touch-icon`.
- `theme-color` ajouté (il n'y en avait pas) : crème `#e1d4c2` en thème clair, nuit `#1d1307` en
  thème sombre. Pas de `manifest` : il n'en existait aucun, rien à mettre à jour.
- Avatar de l'assistant : `avatar.svg` (disque moka, « kl » crème) remplace les initiales, à la même
  taille et à la même place — 40 px dans l'en-tête de la fenêtre, 28 px dans les bulles, 32 px dans
  l'invitation — avec le même point vert. Le composant ne dépend plus d'une photo absente : plus de
  `useState`, plus de repli sur des initiales, plus de classe CSS morte (`.asst-avatar-initiales`).
- **Sceau de l'en-tête du site : non touché**, il reste celui en place.
- Les six anciennes icônes (`favicon.ico`, `favicon-16x16`, `favicon-32x32`, `android-chrome-*`,
  `apple-touch-icon`) ne sont plus référencées : supprimées du dépôt **et** de la cible de
  déploiement (le déploiement extrait une archive, il ne supprime rien — elles répondaient encore
  en 200 et servaient l'ancienne marque).

## 4. Nettoyage

- **CSS mort supprimé** : `.filet`, `.porte-trait`, `.filter-crayon` (23 lignes ; le filtre SVG
  utilisé s'appelle `filtre-crayon` en JSX, ces trois sélecteurs ne correspondaient à rien).
- **Duplication retirée** : les quatre règles `:focus-visible` de la fenêtre d'assistant (mêmes deux
  déclarations, quatre fois) deviennent **une seule règle** groupée.
- **Le prop `serre` disparaît** de `Section.jsx` et des 13 appels qui le passaient : il ne pilotait
  que `.sect--serre`, supprimé. `sect--fiche` disparaît de `PageService.jsx`. Aucune classe de
  rythme ne subsiste dans le JSX.
- **Aucun `!important` ajouté**, aucune valeur magique nouvelle : `--titre-1` et `--rythme-section`
  sont deux tokens de plus, les seuls nombres introduits.
- **Exceptions commentées dans le CSS**, avec la raison et pas la valeur :
  - `.panel h3` à 24 px — « la seule carte qui doit se lire de loin » ;
  - rayon 26 px des vignettes du rail — « une carte de 330 px appelle un rayon plus serré ».
- **Contrôle par comparaison des styles calculés** (pas à l'œil) : relevé de 24 propriétés sur
  **tous** les éléments des 7 pages, aux largeurs 1440 et 390, avant et après
  (`shots-verif/styles-avant.json` / `styles-apres.json`, relevés locaux non versionnés : 1,1 Mo chacun). Le diff ne contient que :
  - `section.sect` `padding-top/padding-bottom` 124 → 56 px (1440) et 20 → 56 px (390) ;
  - `h1` du héros et ses `span.serif` : `font-size` 34,88 → 48 px, `line-height`, `max-width`
    529 → 994 px ;
  - les classes de rythme retirées (`sect sect--serre` → `sect`).
  **Aucune autre propriété n'a bougé sur aucun élément** : la suppression des règles mortes et des
  doublons n'a rien changé au rendu.

### Un défaut trouvé en mesurant le contraste, corrigé

`.tib .btn-ghost` (texte crème sur fond transparent) s'appliquait aussi à la variante **claire** du
bandeau de contact : sur `/realisations` et `/a-propos`, le bouton « Appeler le +590 691 24 48 57 »
affichait du crème sur crème — **1,00:1**, bouton invisible. La règle est restreinte à
`.tib:not(.tib--clair)` ; le bouton repasse en encre (11,37:1) sur la bande claire, et garde son
style clair sur les bandeaux sombres. Bug antérieur à cette passe, trouvé par la mesure.

---

## 5. Vérifications

| Contrôle | Résultat |
|---|---|
| 7 pages en 200 | oui |
| `scrollWidth = innerWidth` à 390 px | oui sur les 7 pages (390 = 390) |
| `scrollWidth` à 1440 | 1425 pour 1440 (barre de défilement) |
| Bouton principal du héros à 1440×900 | bas à **529 px** — visible |
| `eslint` | 0 |
| Build | vert, 136 fichiers, 2 210 ko, aucun secret dans `out/` |
| JSON-LD | **35 blocs, 1 seul `Person`**, tous parsables |
| Contrastes | relevé complet des paires texte/fond (alpha composité) sur les 7 pages aux 2 largeurs |

Contrastes — **les deux paires sous le seuil sont corrigées (29/11)** :

| Élément | Avant | Après | Seuil |
|---|---|---|---|
| Étiquette de palier et « Dès » de la carte sombre (`.panel-dark .tier`, `.price small`) | `#dccbb6` sur `#7e5446` → **4,09** | `#dccbb6` sur `#744c3e` → **4,66** | 4,5 |
| Exemple de la carte sombre (`.panel-dark .ex`) | `#dfccb7` sur `#7e5446` → **4,15** | `#dccbb6` sur `#744c3e` → **4,66** | 4,5 |

Deux corrections, un seul levier de fond : `--brun-haut` passe de `#7e5446` à **`#744c3e`** (le haut
du dégradé brun, la partie la plus claire donc la plus défavorable au texte crème). Ce token n'est
que du **fond** — deux usages, `.tib` et `.panel-dark` — donc l'assombrir ne dégrade aucun texte
ailleurs : `.tib .label`, qui partageait la même teinte et le même défaut, passe aussi de 4,09 à
**4,66**. Le second correctif supprime le dernier ton crème saisi à la main : `#dfccb7` devient
`var(--sur-sombre-faible)`, une seule définition pour les deux textes.

Contrôle après coup : aucun texte clair n'utilise `--brun-haut` comme couleur (il n'apparaît que
dans deux `background`), et les 12 paires texte/fond relevées sur les 7 pages aux deux largeurs ne
redescendent pas sous leur seuil.

---

## 6. Ce qui reste ouvert

1. **Cible mobile des pages d'offre** : 5,64 / 5,67 / 5,82 écrans à 390 px, la cible de 5,5 n'est pas
   atteinte et ne peut pas l'être par le rythme seul (§2). Trois issues possibles, aucune appliquée.
2. `.hero .lead` reste à 54ch (le titre est à 30ch) : deux largeurs de texte dans le héros. Ça se
   voit peu, la mesure de lecture restant dans la fourchette, mais ce n'est pas une valeur unique.
3. `.tib--clair` et `.tib` restent deux variantes du même bloc (clair / sombre) : c'est voulu, mais
   c'est la seule famille de composant à deux habillages.

Les deux paires de contraste du §5 sont réglées : plus aucune paire texte/fond sous son seuil sur
les 7 pages, aux deux largeurs.
