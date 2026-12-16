# DOUTES — ce qui reste à trancher

## Liste « hermes » de Killian sur 21st.dev (15 favoris, lue via MCP le 15/12)

- **Déjà couvert** : Sticky Portal Reveal (n°10) → notre `Portail.jsx`.
- **Retenus (proposés)** : Slat Shutter Hero (sajad, volets qui s'ouvrent au scroll) ; Fracture Hero (automateflows, tuiles 3D, CSS pur) ; Split Panel Image-Synced FAQ (FAQ + image floue→nettte en CSS) ; Ink Ridges (paysage encre, à passer en os/ambre) ; Border Beam (bordure lumineuse sur cartes/CTA) ; Glass Fold (fond WebGL discret).
- **Écartés** : Dynamic Animated Hero (dégradés colorés, jure avec la palette), Glow Horizon (effet SaaS IA), Studio Hero / Portfolio Hero henry / elias (papier/illustration), Perspective Tunnel Hero (3D lourd), Picture Rail Gallery (cosplay galerie).
- **Quota** : 2 récupérations/jour en gratuit (1 restante le 15/12 après le test du Portail).
- Liste enregistrée : `/opt/data/atelier/21st/hermes-liste.json`.

## Refonte v3 « Nuit » (14/12 soir, branche `dev`, aperçu https://refonte.killian-lecrut.com) — à valider

**17/12 (suite 2) — Textes des offres + rythme** : à la demande de Killian, tailles des panneaux d'offres augmentées (question 1,12→1,72 rem / 1,12 mobile ; accroche 1,02 rem ; inclus 0,92 ; lien 0,94 ; prix .74) et animations accélérées (lignes masquées 0,62 s au lieu de 0,9 et décalage 80 ms au lieu de 120 ; sous-texte 0,62 s délai 0,2 ; filet 0,8 s délai 0,32 ; héros : titre 0,78 s décalage 85 ms, sous-titre/boutons 0,62 s, filet 0,85 s, indice 0,55 ; `.reveal` 0,8 s au lieu de 1 s ; ouverture des panneaux 0,42 s au lieu de 0,55). Vérifié : 26,6 px / 16,3 px desktop, 15 px mobile, 0 débordement, captures `v44-offres*.png`.

**17/12 (suite) — Héros statique remplacé par un héros animé en CSS** (la fracture avait été supprimée : elle laguait sur téléphone) : `Hero.jsx` gagne un décor vivant sans JS ni mesure au défilement — anneau d'horizon (88vw, conic-gradient masqué en filet) dont la lumière tourne en 24 s, halo rosé qui respire (9 s), balayage diagonal lent sur la grille (17 s), filet dégradé qui se dessine sous le titre au chargement, indice « Défiler » avec trait animé. Hauteur `calc(100svh - var(--h-nav))` pour tenir dans le premier écran. Tout est en transform/opacité (composité), `will-change` sur l'anneau, le balayage et le halo ; `prefers-reduced-motion` coupe tout. FPS mesuré 60 en émulation mobile 390. Captures `v43-hero-*.png`.

**17/12 — Scènes de l'accueil refaites (fin des « mots qui poppent »)** : Killian n'aimait plus l'effet mot à mot. `MotsAnimes.jsx` supprimé ; `Scenes.jsx` le remplace : `Scene01` (derrière le héros Fracture, comme avant) et `ScenesSuite` (une seule section collante de 200svh pour 02 « On ne vous / trouve pas. » puis 03 « Un site / répond. », l'actif suit le défilement : `floor(p*2)`). Révélation **par lignes masquées** (`.sc-ligne` overflow hidden, `.sc-ligne-in` translateY 115% → 0, 0,9 s, décalage 120 ms par ligne ; sortie vers le haut en `apres`), sous-texte en fondu décalé, numéro 01/02/03 en fond qui change, sur la 03 : « répond. » en italique dégradé (`.sc-fin`) + filet `.sc-filet` qui se dessine. `prefers-reduced-motion` : les deux beats s'empilent statiquement, tout est visible. Vérifié : état actif/avant/apres au scroll, sticky top=0, 0 débordement desktop/mobile, captures `v40-scene-1..4.png`, `v40-scene-mobile.png`.

