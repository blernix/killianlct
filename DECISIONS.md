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

**Conséquence assumée, mesurée** : les pages d'offre grandissent de 130 px à 1440 et de 436 px à
390 px. `site-de-reservation` à 390 px passe de 5,50 à **6,01 écrans** — l'ancienne barre des
« ~5,5 écrans » n'est plus tenue sur mobile pour cette page. C'est l'effet direct du rythme unique
demandé : 112 px entre sections sur sept sections ne se paie pas autrement. Pour revenir sous
5,5 écrans il faudrait soit une valeur mobile plus faible (deux rythmes), soit retirer du contenu.
Je n'ai fait ni l'un ni l'autre sans ton accord.

Hauteurs avant → après :

| Page | 1440 avant | 1440 après | 390 avant | 390 après |
|---|---|---|---|---|
| Accueil | 8 565 | **7 521** | 7 993 | **8 671** |
| site-vitrine | 3 997 | **4 127** | 4 486 | **4 922** |
| boutique-en-ligne | 3 748 | **3 878** | 4 509 | **4 945** |
| site-de-reservation | 3 929 | **4 059** | 4 640 | **5 076** |
| réalisations | 4 394 | **4 298** | 5 713 | **5 957** |
| à-propos | 2 774 | **2 542** | 2 882 | **3 198** |
| contact | 1 758 | **1 778** | 2 396 | **2 482** |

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

Contrastes — paires **encore** sous le seuil, toutes antérieures à cette passe (aucune n'est un
élément touché ici) :

| Élément | Couleur / fond | Ratio | Seuil |
|---|---|---|---|
| Pastille numérotée d'une étape (`.etapes .step .n`), accueil | `#dccbb6` sur `#7e5446` | 4,09 | 4,5 |
| Exemple de la carte de prix (`.ex`) sur bandeau sombre | `#dfccb7` sur `#7e5446` | 4,15 | 4,5 |

Deux corrections d'un token suffiraient (`--sur-sombre` au lieu de `--sur-sombre-faible`). Je ne les
ai pas faites : elles changent des couleurs que cette passe n'avait pas à toucher.

---

## 6. Ce qui reste ouvert

1. **Mobile des pages d'offre** : 6,01 écrans sur `site-de-reservation` (voir §2). Deux rythmes, ou
   moins de contenu — à trancher.
2. **Les deux paires de contraste** ci-dessus (§5), si tu veux qu'elles passent l'AA.
3. `.hero .lead` reste à 54ch (le titre est à 30ch) : deux largeurs de texte dans le héros. Ça se
   voit peu, la mesure de lecture restant dans la fourchette, mais ce n'est pas une valeur unique.