**16/12 (fin de nuit) — Copie au registre soutenu** : à la demande de Killian (« un langage un peu plus haut de gamme pour aller avec l'excellence du design »), réécriture du registre sur : héros (`Des sites à la hauteur.`), les 3 scènes (sous-textes), la bascule (`Le site ouvre la marche.`), la preuve (`Six sites, déjà en ligne.` + « Parcourir les six sites »), l'humain, Ti-Boutik, la section contact (+ phrase « Un appel de trente minutes, sans engagement ; ou un message, auquel je réponds moi-même. »), les 4 étapes (`etapes.js`), les 4 accroches d'offres, les chapeaux des 3 pages services, l'en-tête de PageService, la page Agent IA, et les en-têtes de À propos / Contact / Réalisations (`Des sites en ligne, pas des maquettes.`). Les textes longs des pages services (situation, changement, cas, prix) et les avis (intouchables) n'ont pas été touchés. Vérifié : build OK, 6 pages 200, 0 débordement 1440/390, captures `v37-*`.

**16/12 (nuit) — Visuels animés des offres + mobile plein écran** : les 4 panneaux ont un visuel 100 % code (`VisuelsOffre.jsx` + `nuit.css` §19) : Vitrine (recherche tapée → fenêtre navigateur → héros → cartes), Boutique (produits → tap → « Ajouté ✓ » → panier 0→1 → toast « Commande reçue »), Outil (kanban À traiter / Confirmé, carte qui glisse avec ✓), Agent IA (notes éparpillées → étincelle ✦ rose qui pulse → fiche rangée Qui/Quoi/Quand/Où + « Prête à rappeler » ; l'étincelle ✦ personnifie l'IA, pas de visage). Animations en boucle CSS, en pause quand l'offre n'est pas active, figées en `prefers-reduced-motion`. Mobile ≤900px : chaque offre occupe tout l'écran (visuel plein cadre, liste superposée en bas sur dégradé, `--u: min(1.44cqw,1.6cqh)`, fenêtre 96cqw). Vérifié : 4 widgets rendus, scroll 01→04, mobile 390 sans débordement, captures `v34-*`, `v36-*`. Killian a validé le style vitrine, rejeté l'idée « chat » pour l'agent IA.

**16/12 (soir) — Offres en panneaux à découper** : Killian a demandé de remplacer les grosses cartes des services par le composant 21st.dev « Split Panel Image-Synced FAQ/Features » (`aloksivastava1025/cue-split-panel-image-synced-faq-features`, copie consommée le 16/12, dernière du quota gratuit) ; source sauvée dans `/opt/data/atelier/21st/splitfaq.tsx`. Adaptation `src/components/site/OffresPanneaux.jsx` : la liste des 4 offres s'ouvre **au défilement** (section sticky `--n*100vh`, un écran de course par offre, `actif = floor(p*n)`), pas au clic (un clic amène à la portion de l'offre) ; chaque contenu porte le **lien vers sa page** (`offre.href` → `/services/agent-ia/`, etc.) ; visuel de droite = **placeholder typographique « Photo à venir »** en attendant les photos de Killian (champ `offre.img` déjà prévu dans le composant). CSS dans `nuit.css` section 17 (`.of-*`), ancien `OffresHorizontales.jsx` supprimé (CSS `.v3-horiz*` et `.v3-panneau*` laissées, inutilisées). Vérifié : 01→04 au scroll, liens corrects, mobile 390 sans débordement, captures `v31-offres-1..4.png`, `v31-offres-mobile.png`.

**16/12 — retour de Killian : Projets en noir, portrait, avis, prix, offre Agent IA** : (1) section preuve passée sur fond `#050505` (`.v3-preuve` + overrides v7) ; (2) portrait de Killian (`/avatars/killian-buste-420.webp`, carte arrondie `.v9-portrait`) dans la scène « Une personne, pas une agence » ; (3) bande de 3 avis (avis[1..3]) sous la citation principale ; (4) prix dans le sous-titre du héros (« Site vitrine dès 500 €, boutique dès 800 €, outil sur devis ») ; (5) 4e offre **Agent IA** dans `offres.js` (sur devis) → panneau horizontal (piste dynamique `--n` : 4 panneaux, hauteur 445vh, translate -(n-1)*100vw), entrée dans le menu Offres et le menu mobile, nouvelle page `/services/agent-ia/` (sans nommer Hermes : répond à vos clients, prend les demandes, trie, relance, vous gardez la main ; branché sur site/WhatsApp/e-mail/Google Agenda ; sur devis), sitemap mis à jour. Vérifié : 4 panneaux jusqu'à 04/04, page 200, 0 débordement, captures `v30-*.png`.


**15/12 — Cap « Machined » (template payant 21st.dev que Killian adore)** : tokens passés à `#050505` / `#ededed` / gris `#b9b9be`, `#8a8a8f`, filets `rgba(255,255,255,.14)`, surfaces `#0f0f10`, variable `--rose #d7a3a3` ; couche d'arcs elliptiques fines en fond (`.v3-orbites`, 4 ellipses dont 2 pointillées, dans `page.js`) ; dernier mot des 3 titres de scènes en italique dégradé (`mv-fin`) ; curseur anneau + point (`Curseur.jsx`, pointeurs fins seulement, mouvement réduit coupé). Le template lui-même n'est pas copié (source payant, seul le bundle minifié public est lisible) : ce sont ses codes visuels qui sont repris. Vérifié à l'image (héros, scène 02), 0 débordement.


**15/12 — Bandeau infini de logos d'outils** : demande de Killian (montrer d'un coup d'œil les outils qu'il peut brancher). Ajouté dans la bande « Le site est le départ » : `LogosMarquee.jsx` + `src/content/logos.js` (tracés Simple Icons monochromes os, CC0) — Hermes (sceau KJ), Next.js, Fiche Google, Google Agenda, Stripe, PayPal, WhatsApp, Brevo, Umami, Hostinger. Piste dupliquée qui défile en 38 s linéaire, pause au survol, masque sur les bords, liste statique en mouvement réduit. Vérifié : 20 items, transform évolue, 0 débordement 1440/390 ; captures `v25-logos*.png`.


**15/12 — Scènes de l'accueil : animations de mots renforcées** : les 3 gestes diffèrent — 01 « On vous cherche. » mots qui sortent d'un masque en montant + filet court qui se trace ; 02 « On ne vous trouve pas. » mots qui se stabilisent depuis un flou 14 px avec décalage latéral (pas de filet) ; 03 « Un site répond. » pop en rebond (overshoot) + filet pleine largeur qui se trace. Ajout d'une lueur radiale qui dérive dans chaque scène (`v3-derive`, 18 s) et d'un numéro en filigrane qui flotte (`translate`, pas `transform`, pour préserver le centrage). Vérifié à l'image et par états calculés ; mouvement réduit coupe tout.


**15/12 — Verre liquide (réfraction) — démo sur /themes** : Killian a montré « Liquid Glass Tab Bar » (floodesign, iOS 26) qui est très différent de notre verre dépoli : lentille réfractante, bord épais spéculaire, liseré bleu, pas de flou, fond recopié décalé à l'intérieur (astuce : repeindre le fond avec --x/--y dans la lentille), lentille qui glisse en ressort. Ajouté un bloc « Verre liquide — réfraction » sur `/themes` (`.lg-scene`, `.lg-bar`, `.lg-lentille`) pour comparaison. Décision attendue : appliquer cette recette à la nav / aux panneaux / à la fiche quand Killian aura son fond.


**15/12 — Accueil réécrit, orienté besoin (commit texte + `MotsAnimes` espaces)** : Killian a donné carte blanche. Nouvelle copie : sous-titre héros « Pour que vos clients vous trouvent, réservent ou commandent… » ; scène 01 + « Il décide en quelques secondes. » ; scène 02 + « Alors il passe au suivant. » ; scène 03 ouvre sur fiche Google, réseaux, réservations, relances, agent IA ; nouvelle bande `.v3-bascule` « Et après le site / Le site est le départ. » ; bandeau ajoute « Automatisation · Agent IA » ; humain + « Parfois aussi ce qui vient après… » ; contact h2 « Parlons de ce qui vous manque. ». Les 3 h2 des scènes gardent `MotsAnimes` (mots révélés un par un ; espaces réels corrigés pour lecture/SEO). Vérifié à l'image (héros, scène 03, bascule), 0 débordement.


**15/12 — Mots animés des 3 scènes (+ discussion « vendre le besoin, pas la solution »)** — commit `MotsAnimes` : chaque mot des h2 « On vous cherche. / On ne vous trouve pas. / Un site répond. » monte et passe du flou au net, décalé de 90 ms (`MotsAnimes.jsx`, `.mv-mots` dans nuit.css) ; la scène 01 attend derrière le héros, son animation se déclenche après 40 px de scroll (`apres={40}`) ; mouvement réduit = visible d'emblée. Vérifié : classes `mv-vu` posées au passage du scroll, rendu OK.
**À trancher (proposition faite, pas appliquée)** : Killian veut que l'accueil réponde à un besoin (plus de trafic, générer des leads, image en ligne) et évoque aussi automatisations / agents IA sans les mettre en avant comme solution. Proposé : retoucher le sous-titre du héros, la scène 03 (ouvrir sur « et au-delà du site : fiche Google, réseaux, réservations, relances, agent IA »), et éventuellement une ligne/renvoi vers les automatisations ; garder l'H1 et les offres.


**15/12 — Palette B (monochrome graphite) + verre (commits `a32e8d3`, puis marque/favicon)** : Killian a choisi B après la page /themes, avec du glassmorphisme « à certains endroits ». Fait : jetons `:root` de nuit.css — `--ambre` → os `#f2efe7`, `--ambre-clair` → blanc, surfaces graphite `#1a1c1b` / `#232624`, bordures os 20 %/50 %, `--signal*` en os, `--fxh` accent os ; `page.js` accent FractureHero `#f2efe7` ; marque et favicon SVG passés en os ; verre (`backdrop-filter blur + saturate`, fond translucide, bord clair, reflet haut) sur la nav (`.nav`), les panneaux d'offres (`.v3-panneau::before` + lueurs `.v3-horiz-sticky::before`) et la fiche projet (`.v7-modal`) ; repli : non prévu explicitement (le fond translucide suffit). Vérifié : plus aucun `#e2a856` dans `src/` ; hero, offres, fiche, footer, /realisations, page service relus à l'image ; wa-flottant en os (calculé rgb(242,239,231)). Killian doit fournir un fond pour faire ressortir le verre.


**15/12 — Fiche projet en plein écran immersif (commits `8445457`, `270a1ac`)** : Killian veut garder l'immersif → le dialogue occupe 100vw × 100svh (plus de panneau centré sur fond sombre) : dégradé radial ambre en bas à droite, capture pleine page qui occupe toute la colonne gauche (737×792), titre XXL (clamp 2,4 → 4,6 rem), colonne texte centrée verticalement, entrée en fondu + léger zoom, croix fixe en haut à droite ; scroll de `html` et `body` verrouillés pendant l'ouverture. Vérifié 1440 (modal 1440×900, 0 débordement) et 390 (1 colonne, capture 42svh puis texte). Captures `v16-*`.


**15/12 — Projets sur l'accueil : cartes compactes + fiche plein écran (commit `444951f`)** : Killian trouvait les vitrines plein écran beaucoup trop longues ; il aimait l'idée du composant Picture Rail (21st) où l'on clique sur un projet pour l'ouvrir. Remplacé `Vitrines.jsx` par `Projets.jsx` : 3 cartes (capture 16/10 + nom + métier·ville + « Voir le projet »), clic → dialogue plein écran (Échap, clic sur le fond, focus sur le panneau, scroll de page bloqué, focus rendu au bouton) avec à gauche la capture **pleine page défilable** du site, à droite `numero — métier · ville`, nom, `fait` (résumé), `quoi` (liste), bouton « Ouvrir le domaine ». Section : 6 480 px → 1 260 px ; page accueil 19 669 → 13 492 px (mobile 9 679). Vérifié 1440/390, capture `v15-*.png`.


**15/12 — Footer, vagues en houle (commit `15ff8ba`)** : Killian ne veut pas de défilement gauche→droite. Remplacé par un morphing des tracés (SMIL `<animate attributeName="d">`, 3 états A/B/C de même structure, 12 s et 8 s en boucle) + respiration verticale CSS (±10/14 px, 9 s et 7 s) ; plus de translateX ni de doublage. `prefers-reduced-motion` coupe le morphing (état client) et les animations CSS. Vérifié : `getComputedStyle(path).d` évolue (C 200 150.8 → 200 167.7), translateY bouge, 0 débordement.


**15/12 — Pied de page « Animated Wave Footer » (commit `8089fde`)** : Killian voulait ce composant de sa liste (n°2, arihantcodes_1f7b8c4d, MIT). Quota 21st à 0 jusqu'à 20h00 AST → regardé la démo en ligne (bundle public) : vagues SVG 1800×500 aux tracés exacts (`M0 250C200 150…` et `M0 250C200 200…`), animation `translate(-50%)` 15 s linéaire infinie, 2 calques `primary/5` et `primary/10`, fond `from-background to-primary/10`. Reproduit en CSS maison dans `Footer.jsx` + `nuit.css` (`.v6-foot*`) : vagues en double pour une boucle sans couture, teinte ambre 6 % / 12 %, dégradé vers ambre 10 %, 4 colonnes (Restons en contact avec bouton au lieu de la newsletter — pas de newsletter sur ce site ; Liens rapides ; Contact ; Suivre LinkedIn/Malt avec icônes SVG inline). 0 dépendance ajoutée. Vérifié : animation tourne (−616 → −796 px en 1,5 s), 1440 + 390 sans débordement. Cron `8eb637f5` (20h05) récupère quand même la source officielle pour comparaison.


**15/12 — Fracture : délai de démarrage corrigé (commits `fcac431`, `c8fba44`)** : la piste `.v6-hero` démarrait 69 px sous le haut de l'écran (hauteur de la nav en flux) → les 69 premiers pixels de scroll ne comptaient pas, d'où le délai (surtout visible sur mobile). Corrigé par `margin-top: calc(-1 * var(--h-nav))` sur `.v6-hero` : `p` répond dès le premier pixel (vérifié : à 40 px, grille ×1,0099 sur mobile, UI déjà en fondu). En plus : lissage du composant 0,14 → 0,32, courbe `eLin^1.15`, `lead` 0,10 → 0,06, `rippleDelay 0,13 → 0,07`, `tileDuration 1,15 → 0,85`. Vérifié mobile 390 (p=0,047 à 40 px, tuiles centrales −70 px à 120 px) et 1440.


**15/12 — Fracture : 2e passe sur retour de Killian (commit `97d934b`)** :
- La dispersion démarre au premier scroll (délai 0,14 supprimé, easing `eLin^1.5`, `eLin = (p-lead)/(1-lead)`), l'UI du héros s'efface dans les premiers pixels.
- La scène 01 est désormais **derrière** le héros dans la même piste de 200svh : `.v6-hero` (relative, 200svh), scène 01 `sticky top 0` (z 1), `.fxh` en `position:absolute; inset:0; height:100% !important` (z 2) ; le stage du composant passe en fond transparent dès `p>0,004` → les tuiles qui s'écartent révèlent « On vous cherche » directement. Le bandeau mouvant est déplacé avant les offres (plus entre héros et scène 01). Après la piste, la scène 01 se libère et la scène 02 arrive normalement (vérifié : plus de chevauchement, tops -181 / 719 à scroll 1150).
- Piège payé : avec la scène 01 en `sticky` + `margin-bottom:-100svh` dans un wrapper dont la hauteur venait du `.fxh`, elle se retrouvait au même offset que la scène 02 à la fin (chevauchement) → passé `.fxh` en absolu et wrapper à hauteur explicite.


**15/12 — vrai composant Fracture Hero installé comme hero (commit `fe78997`)** : la version bricolée (Fracture.jsx) a été supprimée ; le composant 21st `automateflows/fracture-hero` a été récupéré via le registre avec le token de Killian (**1 copie consommée**, quota 0 restant le 15/12) et posé tel quel dans `src/components/site/FractureHero.tsx` (TSX, MIT, **0 dépendance, pas de Tailwind** — CSS intégré). Adapté : jetons palette Nuit (`.fxh` dans `nuit.css`), en-tête interne masqué (le Nav du site reste), `accent="#e2a856"`, textes du hero d'origine, sans image, `replayLabel=""`, `scrollHint="Défiler"`. Placé en tête de l'accueil, l'ancienne section hero et la fracture sous le hero sont retirées. Vérifié 1440 (posé, vol, dispersion, fin) et 390 (0 débordement).

**15/12 — Fracture (commit `7cce639`)** : Killian a choisi Fracture Hero, avec une contrainte — **aucune image** (pas de réalisations en visuel : hors thème pour son site) et une **nouvelle section**. Livré : `Fracture.jsx` — un poster **typographique** (« Un site ne décore pas. Il travaille. », surligné ambre, disque ambre, mono Killian Lecrut / Développeur web · Guadeloupe / Site vitrine · Boutique en ligne · Outil sur mesure) découpé en 12 tuiles (4×3) qui volent depuis l'espace en 3D, se verrouillent en vague centre→bords, puis éclatent au scroll. Placé après le bandeau mouvant, avant la scène 01. CSS 3D + rAF maison, 0 dépendance, 0 copie consommée. Repli : mobile format 4/5, mouvement réduit / sans JS = poster statique 100svh. Pièges payés : liseré sombre aux jointures (retiré le box-shadow, fond os sous les tuiles, scène calée sur des multiples de 4 et 3 px en JS). Vérifié 1440 (p 0,16 / 0,50 / 0,84) et 390 (0 débordement, scène 359×448 avant calage). Captures : `v5-fracture-*.png`.

**Mise à jour 14/12 nuit — v4 : 4 effets piochés sur 21st.dev, réécrits en CSS maison (commit `4ff1724`, puis `b5b0711`)** — Killian a demandé de prendre plusieurs sections 21st (installer les deps ou tout recopier en CSS) et de se les réapproprier : animations impressionnantes, immersif, sans collage aveugle. Fait sans Tailwind ni dépendance, **sans utiliser son token** :
- **Portail** (`Portail.jsx`) — accueil, entre Ti-Boutik et contact : BONJOUR, le 2e O est un disque photo (`/portail.webp`, paysage du carrousel Terrasigne, 1800 px) ; le scroll zoome dans le O jusqu'à couvrir l'écran, les lettres s'effacent, « Parlons de votre projet. » apparaît (d'après 21st « Sticky Portal Reveal », ReactHive). Mobile / mouvement réduit / sans JS : mot statique.
- **PhraseRemplie** (`PhraseRemplie.jsx`) — accueil, scène humain : « Une personne, / pas une agence. » en deux lignes, les mots s'allument de pâle (16 %) à plein au scroll (d'après « Scroll Fill Headline », sajad).
- **Pile** (`Pile.jsx`) — page /realisations : les 6 cartes sont sticky et s'empilent, la précédente rétrécit (scale −4 %) et s'assombrit (brightness −30 %) (d'après « Stacking Cards », ReactHive). Mobile : colonne simple.
- **MotsFlou** (`MotsFlou.jsx`, monté dans `layout.js`) — h1 de toutes les pages intérieures : mots révélés un par un du flou au net (d'après « Blur Reveal », tom_ui).
- Vérifié : build RC=0, portail `--k 8,38`, O 182 px → 1 626 px à p=0,95, pile `--q` 0→1, 6 `.mf-mot` en `mf-in`, 0 débordement 1440 / 390, portail mobile statique 100svh. Captures : `/opt/data/atelier/refonte-14-12-v3/v4-*.png`.
- **À trancher** : garder le Portail (le plus « impressionnant ») ? photo du O = paysage du carrousel Terrasigne — à confirmer (droits photo client) ; le token 21st n'a pas servi (le code des composants n'est lisible que via le registre authentifié, les effets ont été réécrits d'après leurs descriptions).

**Mise à jour 14/12 nuit — vitrines (commit `87e78d4`)** : la grille de 3 captures 16:9 est remplacée par `Vitrines.jsx` — chaque site occupe tout l'écran dans une fenêtre navigateur et **défile en entier à l'intérieur au rythme du scroll** (images pleine page 1280 px dans `public/shots/full/`, 1,1 Mo au total : terrasigne 5251 px, mimosa 9428 px, merieux 2675 px). Sur mobile ou en mouvement réduit : cadre 4:3 en haut du site + lien « Ouvrir le domaine ». Vérifié à 1440 (p 0,45 → translate −1880 px sur Terrasigne) et 390 (repli statique, 0 débordement).

Direction demandée par Killian : élégant, minimaliste, presque haut de gamme ; moins d'informations sur l'accueil ; immersif, « des mots qui pop », on se laisse porter par le scroll ; envie de garder le noir.
- **Palette** : encre `#0b0c0b`, os `#f2efe7`, accent ambre `#e2a856` — le cobalt de la v2 est abandonné. Contrastes : os/noir 17:1, ambre/noir 9,3:1.
- **Accueil** : hero plein écran « Des sites qui travaillent. » ; bandeau de mots en mouvement ; 3 scènes plein écran (« On vous cherche. » / « On ne vous trouve pas. » / « Un site répond. ») ; **offres en défilement horizontal** sur ordinateur (piloté par le scroll vertical, conteneur sticky, molette jamais détournée) et empilées sur mobile — `OffresHorizontales.jsx` ; preuve sur une feuille os (3 captures en fenêtres navigateur + la citation de Cindy) ; méthode « Vous parlez. Je code. » ; « Une personne, pas une agence. » ; Ti-Boutik ; contact.
- **Retirés de l'accueil** : FAQ (8 questions), grille des 6 avis, livrables détaillés, registre des offres. Le balisage FAQPage n'est plus posé sur `/` (le contenu `faq.js` reste dans le dépôt) — à remettre sur `/contact` si tu veux la garder consultable.
- **Pages intérieures** : palette et typo sombres par les jetons (non refondues en structure). Boutons flottants réaccordés (WhatsApp ambre, assistant os).
- **Umami** : toujours commenté dans `layout.js` (vérifié sur le HTML servi, 0 script analytics).

## Refonte du 14/12 (branche `dev`, aperçu https://refonte.killian-lecrut.com) — à valider

Proposition appliquée sur l'accueil, en attente du retour de Killian :
- **H1 de l'accueil** : « Des sites qui prennent vos commandes et vos rendez-vous. » remplace « Votre identité digitale, à votre image. » (qui ne disait ni le métier ni pour qui). Le sous-titre est conservé.
- **Bordereau des offres dans le hero** : les trois offres et leurs prix dès le premier écran (le prix affiché répond à la question n°1 avant de scroller) ; chaque ligne mène à la page de l'offre.
- **Ordre de l'accueil** : hero → 3 réalisations en fenêtres navigateur → 6 avis → offres en registre (fusion situations + offres) → ce qui est compris dans tous les prix → 4 étapes → à propos → Ti-Boutik → FAQ → contact.
- **Direction visuelle** : papier `#f2f3ef` + encre `#101712` + cobalt `#1c3dff` ; Bricolage Grotesque (titres et texte) + IBM Plex Mono (prix, libellés, métadonnées). Gloock, Fraunces et DM Sans retirées ; feuilles, carte de Guadeloupe, grain et fil de crayon retirés de l'accueil (les pages intérieures suivent la palette et la typo par les jetons).
- **Umami** : les deux `<Script>` sont commentés dans `layout.js` pour la branche `dev` — à réactiver avant toute mise en ligne en production.
- **« Outil en ligne »** : la ligne du bordereau résume l'offre en « Rendez-vous, demandes de devis et dossiers suivis. » (champ `court` dans `offres.js`).
- **Journal / Ti-Boutik / pages d'offres** : non refaits en profondeur — ils ont reçu la nouvelle palette et la nouvelle typo, leur structure et leurs textes sont inchangés.


Mis à jour le 29/11/2026, après vérification dans le code et sur le site en ligne.
Ce qui est listé ici n'est **pas** fait : soit ça attend une décision de Killian,
soit c'est un fait à confirmer (je ne l'invente pas).

## 1. Faits à confirmer (à ne pas publier sans vérification)

- **Parcours sur /a-propos** : confirmé par Killian le 29/11 — études de psychologie,
  Covid, réorientation, développement web, Ti-Boutik. C'est vrai, on le garde.
- **Photo** : l'avatar généré reste en place, aucun photo réelle prévue.
- **Livraison du formulaire** : plus aucune trace d'EmailJS dans le code (remplacé
  par `/api/contact` via Brevo), mais aucun envoi réel n'a été confirmé de bout
  en bout par Killian.

## 2. Décisions en attente

- **Taille des titres de section** : 43 px en Gloock. Proposé de descendre à 37.
- **Mogra** : écartée au profit de Gloock + Bricolage Grotesque.
- ~~Positionnement Ti-Boutik~~ : tranché — Ti-Boutik est présenté comme une
  alternative moins chère sur la page boutique, pas comme un concurrent de l'offre.

## 3. Avant la mise en production sur killian-lecrut.com

- **Mentions légales** : affichent encore « N° TVA : FR80922893169 ». Si Killian
  est en franchise en base, la mention doit devenir « TVA non applicable,
  article 293 B du CGI ».
- **Redirections 301** : `redirects.conf` (11 URL) est prêt mais pas branché dans
  nginx.
- **Page de travail `/polices`** : à supprimer de l'export.
