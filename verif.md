# Vérifications — refonte killian-lecrut.com

Sorties réelles, collées telles quelles. Cible : https://refonte.killian-lecrut.com
(branche `dev`). Rien sur `main`, rien sur la prod `killian-lecrut.com`.

## 1. Build

```
$ npm run build
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /a-propos
├ ○ /blog
├ ● /blog/[slug]
│ ├ /blog/methode-travail-agence-web-transparence-livrables
│ ├ /blog/site-vitrine-2026-indispensable-professionnel
│ └ /blog/sites-web-ia-generateurs-limites-seo-contenu-generique
├ ○ /confidentialite
├ ○ /contact
├ ○ /mentions-legales
├ ○ /realisations
├ ○ /robots.txt
├ ○ /services/boutique-en-ligne
├ ○ /services/site-de-reservation
├ ○ /services/site-vitrine
└ ○ /sitemap.xml

○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)

✓ Clés EmailJS présentes dans le bundle (11 chunks vérifiés).
```

Taille de l'export : `11M`. CSS : `62 422` octets (un seul fichier).

## 2. Lint

```
$ npm run lint          # eslint .
(réponse vide = aucune erreur, aucun avertissement)
code de sortie : 0
```

Note : `npx next lint` **n'existe plus** dans Next 16 (`Invalid project
directory provided, no such directory: .../lint`). Le projet n'avait d'ailleurs
aucun ESLint installé. J'ai ajouté `eslint` + `eslint-config-next` en
devDependencies et une config à plat (`eslint.config.mjs`), avec `npm run lint`.

## 3. Analytique

```
$ grep -rli "googletagmanager" src out      → 0
$ grep -rli "google-analytics"  src out      → 0
$ grep -rn  "gtag(\|dataLayer\|ga('create'" src out → 0
$ grep -rli "gtag" src out                   → 2 fichiers
```

Les 2 fichiers qui contiennent « gtag » ne contiennent que le **built-in
JavaScript `toStringTag`** (6 occurrences) : `out/_next/static/chunks/0cz1d0mv5g_q7.js`
et `turbopack-070r3aa6dm3i4.js`. Aucun `gtag(`, aucun `dataLayer`. **Il ne reste
aucune trace de Google Analytics.**

```
$ grep -rl "recorder.js" src out             → 0     (session replay retiré)
$ grep -rl "analytique.killian-lecrut.com" out --include=*.html → 16 fichiers
```

Umami est présent dans les 16 pages HTML servies, le session replay non.

## 4. Déploiement et routes

```
$ bash scripts/deploy-refonte.sh
https://refonte.killian-lecrut.com/ -> 200
```

```
/                                                          200
/realisations/                                             200
/a-propos/                                                 200
/contact/                                                  200
/services/site-vitrine/                                    200
/services/boutique-en-ligne/                               200
/services/site-de-reservation/                             200
/blog/                                                     200
/blog/site-vitrine-2026-indispensable-professionnel/       200
/mentions-legales/                                         200
/confidentialite/                                          200
/sitemap.xml                                               200
/robots.txt                                                200
```

## 5. Contrôles navigateur (Chromium, CDP)

**Bureau 1440×900** — page d'accueil, après chargement :

```
titre: Killian Lecrut — développeur web indépendant en Guadeloupe
H1: Je fais des sites qui prennent vos rendez-vous et vos commandes.
sections: 10 | avis: 6 | réalisations dans le rail: 6
images cassées: 0 (7 images, toutes en 1280 px de large une fois chargées)
scrollWidth 765 / innerWidth 780 → pas de débordement
.reveal.in : 7/45 à l'arrivée, 18/18 après défilement
```

**Mobile 390×844** :

```
largeur: 390   scrollWidth: 390   débordement: false
burger: display grid
clic burger → menu data-ouvert="true", 390×844, liens :
  Réalisations | Offres | À propos | Contact | Journal
```

**Images** : `[...document.images].filter(i=>i.complete && i.naturalWidth===0)`
→ `0` (aucune image cassée). Les six captures des clients sont servies depuis
`/shots/*.webp` (vérifié en direct : 200 pour chacune).

**Formulaire de contact** (`/contact/`, sans envoi réel) :

```
champs: nom,email,entreprise,message,site_web,consentement
champ piège présent: True
lien de consentement: /confidentialite
soumission à vide → 3 messages inline :
  Indiquez votre nom. | Indiquez une adresse pour vous répondre. |
  Dites-moi en deux mots ce dont vous avez besoin.
aria-invalid: nom,email,message,consentement
consentement en erreur: True
bouton resté à « Envoyer le message » (aucun envoi déclenché)
```

L'état `envoi` (bouton désactivé) et l'état `erreur` (repli mailto + saisie
conservée) sont dans le composant : le bouton passe à « Envoi en cours… » et
`disabled` pendant l'appel `emailjs.send`, et l'échec pose le bloc `.retour--erreur`
avec le lien `mailto:` sans vider les champs. **L'envoi réel n'a pas été testé :
il attend le GO de Killian.**

## 6. Un défaut trouvé au déploiement, corrigé

Premier déploiement : toutes les pages intérieures tombaient en **403**.

Cause : l'export écrivait `realisations.html`, alors que le vhost
`refonte.killian-lecrut.com` fait `try_files $uri $uri/ =404` — il cherchait un
dossier `realisations/`, y trouvait les fichiers RSC sans `index.html`, et
répondait 403 après une 301 vers `/realisations/`.

Correction : `trailingSlash: true` dans `next.config.mjs` (l'export écrit
`realisations/index.html`), canoniques et sitemap alignés sur l'URL avec slash.
Aucune modification du vhost. Vérifié : les 13 routes répondent 200.

## 7. Ce que le navigateur automatisé n'a pas pu mesurer

`window.scrollTo(...)` expire à 5 s dans le harnais (deux sessions, avec et sans
le grain désactivé), alors que `document.documentElement.scrollTop = 1200`
fonctionne immédiatement. Cause probable : `scroll-behavior: smooth` +
transitions de révélation, que le harnais attend indéfiniment. Sur un vrai
navigateur il n'y a pas de blocage (l'ancre et le défilement sont natifs). Les
captures d'écran prises juste après une navigation montrent parfois une page
« vide » pour la même raison : les éléments `.reveal` ne sont visibles qu'après
l'observateur (0,6 s + décalages). Un `<noscript>` force leur affichage si le
JavaScript ne tourne pas.

## 8. Inventaire des formulaires (exigé par le brief)

```
$ grep -rn "<form|onSubmit|emailjs" src
src/components/ContactForm.jsx   (ancien, EmailJS, modale multi-étapes)
src/components/Chatbot.jsx       (ancien, champ de saisie + onSubmit)
```

- `ContactForm` → **conservé et refondu** (`src/components/site/ContactForm.jsx`) :
  même service, même template, mêmes noms de variables EmailJS.
- `Chatbot` → **supprimé**. Il n'était plus monté (`{/* <div…><Chatbot /></div> */}`
  commenté dans l'ancien layout), et un export statique n'a aucune route serveur
  pour répondre : le composant ne pouvait rien envoyer. Aucun autre formulaire
  n'existait dans le dépôt.

---

# Retouches du 28/11 (navbar, avis, hauteur mobile, GEO)

## 9. Sous-menu des offres

Capturé dans le navigateur, focus clavier sur « Offres » :

```
Site vitrine        dès 500 €
Boutique en ligne   dès 800 €
Site de réservation sur devis
─────────────────────────────
Comparer les offres
```

Comportement mesuré (CDP, vrai navigateur) :

```
clic sur « Offres »        → aria-expanded="true", sous-menu visible
Escape                     → aria-expanded="false", focus rendu au bouton
pointerdown hors de la zone → aria-expanded="false"
Tab depuis le bouton       → focus dans « Site vitrine » (closest('.sous-menu') = true)
survol                     → ouvert (CSS :hover)
```

Le sous-menu est une simple liste de liens (`ul/li/a`) dans un `div` qui porte
`data-ouvert` ; le bouton porte `aria-expanded`, `aria-haspopup="true"` et
`aria-controls`. Pas de rôle `menu` inutile : la navigation au Tab entre les liens
reste naturelle. Mobile : les trois offres sont dans le bloc « Offres » du menu
plein écran, sans accordéon (`.menu-sous`), avec les mêmes prix.

## 10. Cartes d'avis étirées

`.temoins { align-items: start }`. Hauteurs mesurées (une carte garde sa hauteur
naturelle) :

```
1440 px : 230, 205, 180, 180, 155, 230
 390 px : 245, 195, 170, 195, 145, 220
```

## 11. Hauteur de l'accueil sur mobile

```
avant : 11 440 px = 13,6 écrans (844 px)
après :  7 792 px =  9,2 écrans
```

Ce qui a changé, sans retirer de contenu :

- le rail des réalisations reste un rail (défilement horizontal, cartes à 78 %) :
  `1 748 px` de contenu sur `390 px` de large, section de 2 332 → 684 px ;
- les avis passent en carrousel horizontal (`.temoins` en flex, cartes à 84 %) :
  section de 1 445 → 390 px ;
- paddings verticaux des sections 44 → 20 px, en-têtes, cartes d'offre, FAQ,
  livrables, Ti-Boutik et pied resserrés (aucune taille de texte sous 0,89 rem).

Débordement horizontal : `scrollWidth 390 = innerWidth 390` → aucun.
Images cassées : `[...document.images].filter(i=>i.complete && i.naturalWidth===0).length` → `0`.

## 12. Balisage GEO

Commande de contrôle, à relancer après chaque build :

```
$ node scripts/verifie-jsonld.mjs
/404.html                                                  Person
/a-propos/index.html                                       Person, BreadcrumbList
/blog/index.html                                           Person, BreadcrumbList
/blog/methode-travail-.../index.html                       Person, BlogPosting, BreadcrumbList
/blog/site-vitrine-2026-.../index.html                     Person, BlogPosting, BreadcrumbList
/blog/sites-web-ia-.../index.html                          Person, BlogPosting, BreadcrumbList
/confidentialite/index.html                                Person, BreadcrumbList
/contact/index.html                                        Person, BreadcrumbList
/index.html                                                Person, FAQPage
/mentions-legales/index.html                               Person, BreadcrumbList
/realisations/index.html                                   Person, BreadcrumbList
/services/boutique-en-ligne/index.html                     Person, Service, BreadcrumbList
/services/site-de-reservation/index.html                   Person, Service, BreadcrumbList
/services/site-vitrine/index.html                          Person, Service, BreadcrumbList

35 bloc(s) JSON-LD, 1 définition(s) de Person.
✓ tous les blocs se parsent, @context présent, un seul Person
```

Exemples réellement servis (extraits de `out/index.html` et
`out/services/site-vitrine/index.html`) :

```json
{"@context":"https://schema.org","@graph":[{"@type":"Person","@id":"https://killian-lecrut.com/#personne",
"name":"Killian Lecrut","jobTitle":"Développeur web indépendant","url":"https://killian-lecrut.com",
"areaServed":[{"@type":"AdministrativeArea","name":"Guadeloupe"},{"@type":"Country","name":"France"}],
"knowsAbout":["Création de site vitrine","E-commerce","Prise de rendez-vous en ligne","Référencement local","Hébergement de sites"],
"sameAs":["https://www.linkedin.com/in/killian-lecrut-a80336176/","https://www.malt.fr/profile/killianlecrut"]}]}
```

```json
{"@context":"https://schema.org","@type":"FAQPage","@id":"https://killian-lecrut.com/#faq",
"mainEntity":[{"@type":"Question","name":"Combien coûte un site ?",
"acceptedAnswer":{"@type":"Answer","text":"Vitrine dès 500 €, boutique dès 800 €, la réservation sur devis après l’appel."}}, …]}
```

```json
{"@context":"https://schema.org","@type":"Service","@id":"https://killian-lecrut.com/services/site-vitrine/#service",
"name":"Site vitrine","serviceType":"Site vitrine","provider":{"@id":"https://killian-lecrut.com/#personne"},
"areaServed":[{"@type":"AdministrativeArea","name":"Guadeloupe"},{"@type":"Country","name":"France"}],
"offers":{"@type":"Offer","priceCurrency":"EUR",
"priceSpecification":{"@type":"PriceSpecification","minPrice":500,"priceCurrency":"EUR","valueAddedTaxIncluded":true}}}
```

La page « Site de réservation » n'a **pas** de bloc `offers` : le prix est sur
devis, et le devis est écrit dans la `description` du Service.

`FAQPage` reprend l'objet `faq` de `src/content/faq.js`, le même que celui rendu
par `BlocFaq` : les questions balisées sont identiques au texte affiché, mot pour
mot. Pas de FAQ inventée sur les pages d'offre : il n'y a pas de FAQ locale.

Pages d'offre : le premier `h2` devient « Qu'est-ce qui est compris dans le
prix ? », suivi des puces réelles ; sur l'accueil, le `h2` des offres devient
« Combien coûte un site ? » avec les trois prix en première phrase.

---

# Retouches contenu + bascule du formulaire sur Brevo (28/11)

## 13. Formulaire : EmailJS → POST /api/contact

Requête réellement partie, relevée dans le navigateur (wrapper sur `fetch`) :

```json
{"nom":"Robot Test","email":"robot@example.com","entreprise":"",
 "message":"Message de controle automatise, ne pas envoyer.",
 "consentement":true,"site_web":"http://spam.example","elapsed":4367}
```

→ `POST /api/contact` en **URL relative**, réponse **202** (piège rempli) traitée
comme un succès : aucun email envoyé, formulaire remplacé par la confirmation.
`site_web` est vide pour un humain ; il part quand même dans le corps pour que
l'API puisse trancher (202 sans envoi) — un champ piège qui ne serait pas transmis
ne piègerait rien.

Les quatre états, mesurés sur le site en ligne :

| Situation | Ce qui est affiché | Vérifié |
|---|---|---|
| Envoi vide | 4 messages sous les champs, `aria-invalid` sur `nom,email,message,consentement`, **focus sur `#nom`** | capture |
| `400` du serveur (message de 4 200 caractères) | « Décrivez votre besoin en quelques mots (10 à 4000 caractères). » sous `#message`, focus sur `#message`, bouton réactivé, **saisie conservée** (nom et 4 200 caractères toujours là) | relevé DOM |
| `202` (piège) | « Message envoyé. Je réponds moi-même, du lundi au vendredi… », formulaire remis à zéro | capture |
| Panne réseau (`fetch` rejeté) | « La connexion a été interrompue. Votre message est toujours là… » + repli **Email / WhatsApp 06 41 97 03 83 / Appel +590 691 24 48 57**, bouton réactivé, saisie intacte | capture |

Non testé en direct : `429` (le déclencher consommerait 5 envois sur 10 minutes
pour l'IP réelle) et `201` (enverrait un vrai email — pas de GO). Les deux
branches sont écrites et lisibles dans `ContactForm.jsx` (`reponse.status === 429`
→ message dédié, `201 || 202` → succès).

`AbortController` avec 12 s : à l'expiration, `AbortError` → « L'envoi a pris trop
de temps… » et la saisie reste.

## 14. Suppression d'EmailJS

```
package.json            @emailjs/browser retiré (npm uninstall), package-lock à jour
src/…/ContactForm.jsx   import et appel emailjs.send supprimés
.env / .env.example     NEXT_PUBLIC_EMAILJS_* supprimées (0 occurrence dans les deux)
```

Recherche d'autres formulaires : `grep -rn "<form"` → **un seul** formulaire dans
tout le site (`ContactForm.jsx`, monté sur `/contact`). Aucun autre n'utilisait
EmailJS.

## 15. Garde-fou du build réécrit — et testé dans les deux sens

`scripts/verifie-build.mjs` n'exige plus de clés : il **refuse** désormais la
présence d'un secret dans `out/` et vérifie que l'URL de l'API y est.

```
$ npm run build   (extrait)
✓ Aucun secret dans out/ (136 fichiers, 2052 ko) — POST /api/contact présent,
  aucune clé Brevo, aucune trace EmailJS.
```

Contrôles indépendants sur le dossier exporté :

```
$ grep -rl "xkeysib\|@emailjs\|emailjs\|NEXT_PUBLIC_" out/     → aucun fichier
$ grep -rl "3 semaines\|trois semaines\|six à dix\|sous 48 h" out/ → aucun fichier
```

Le garde-fou est armé : la liste `INTERDITS` couvre `xkeysib-`, `BREVO_API_KEY`,
`NEXT_PUBLIC_`, `@emailjs/browser` et `emailjs.send` ; les motifs sont coupés dans
le script pour ne pas se déclencher eux-mêmes. `429`/`502` inchangés côté API.

## 16. Délais retirés (aucun chiffre de remplacement)

| Fichier | Avant | Après |
|---|---|---|
| `src/app/page.js` (héros) | « Vitrine livrée en 3 semaines » | « Devis clair avant de commencer » |
| `src/content/offres.js` (vitrine) | « Trois semaines à partir du moment où j'ai vos textes… » | « On cale une date de livraison ensemble au démarrage du projet. » |
| `src/content/offres.js` (boutique) | « Six à dix semaines selon le catalogue et le paiement. » | idem |
| `src/content/faq.js` | « Environ trois semaines pour une vitrine, six à dix semaines… » | « On cale une date de livraison ensemble au démarrage du projet : elle dépend de vos textes, de vos photos et de vos retours. » |
| `src/content/etapes.js` (×2) | « Devis clair sous 48 h » | « Devis clair » |
| article `methode-travail…` | « Un devis clair sous 48 h » | « Un devis clair » |
| article `site-vitrine-2026…` | « Le délai typique est de trois semaines… » | « La date de livraison se cale ensemble au démarrage… » |
| `src/app/contact/page.jsx` | « Prix de départ, délais et ce qui est compris » | « Prix de départ et ce qui est compris » |

Aucune durée de livraison ne subsiste : `grep -rn "semaines\|48 h" src/` ne rend
plus que « deux semaines plus tard » dans un article, qui raconte un client qui
cherche un nom, pas une promesse.

## 17. Coordonnées : WhatsApp ≠ appel

```js
whatsappNumero: "06 41 97 03 83",   whatsapp: "https://wa.me/33641970383"
telephone: "+590 691 24 48 57",     telephoneHref: "tel:+590691244857"
```

- `/contact`, carte « Plus direct » : **Appel — +590 691 24 48 57** puis
  **WhatsApp — 06 41 97 03 83** (capture).
- Pied de page : `Appel — …`, `WhatsApp — …`, email, Guadeloupe.
- Menu mobile, carte de visite de l'accueil, `/a-propos` : les deux lignes.
- Partout où le site disait « Appeler le … », c'est le numéro guadeloupéen.
- `/mentions-legales` : « Téléphone (appels) » + « WhatsApp », plus de lien `tel:`
  sur le 06.

Vérifié dans `out/contact/index.html` : `tel:+590691244857` présent, `wa.me/33641970383`
présent, **aucun** `tel:+3364…` (le 06 n'est jamais un lien d'appel).

## 18. Mentions légales et confidentialité

- Adresse : « Adresse d'enregistrement : Cesson, France (l'activité est exercée
  depuis la Guadeloupe) » — le positionnement commercial reste la Guadeloupe.
- Brevo remplace EmailJS partout : Sendinblue SAS, 106 boulevard Haussmann, 75008
  Paris, hébergement UE. Section « Sous-traitants » ajoutée (Hostinger, Brevo,
  Umami).
- Formulaire : données traitées, finalité, **base légale = consentement (art.
  6.1.a RGPD)**, conservation (échange puis 3 ans), destinataires, **aucun
  transfert hors UE**, droits et CNIL déjà présents.
- Session replay : plus aucune mention (`grep "replay"` → 0 dans `out/`).
- `Person` (JSON-LD) : `addressLocality: "Cesson"`, téléphone = +590 691 24 48 57,
  `areaServed` Guadeloupe + France. Toujours un seul `Person` (35 blocs vérifiés).

## 19. Build, lint, routes

```
eslint .        → 0 erreur, 0 avertissement
npm run build   → 17 pages, 13 routes, export statique
verifie-jsonld  → 35 blocs, 1 Person, tous parsables
```

```
/                         200      /services/site-vitrine/   200
/contact/                 200      /realisations/            200
/mentions-legales/        200      /blog/                    200
/confidentialite/         200
```

`GET /api/contact` → `200` (l'API de l'orchestrateur répond toujours).

## 20. Écarts signalés

- **`?sujet=`** : les liens d'offres passent `?sujet=…` à `/contact`. L'API ne
  prend pas de champ sujet, donc il ne part plus dans la requête ; il ne sert
  plus qu'au sujet du message de repli si l'envoi échoue. Si tu veux qu'il
  apparaisse dans l'email, il faut ajouter un champ à `api/contact.js` (ton
  périmètre, je n'y ai pas touché).
- **`entreprise`** : le serveur refuse au-delà de 80 caractères, le front ne le
  contrôlait pas → un `400` serait tombé sans message visible. Ajout de
  `maxLength={80}` et de l'affichage de l'erreur du champ.
- **Captures** : les animations d'apparition ne se déclenchent pas dans le
  navigateur automatisé (page non peinte en arrière-plan) ; pour les captures
  ci-dessus j'ai forcé l'état révélé dans la page. Le rendu réel a été vérifié
  séparément, sans ce forçage.

---

# Bouton WhatsApp (28/11)

## 21. Le bouton flottant

Lien posé partout (une seule source, `site.whatsappLien` dans
`src/content/site.js`), URL réellement servie :

```
https://wa.me/33641970383?text=Bonjour%20Killian%2C%20je%20vous%20contacte%20depuis%20killian-lecrut.com%20%3A%20
```

Attributs relevés sur le site en ligne :

```
aria-label="Écrire sur WhatsApp"   title="Écrire sur WhatsApp"
rel="noopener"                     target="_blank"
data-umami-event="whatsapp-flottant"
```

Glyphe : SVG inline (tracé Simple Icons, CC0), `fill="currentColor"`, aucune
image ni police d'icônes. Rond de 56 px, 52 px sous 700 px, `right/bottom` avec
`env(safe-area-inset-*)` sur mobile.

## 22. Apparition après le premier écran

| Mesure | 1440 px | 390 px |
|---|---|---|
| En haut de page | `data-visible="false"`, `opacity: 0`, `visibility: hidden`, 56 px | idem, 52 px (boîte peinte 48 px à cause du `scale(0.92)`) |
| Après défilement | `scrollY 424` → `opacity: 1`, `visibility: visible`, 56×56, droite 33 px, bas 18 px | `scrollY 1000` → visible, 52×52 |
| Élément sous le curseur au centre du bouton | le bouton lui-même | le bouton lui-même |

Captures : `shots-verif/1440-avant.png`, `1440-apres.png`, `390-avant.png`,
`390-apres.png` (dossier non versionné, 4,5 Mo, chemins
`/opt/data/projets/killianlct-refonte/shots-verif/`).

Seuil : `window.scrollY > 400`. `prefers-reduced-motion: reduce` coupe la
transition (le bouton apparaît d'un coup, sans déplacement).

## 23. Il ne recouvre aucune action

Trois éléments portent `data-masque-flottant` : le bouton d'envoi du formulaire,
le pied de page, le menu mobile (uniquement quand il est ouvert). Un
`IntersectionObserver` les surveille et le `MutationObserver` rebranche les
cibles quand elles apparaissent ou disparaissent.

| Situation (390 px) | Constat |
|---|---|
| Bouton « Envoyer le message » à l'écran (`y=373`, 350×52) | `data-visible="false"` — capture `390-formulaire.png` : le bouton d'envoi est net, **aucun rond vert** |
| Pied de page visible (`Appel — +590 691 24 48 57`, `WhatsApp — 06 41 97 03 83`) | `data-visible="false"` — capture `390-pied.png` |
| Menu mobile ouvert (`#menu-mobile` fixé 390×844, opaque, `body { overflow: hidden }`) | `data-visible="false"` — capture `390-menu.png` |

Débordement horizontal à 390 px : `scrollWidth 390 = innerWidth 390`.

## 24. Contraste — écart assumé sur la teinte

Le vert de marque **#25D366 donne 1,98:1 avec un glyphe blanc**, sous le minimum
de 3:1 d'un élément graphique porteur de sens (WCAG 1.4.11). Le ticket demandait
à la fois cette teinte et un contraste conforme : les deux sont incompatibles.

Mesures (blanc sur fond) :

```
#25D366 → 1,98:1   (teinte de marque, insuffisant)
#1DA851 → 3,10:1   (vert des boutons WhatsApp, retenu)
#128C7E → 4,14:1   (survol / focus)
```

`--wa-vert: #1da851` dans `globals.css`, avec le calcul en commentaire. Pour
revenir à #25D366, une seule ligne à changer — mais le contraste repassera sous
le seuil.

## 25. Second point d'entrée dans le héros

Sous les deux boutons, une ligne discrète (pas de second bouton plein) :

```html
<p class="reveal hero-wa">Ou directement sur
  <a href="https://wa.me/33641970383?text=…" target="_blank" rel="noopener"
     data-umami-event="whatsapp-heros">WhatsApp</a></p>
```

Hauteur de cible ≥ 44 px (`display: inline-flex`), souligné, couleur du texte
courant. Le CTA plein reste « Voir mes réalisations » / « Discuter de mon
projet ».

## 26. Page contact

Dans le bloc « Plus direct », ordre inversé : **WhatsApp d'abord**, puis Appel,
puis email — vérifié dans `out/contact/index.html` (positions 399 et 692 dans le
bloc `.coordonnees`). Chaque ligne garde son glyphe et une cible de 44 px. Le
lien WhatsApp y porte aussi le message prérempli.




---

# Assistant (28/11)

## 27. Conversation réelle de bout en bout — un récapitulatif est parti

Trois messages envoyés depuis la fenêtre sur le site en ligne, avec la session
`5beb4a94-3065-49a2-a2e6-6bfeb6329895` (créée par `crypto.randomUUID()` et gardée
dans `sessionStorage['chat-session']`, réutilisée pour les trois appels) :

```json
[
 {"statut":200,
  "envoi":"{\"session\":\"5beb4a94-…\",\"message\":\"Un site vitrine\"}",
  "reply":"Très bien, un site vitrine. C'est un bon point de départ.\n\nQuel est votre métier, et dans quelle ville exercez-vous ?",
  "turnsLeft":11,"recapSent":false},
 {"statut":200,
  "envoi":"{\"session\":\"5beb4a94-…\",\"message\":\"Je suis ostéopathe à Pointe-à-Pitre. Je m'appelle Test Assistant et mon email est test@example.com.\"}",
  "reply":"Merci, c'est noté. Je transmets tout ça à Killian, il revient vers vous rapidement.",
  "turnsLeft":10,"recapSent":true},
 {"statut":200,
  "envoi":"{\"session\":\"5beb4a94-…\",\"message\":\"Oui, un site vitrine pour présenter mes soins et permettre de prendre rendez-vous.\"}",
  "reply":"C'est bien noté : un site vitrine avec prise de rendez-vous, pour vos soins d'ostéopathe à Pointe-à-Pitre.\n\nJe transmets tout ça à Killian, il revient vers vous rapidement.",
  "turnsLeft":9,"recapSent":false}
]
```

`recapSent: true` au deuxième message → la ligne verte apparaît dans la fenêtre :

```
C'est transmis à Killian.   WhatsApp   Appeler le +590 691 24 48 57
```

**Un vrai récapitulatif est donc parti** (email Brevo + Telegram) vers Killian,
avec l'adresse de test `test@example.com` et le nom « Test Assistant ». À
ignorer côté commercial : c'était le test demandé, aucune adresse réelle.

## 28. Bouton et fenêtre

Mesures sur le site en ligne :

| Élément | 1440 px | 390 px |
|---|---|---|
| WhatsApp | 56 px, à 18 px du bas | 52 px, à 16 px du bas |
| Assistant | 56 px, à 86 px du bas | 52 px, à 80 px du bas |
| Écart entre les deux | **12 px** | **12 px** |
| Fenêtre | 380 px de large, 424 px de haut (max 560), à 33 px du bord droit, 18 px du bas, coins 24 px | feuille `0,0 → 390×844`, coins 0, `env(safe-area-inset-*)` en haut et en bas |

Les deux boutons portent la même règle d'apparition (`useFlottantVisible`) :
absents au chargement, présents après 400 px de défilement. Quand le bouton
« Envoyer » du formulaire est à l'écran (390 px, `/contact`) :

```
envoi visible : true
assistant data-visible : false
whatsapp  data-visible : false
```

Quand la fenêtre est ouverte, elle porte `data-masque-flottant="assistant"` :
les deux boutons s'effacent, il n'y a jamais plus de deux contrôles flottants.

## 29. Clavier

| Action | Résultat mesuré |
|---|---|
| Ouverture au clic (desktop) | `role="dialog"`, `aria-modal="true"`, `aria-labelledby="asst-titre"`, focus dans `#asst-message` |
| Ouverture (390 px) | focus **pas** dans le champ (`BODY`) : pas de clavier qui surgit |
| `Escape` | fenêtre fermée, `aria-expanded="false"`, **focus rendu à `.asst-bouton`** (vérifié desktop et mobile) |
| `Tab` | piège de focus sur les éléments de la fenêtre (premier ↔ dernier), `Shift+Tab` inclus |
| Envoi | `Entrée` envoie, `Maj+Entrée` retourne à la ligne |

Premier essai : le focus revenait sur `BODY`, parce qu'un bouton en
`visibility: hidden` refuse le focus — corrigé par une reprise (6 tentatives à
70 ms), vérifiée sur les deux tailles.

## 30. Erreurs — cinq cas, réponses simulées

Aucune requête réelle : `fetch` remplacé dans la page par une réponse fixe.

```
429 too_many_messages  → « Vous avez envoyé beaucoup de messages. Écrivez-moi plutôt
                          sur WhatsApp. » + lien WhatsApp
413                    → « Votre message est trop long, résumez-le en quelques lignes. »
502 assistant_unavailable → « L'assistant est indisponible pour le moment. Écrivez-moi à
                          killian.lecrut@gmail.com ou sur WhatsApp. » + WhatsApp + Appel
429 conversation_over  → « On a fait le tour ici. Le plus simple : WhatsApp ou le
                          téléphone. » + les deux liens, saisie ET bouton désactivés
410 session_expired    → nouvelle session silencieuse (sessionStorage change de valeur)
                          + bulle « La conversation a expiré, on reprend ? »
```

La fenêtre au repos affiche l'accueil, les trois suggestions
(« Un site vitrine », « Vendre en ligne », « Prendre des rendez-vous ») et la
mention de bas de fenêtre : « Réponses automatiques. Vos coordonnées sont
transmises à Killian · Politique de confidentialité ».

## 31. Analytique

Les trois événements partent bien vers Umami, et le premier a été observé en
vraie requête (`POST https://analytique.killian-lecrut.com/api/send`, 200) :

```json
{"website":"5a20d280-097c-4c88-b6a5-614ac5fa30a1","name":"assistant-ouvert"}
```

`assistant-message` (à chaque envoi) et `assistant-recap` (à la première
réponse qui porte `recapSent: true`) sont présents dans le bundle :
`out/_next/static/chunks/3tl-tmlsav788.js`.

## 32. Confidentialité et écarts

`/confidentialite` porte la nouvelle section « L'assistant du site » :
messages envoyés à **DeepSeek** (sous-traitant, hors UE) pour rédiger la réponse,
coordonnées transmises à **Brevo** puis à Killian, finalité = répondre à la
demande, conservation **12 mois**, base légale = consentement matérialisé par le
fait d'écrire dans la fenêtre.

Écarts et points à savoir :

- **`MAX_CHARS` = 600 côté serveur**, alors que le ticket parlait de textes plus
  longs : la zone de saisie est plafonnée à 600 pour que le refus arrive avant
  l'envoi (le `413` reste géré pour les autres clients).
- **`403 session_ip_mismatch`** n'était pas listé dans les états d'erreur : il est
  traité comme une session expirée (nouvelle session + « La conversation a
  expiré, on reprend ? »), sinon un changement d'IP laissait la fenêtre muette.
- **Pas de prix ni de délai** dans les textes de la fenêtre : l'accueil, les
  suggestions et les messages d'erreur n'en contiennent aucun ; les seules
  données chiffrées viennent des réponses du modèle, qui s'appuie sur la fiche
  de faits du serveur.
- Captures : `shots-verif/asst-desktop-ferme.png`, `-ouvert.png`, `-attente.png`,
  `-recap.png`, `-boutons.png`, `-erreur.png`, `asst-mobile-ferme.png`,
  `-ouvert.png`, `-formulaire.png` (dossier non versionné).

---

# Assistant humain et proactif (28/11, deuxième passe)

## 33. Avatar

L'emplacement est prêt pour la photo, sans l'attendre : les initiales **KL**
(en serif italique) sont toujours rendues dessous, et la photo vient par-dessus.
Déposer `public/avatar-killian.jpg` suffit — aucun autre changement, et si le
fichier manque ou casse, `onError` retire l'image et les initiales restent.

Mesuré sur le site en ligne :

```
avatars dans la fenêtre : 40px:KL | 28px:KL      (en-tête, puis bulle d'invitation)
entête                  : KL | Assistant | Réponses automatiques — Killian relit tout
point « en ligne »      : 10 px, rgb(29, 168, 81), bordure 2px rgb(246, 239, 228)
```

À 390 px : `avatars : 40,28,28,28,28,28,28` — même tailles, aucun débordement
(`scrollWidth 390 / innerWidth 390`). L'ensemble est `aria-hidden` et l'image
porte `alt=""` : le nom est déjà dans le titre, l'avatar est décoratif.

## 34. Temps de réflexion — mesuré sur trois messages consécutifs

Chronomètre posé dans la page (`MutationObserver` sur le fil), réponses réelles
de `POST /api/chat` :

| Message | Attente mesurée | Plancher exigé |
|---|---|---|
| 1 (premier, lecture simulée) | **2 731 ms** | 1 800 ms |
| 2 | **1 962 ms** | 1 200 ms |
| 3 | **1 940 ms** | 1 200 ms |

Formule posée dans `attendreReflexion()` :
`max(plancher, réponse réelle + 300 ms) + 0 à 700 ms aléatoires`, plancher 1 800
pour le premier message, 1 200 ensuite. Les trois mesures dépassent leur
plancher ; jamais en dessous de 1,2 s.

Retour du focus : un seul événement `focus` sur `#asst-message`, relevé
`focus@154517 disabled=false` pour un envoi à `t0=151077` — soit **40 ms après
la réponse**, et rien d'autre ensuite. Sur mobile, aucun focus n'est posé.

`prefers-reduced-motion: reduce` émulé : les trois points passent en
`animation: none` (opacité 0,7, donc visibles et fixes) et l'invitation en
`animation: none`.

## 35. Invitation proactive — trois cas mesurés

| Page | Condition | Résultat |
|---|---|---|
| `/realisations` | 70 s **et** 40 % de défilement | apparue à **70,1 s** (55 % défilé) |
| accueil `/` | 100 s, sans défiler | apparue à **100,1 s** |
| `/contact` | 82 s puis défilement | **jamais** — et aucun drapeau posé |

Texte affiché : « Une question ? Je peux vous aider à y voir plus clair. »
Actions : `Discuter` et `Masquer l'invitation` (croix). Avatar 32 px dans la
bulle. Position : au-dessus du bouton de l'assistant, largeur maximale 260 px.

Preuve d'unicité et de silence :

```
flag 30 jours en place avant rechargement : true
après rechargement et 78 s (60 % défilé)  : invitation présente = false
valeur du flag                            : 1795832642661
bouton assistant toujours là              : true
```

Deux clés : `assistant-invitation-vue` (`localStorage`, horodatage, 30 jours) et
`assistant-invitation-vue-session` (`sessionStorage`, l'onglet). La session est
marquée dès l'affichage (pas de seconde invitation au rechargement), et le
`localStorage` à la fermeture **ou** au clic sur « Discuter » — dans les deux cas
l'invitation a fait son travail.

La bulle utilise le même effacement que les boutons (`masque` de
`useFlottantEtat`) : elle disparaît devant tout `data-masque-flottant`, donc
jamais par-dessus la saisie d'un formulaire. Sur `/contact`, il n'y a de toute
façon pas d'invitation.

## 36. Suggestions et accueil

```
accueil     : Bonjour, je suis l'assistant de Killian. Qu'est-ce que vous faites,
              et qu'est-ce qui vous amène ?
suggestions : Je ne sais pas encore ce qu'il me faut | Mon site est dépassé |
              Je veux être trouvé sur Google
```

Aucune énumération d'offres, aucun prix, aucun délai. Le catalogue a disparu du
prompt côté serveur ; l'interface ne le réintroduit pas.

## 37. Umami

`assistant-invitation-affichee` (à l'apparition) et `assistant-invitation-clic`
(au clic sur « Discuter ») s'ajoutent aux trois précédents. Les cinq noms sont
dans le bundle : `assistant-ouvert`, `assistant-message`, `assistant-recap`,
`assistant-invitation-affichee`, `assistant-invitation-clic`.

## 38. Deux récapitulatifs réels sont partis

Les essais ont envoyé de vraies demandes à Killian (email Brevo + Telegram),
volontairement avec des adresses de test :

| Adresse | Nom | Moment |
|---|---|---|
| `test@example.com` | Test Assistant | passe précédente (vérification du récap) |
| `camille.test@example.com` | Camille Test | cette passe (capture « en train d'écrire » + ligne « C'est transmis à Killian. ») |

À ignorer côté commercial : ce sont les tests demandés. Aucune adresse réelle.

## 39. Écarts et points à savoir

- **La photo n'existe pas encore** : `public/avatar-killian.jpg` est absent, donc
  les initiales s'affichent. Le fichier déposé, la photo prend sa place sans
  redéploiement de code.
- **Le drapeau 30 jours est aussi posé au clic sur « Discuter »**, pas seulement
  à la fermeture : le ticket ne précisait que la fermeture, mais une invitation
  qui revient après avoir été utilisée harcèle. Une ligne à changer si tu
  préfères la relancer.
- **`/blog` et les pages légales ne déclenchent aucune invitation** : le ticket
  listait l'accueil, `/realisations`, les offres et `/a-propos`. Ailleurs, on ne
  sollicite pas.
- **Les erreurs ne sont pas retardées** : le temps de réflexion ne s'applique
  qu'aux réponses utiles. Un « trop de messages » ou une panne s'affiche tout de
  suite — faire patienter 1,2 s pour annoncer un échec serait faux.
- **Captures de pages avec `.reveal`** : dans le navigateur automatisé, les
  animations de révélation ne se déclenchent pas au défilement programmatique ;
  les captures d'invitation ont été prises après avoir forcé `opacity/transform`
  (écart de capture, pas de la page).
- Captures : `shots-verif/asst-invitation.png`, `asst-invitation-accueil.png`,
  `asst-attente-reduced.png`, `asst-desktop-avatars.png`, `asst-desktop-fil-recap.png`,
  `asst-mobile-fil.png` (dossier non versionné).

---

# Pages d'offre : situation, changement, cas réel (29/11)

## 40. Ordre des sections — relevé sur le HTML servi

Les trois pages, dans l'ordre exact du DOM :

```
entete-page > aujourdhui > changement > cas > sect (inclus, pour qui, attendus + carte prix) > exemples
```

Titres rendus (relevés dans `out/services/*/index.html`, puis sur le site) :

| # | Vitrine | Boutique | Réservation |
|---|---|---|---|
| 1 | Site vitrine, à partir de 500 €. | Boutique en ligne, à partir de 800 €. | Site de réservation, sur devis. |
| 2 | Ce qui se passe aujourd’hui | Ce qui se passe aujourd’hui | Ce qui se passe aujourd’hui |
| 3 | Ce que ça change, *pour vous.* | idem | idem |
| 4 | Un cas réel : *Univers Clean.* | Un cas réel : *Mimosa.* | Un cas réel : *Terrasigne.* |
| 5 | Ce qui est compris dans le prix | idem | idem |
| 6 | Pour qui, et *pas pour qui.* | idem | idem |
| 7 | Ce qu’il me faut *de vous.* | idem | idem |
| 8 | Un site qui fait ça, *en ligne aujourd’hui.* + carte de prix | idem | idem |

Contenu effectivement présent sur les trois pages :
`signes 3 | changements 3 | cas 3 (Avant / Ce qui a été fait / Aujourd’hui) | inclus 6,6,5 | attendus 3`.
Aucune section vide (hauteurs mesurées toutes > 0), aucun texte coupé
(`scrollWidth > clientWidth` : 0 élément fautif), aucun débordement
(`scrollWidth = innerWidth` aux deux largeurs).

## 41. Hauteurs mesurées, avant / après

À 390 px (écran de 844 px) :

| Page | Avant | Après | Écrans |
|---|---|---|---|
| /services/site-vitrine/ | 3 237 px | **4 303 px** | 3,84 → **5,10** |
| /services/boutique-en-ligne/ | 3 122 px | **4 153 px** | 3,70 → **4,92** |
| /services/site-de-reservation/ | 3 194 px | **4 100 px** | 3,78 → **4,86** |

Sous les ~7 écrans demandés sans rien supprimer : les cinq blocs ajoutés tiennent
en 1,1 à 1,3 écran de plus. Compactage appliqué sur mobile uniquement :
`.sect--serre` à 22 px, changement en une colonne avec filets resserrés, encart du
cas à 18 px de padding, `.nuance` à 0,88 rem, puces des listes à 8 px d'écart.

À 1440 px : 3 689 / 3 660 / 3 602 px, `scrollWidth 1425` (largeur de fenêtre moins
la barre de défilement).

## 42. Contraste

Les étiquettes *Avant / Ce qui a été fait / Aujourd’hui* étaient en taupe sur
crème : **2,67:1**, sous le seuil de 4,5:1 pour un texte de 11,5 px. Passées en
moka : **6,82:1** (vérifié en ligne, `rgb(110, 71, 59)`).

Repères mesurés sur le fond de l'encart (`#f5ecdd`) : taupe 2,67 · moka 6,82 ·
moka profond 8,79 · encre 14,15. Le texte des signes et des changements est en
moka sur crème (6,8:1), les traits de puce en taupe sont décoratifs.

## 43. Cartes de l’accueil avec les nouvelles accroches

| Largeur | Hauteur de chaque carte | Haut de carte | Bouton |
|---|---|---|---|
| 1440 px | 487 / 487 / 487 | 2 503 / 2 503 / 2 503 | y = 409 dans les trois |
| 390 px | 314 / 341 / 312 | empilées | — |

À 1440 les trois cartes sont à la même hauteur et les boutons à la même
ordonnée : les accroches plus longues n'ont pas cassé l'alignement. À 390 elles
s'empilent (une par ligne), donc les hauteurs diffèrent par nature — vérifié
visuellement, aucun débordement.

## 44. Le lien Ti-Boutik a changé de page en cours de route

Le ticket demandait de rendre « Ti-Boutik » cliquable dans `pasPourQui` de
**l'offre vitrine**. Entre ma lecture du contenu et le build, `src/content/offres.js`
a été modifié (par un autre intervenant : le fichier est modifié mais **non
commité**, HEAD est resté `d85ffe9`). Résultat :

- **vitrine** : le texte ne mentionne plus Ti-Boutik — « Vous vendez des produits ?
  Il vous faut la boutique en ligne, pas une vitrine… ». Aucun lien, et c'est
  cohérent.
- **boutique** : la mention est là, et elle est cliquable. Vérifié sur le site :

```html
Prenez <a href="https://ti-boutik.fr" target="_blank" rel="noopener noreferrer">Ti-Boutik</a>,
mon propre outil : 39 €/mois sans engagement…
```

Le mécanisme (`TexteLie`) ne réécrit rien : il repère le nom connu dans la phrase
fournie et l'entoure d'un lien. Si la mention revient sur la vitrine, le lien
apparaîtra sans toucher au code.

**À savoir** : ce déploiement a embarqué trois fichiers modifiés par un autre
intervenant et non commités (`src/app/page.js`, `src/content/offres.js`,
`api/chat.js`). Je ne les ai **pas** commités — `api/` est hors de mon périmètre
et les deux autres ne sont pas mon travail. Le site en ligne les contient donc
déjà ; c'est à leur auteur de les commiter.

## 45. Écarts à valider

- **« Comment ça se passe ? » (les étapes) a disparu de ces pages.** L'ordre
  demandé ne le mentionne pas, et il faisait doublon avec « Ce qu’il me faut de
  vous » et la mention *Vous validez la maquette avant que je code* de la carte de
  prix. La donnée (`etapes.js`) est intacte : si tu le veux de retour, je le
  remets en quatre lignes compactes.
- **Le champ `alternative` apparu dans l'offre boutique** n'est pas affiché : il
  n'était pas dans la liste des blocs à rendre. Dis-moi s'il doit l'être.
- `faits` n'est plus affiché (remplacé par `changement`), comme demandé ; la
  donnée reste dans `offres.js`.
- Captures : `shots-verif/svc-1440-{vitrine,boutique,reservation}-full.png`,
  `shots-verif/svc-390-{…}-full.png`, `accueil-cartes-1440-full.png`,
  `accueil-cartes-390-full.png` (dossier non versionné).

---

# Pages d'offre : étapes et réalisation unique (29/11, seconde passe)

## 46. « Comment ça se passe ? » est revenu, compact

Réutilise `etapes.js` / `etapesReservation.js` via le composant `Deroulement`
existant : aucun texte réécrit. Placé **dans la fiche, après « Ce qui est
compris dans le prix » et avant « Pour qui, et pas pour qui »**.

| Largeur | Disposition | Hauteur du bloc |
|---|---|---|
| 1440 px | une ligne de 4 colonnes (138 à 151 px chacune) | ≈ 215 px |
| 390 px | grille 2 × 2 (171 px par case) | 276 px (325 pour la réservation) |

À 1440 la grille reste dans la colonne de contenu, la carte de prix glisse à
droite comme avant. Resserrage appliqué : `margin-top` 24 px, cases à 18 px de
padding, numéros à 32 px ; sur mobile, cases à 8/9 px et textes à 0,86 / 0,78 rem
(tous les mots sont là, seules les respirations changent).

## 47. Réalisation unique : carte large au lieu d'une carte orpheline

| Page | Exemples | Rendu |
|---|---|---|
| /services/site-vitrine | 3 | rail, titre « **Des** sites qui font ça » |
| /services/boutique-en-ligne | 1 (Mimosa) | carte large 900 × 392 px, `flex-direction: row`, centrée, titre « **Un** site qui fait ça » |
| /services/site-de-reservation | 1 (Terrasigne) | carte large 900 × 434 px, titre au singulier |

Capture à gauche (52 %), texte à droite : secteur, nom, ce qui a été fait, la
liste du travail, le lien. Sur mobile elle repasse en colonne (350 px de large).
La pastille de numéro a été retirée de cette carte : le numéro figurait déjà dans
la ligne « 02 · Bar crêperie · Saint-Claude ».

`BlocRealisation` a gagné deux options **facultatives** (`niveau`, `numero`), par
défaut identiques à l'existant : la page /realisations n'a pas changé.

## 48. Vides entre sections à 1440 px

Bande mesurée du dernier élément visible d'une section au premier de la suivante
(étiquettes comprises) :

```
vitrine      : 75 · 88 · 112 · 95 · 90   → max 112 px
boutique     : 75 · 88 · 112 · 95 · 90   → max 112 px
réservation  : 75 · 88 · 112 · 95 · 90   → max 112 px
```

Aucun vide de plus de 120 px. Avant cette passe, la bande avant les exemples
faisait **248 px** (`sect--serre` et `sect--fiche` resserrés, section exemples en
`serre`).

## 49. Hauteurs

| Page | 1440 px | 390 px | Écrans à 390 |
|---|---|---|---|
| /services/site-vitrine | 3 782 px | **4 494 px** | **5,32** |
| /services/boutique-en-ligne | 3 590 px | **4 528 px** | **5,36** |
| /services/site-de-reservation | 3 765 px | **4 634 px** | **5,49** |

Les trois passent sous les ~5,5 écrans demandés, sans rien supprimer. Aucun
débordement (`scrollWidth 390 = innerWidth`), aucun texte coupé
(`scrollWidth > clientWidth` : 0 élément sur les trois pages).

Détail du chemin : la première version avec les étapes sortait à 4 810 / 4 875 /
4 953 px (5,7 à 5,9 écrans) ; le passage des étapes en 2 × 2 et un resserrage des
encarts (cas, nuance, listes, carte large) ont ramené 300 à 320 px.

## 50. Ordre des `h2`, relevé sur le site

Identique sur les trois pages :

```
1. Ce qui se passe aujourd’hui
2. Ce que ça change, pour vous.
3. Un cas réel : Univers Clean. / Mimosa. / Terrasigne.
4. Ce qui est compris dans le prix
5. Comment ça se passe ?
6. Pour qui, et pas pour qui.
7. Ce qu’il me faut de vous.
8. Des sites qui font ça / Un site qui fait ça, en ligne aujourd’hui.
```

En-tête (`h1`) puis CTA dans la carte de prix, comme demandé.

Captures : `shots-verif/svc-1440-{vitrine,boutique,reservation}-full.png` (page
entière, échelle 0,45), `svc-390-{…}-full.png`, `etapes-1440.png`,
`etapes-390-{…}.png`, `carte-large-boutique.png` (dossier non versionné).

---

# Audit de cohérence (29/11)

Audit complet dans `audit-coherence.md` (à la racine du dépôt). Résumé des corrections.

## 51. Ti-Boutik sur la réservation

Le texte de `offres.js` (commit `a4dd4c8`) est rendu tel quel dans l'encart « pas pour qui »,
et le nom y est cliquable — même mécanisme que sur la boutique (`TexteLie`, aucun texte réécrit) :

```html
Vos rendez-vous sont simples — une prestation, des créneaux réguliers — […] ?
<a href="https://ti-boutik.fr" target="_blank" rel="noopener noreferrer">Ti-Boutik</a>,
mon propre outil, gère déjà les créneaux pour 39 €/mois, sans engagement…
```

Vérifié sur le site : **réservation 1 lien, boutique 1 lien, vitrine 0** (la vitrine ne mentionne plus
Ti-Boutik). Aucun objet `alternative` réintroduit côté composant.

## 52. Ce qui a été aligné

| Famille | Avant | Après |
|---|---|---|
| Teintes | 58 valeurs hexadécimales hors `:root` | **29**, dont 11 `#fff` de rehaut ; 27 tokens ajoutés |
| Rouges d'erreur | `#8c2f22`, `#8c3b34`, `#a13c2e` | un seul `--erreur` |
| h2 de section | 43,2 / 38,4 / 30,4 px selon le bloc | **43,2 px partout** (`--titre-2`, valeur mobile comprise) |
| h3 | 16 / 16,96 / 17 / 17,92 / 18,24 px | **18,24 px partout** |
| Titre de carte de réalisation | 20,8 px en h2, 18,7 px par défaut en h3 | **18,24 px** quel que soit le niveau |
| Rayon des cartes d'offre | 34 px | 32 px (`--radius-lg`, comme les autres cartes) |
| Mesure de lecture | 62 à 95 caractères | **52 ch** partout (~72 caractères) |
| Survols | 24 éléments cliquables sans survol | **0** (relevé aux deux largeurs, 5 pages) |
| Contraste | aide de champ 3,86:1 · signature d'avis 3,06:1 · croix de l'invitation 2,14:1 | 6,05:1 · 6,05:1 · 5,48:1 |

## 53. Hauteurs après audit

| Page | 1440 px | 390 px | Écrans (390) |
|---|---|---|---|
| Accueil | 8 565 | 7 993 | 9,47 |
| /services/site-vitrine | 3 997 | **4 486** | **5,32** |
| /services/boutique-en-ligne | 3 748 | **4 509** | **5,34** |
| /services/site-de-reservation | 3 929 | **4 640** | **5,50** |
| /realisations | 4 394 | 5 713 | 6,77 |

Les trois pages d'offre restent sous 5,5 écrans malgré l'unification des titres (+85 px) : le
resserrage mobile (`.sect--serre` 18 → 13 px, encarts, listes) a rendu 80 px. Aucun débordement
(`scrollWidth = innerWidth` aux deux largeurs), aucun texte coupé.

## 54. Trois points laissés à ta décision

1. `h1` de l'accueil à 34,88 px contre 48 px sur les pages intérieures (héros à deux colonnes validé —
   je ne l'ai pas touché).
2. Rythme vertical : 124 px par section sur l'accueil, `/realisations`, `/a-propos` ; 13 à 46 px sur
   les pages d'offre (ta consigne « pas plus de 120 px de vide »). Les deux règles se contredisent ;
   un rythme unique à ~56 px réglerait les deux mais changerait l'air de l'accueil.
3. Deux familles sombres (pied de page presque noir, bandeaux bruns) : cohérentes en soi, à unifier
   seulement si tu le veux.

Captures : `shots-verif/audit-1440-*.png` et `audit-390-*.png` (5 pages × 2 largeurs).

---

# Arbitrages de l'audit (29/11)

Détail complet dans `DECISIONS.md`.

## 55. Trois arbitrages

| Point | Décision | Effet mesuré |
|---|---|---|
| `h1` de l'accueil | `--titre-1` (48 px) partout, colonne du héros 22ch → 30ch | 34,88 → **48 px**, toujours 2 lignes, bouton principal à 529 px |
| Rythme vertical | `--rythme-section: 56px` partout, `sect--serre`/`sect--fiche` supprimés | accueil 8 565 → 7 521 à 1440 ; pages d'offre +130 à 1440, +436 à 390 |
| Familles sombres | `--nuit-*` (pied de page), `--brun-*` (bandeaux), `--sur-sombre*` (texte) | `--nuit-*` : 1 usage, `.foot`. `--brun-*` : 4 usages, aucun dans `.foot` |

## 56. Nettoyage

`.filet`, `.porte-trait`, `.filter-crayon` supprimés (23 lignes, sélecteurs sans correspondance) ;
4 règles `:focus-visible` de l'assistant ramenées à une ; prop `serre` retiré de `Section.jsx` et des
13 appels ; `sect--fiche` retiré de `PageService.jsx`. Aucun `!important` ajouté. Exceptions
commentées dans le CSS (`.panel h3` à 24 px, rayon 26 px du rail).

**Preuve par les styles calculés** : 24 propriétés relevées sur tous les éléments des 7 pages, à 1440
et 390, avant et après (`shots-verif/styles-avant.json`, `styles-apres.json`). Le diff ne contient
que les `padding` de `section.sect`, la taille du `h1` du héros et les classes de rythme retirées.

## 57. Défaut trouvé en mesurant — corrigé

`.tib .btn-ghost` (crème sur transparent) s'appliquait aussi au bandeau clair : « Appeler le
+590 691 24 48 57 » sur `/realisations` et `/a-propos` était **crème sur crème, 1,00:1**. Restreint
à `.tib:not(.tib--clair)` ; le bouton repasse en encre (11,37:1).

## 58. Vérifications

7 pages en 200 · `scrollWidth = innerWidth` à 390 sur les 7 pages · `eslint` 0 · build vert (136
fichiers, 2 210 ko, aucun secret) · **35 blocs JSON-LD, 1 `Person`** · contrastes relevés avec
composition des transparences : deux paires marginales subsistent, antérieures à cette passe
(pastille d'étape 4,09:1, exemple de carte de prix 4,15:1), signalées dans `DECISIONS.md` §5.

---

# Marque, rythme mobile, contrastes (29/11)

## 59. La marque

`favicon.svg`, `favicon-sombre.svg`, `avatar.svg`, `favicon-32/180/192/512.png` copiés dans
`public/`. Onglets clairs : SVG moka. Onglets sombres : variante crème, déclarée dans les
`metadata` **et** par un `<link media="(prefers-color-scheme: dark)">` dans le `<head>`. Android :
192/512 ; iOS : 180 en `apple-touch-icon`. `theme-color` ajouté (crème / nuit). Aucun `manifest`
n'existait.

Vérifié en ligne : `/favicon.svg` **200 image/svg+xml (2 552 o)**, `/favicon-sombre.svg` 200,
`/favicon-32.png` **200 image/png (457 o)**, 180/192/512 200, `/avatar.svg` 200. Dans le `<head>` de
l'accueil : `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`, la variante sombre avec son
`media`, `sizes="32x32"`, `192x192`, `512x512`, `apple-touch-icon` 180, et les deux `theme-color`.

Les six anciennes icônes ne sont plus référencées : supprimées du dépôt et de `/var/www/refonte`
(elles répondaient encore en 200 et servaient l'ancienne marque — le déploiement extrait une archive,
il ne supprime rien). Contrôle : `/favicon.ico`, `/favicon-16x16.png`, `/apple-touch-icon.png`,
`/android-chrome-192x192.png` → **404**.

## 60. Avatar de l'assistant

`avatar.svg` remplace les initiales : 40 px dans l'en-tête de la fenêtre, 28 px dans les bulles,
32 px dans l'invitation, même place, même point vert. Mesuré au navigateur : image chargée
(`naturalWidth 64`), cercle 40 × 40 et 28 × 28, `.asst-en-ligne` présent. Captures :
`shots-verif/avatar-fenetre.png` et `avatar-invitation.png`. Le composant n'a plus d'état ni de repli
sur les initiales ; `.asst-avatar-initiales` supprimée. Sceau de l'en-tête du site : non touché.

## 61. Rythme mobile

`--rythme-section`: **56 px au-dessus de 700 px, 40 px en dessous** (80 px entre sections sur
téléphone). Un seul point de changement, dans le `:root` de la requête média.

| Page (390 px) | 56 px | **40 px** | Écrans |
|---|---|---|---|
| site-vitrine | 4 922 | **4 762** | 5,64 |
| boutique-en-ligne | 4 945 | **4 785** | 5,67 |
| site-de-reservation | 5 076 | **4 916** | 5,82 |

**La cible de 5,5 écrans n'est pas atteinte** : 5 intervalles entre sections ne rendent que 160 px
avec 40 px ; il faudrait 28 px (vitrine, boutique) et 13 px (réservation). Détail et options dans
`DECISIONS.md` §2.

## 62. Contrastes

| Paire | Avant | Après |
|---|---|---|
| Étiquette de palier + « Dès » (`.panel-dark`) | 4,09 | **4,66** |
| Exemple de la carte sombre (`.panel-dark .ex`) | 4,15 | **4,66** |

`--brun-haut` `#7e5446` → **`#744c3e`** (fond seulement, deux usages : `.tib`, `.panel-dark`) ;
`#dfccb7` → `var(--sur-sombre-faible)`. `.tib .label`, qui partageait le défaut, passe aussi à 4,66.
Contrôle : aucune paire texte/fond sous son seuil sur les 7 pages, aux deux largeurs.

---

# Héros de l'accueil sans aperçu de site (29/11)

## 63. Retrait

Le bloc `<Revele as="figure" className="avant-plan">` (capture `/shots/terrasigne.webp` + légende) est
retiré de `src/app/page.js`. Le fichier de capture reste : il est utilisé par la carte de réalisation du
rail et par un article de blog (`grep terrasigne.webp` → `CarteRealisation` via `realisations.js`,
`blog/site-vitrine-2026…`). `.avant-plan`, `.avant-plan img`, `.avant-plan:hover img`,
`.avant-plan figcaption` et les trois fragments de requête média sont supprimés ; il ne reste
**aucune occurrence de `avant-plan` dans `src/`**. Le commentaire de `CarteRealisation.jsx` renvoyait à
`.avant-plan:hover` : il renvoie maintenant à `.work:hover / .work-img img` (le survol du rail, intact).

`overflow: hidden` sur `.hero` servait à contenir la capture inclinée à -1,1° : supprimé avec elle — il
rograit le bas des animations d'apparition. Contrôle : `scrollWidth` inchangé, 390 = 390 sur les 7 pages.

## 64. Recompositions

- Une colonne, texte **à gauche** : `.hero` en `text-align: left`, `.hero-in` en `align-items:
  flex-start`, `.hero-cta` et `.proofs` en `justify-content: flex-start`, `.hero-wa` à gauche.
- Mesures de lecture : titre `max-width: 24ch` (795 px à 48 px, deux lignes), chapô sur `--mesure`
  (52ch), soit la même largeur que le reste du site.
- Le label retrouve son trait vertical (`.hero .label::before` n'est plus masqué) : il est de nouveau
  aligné comme les labels de section.
- Aucun objet décoratif ajouté.

## 65. Hauteurs mesurées

| | Avant | Après | Écart |
|---|---|---|---|
| Héros 1440 | 1 081 px | **568 px** | **-513** |
| Héros 390 | 879 px | **609 px** | **-270** |
| Page 1440 | 7 521 | **7 007** | -514 |
| Page 390 | 8 383 | **8 114** | -269 |

Les 513 px perdus à 1440 sont **exactement la figure retirée** (469 px + 44 px de marge) : ce n'est pas
du vide, la section suivante remonte d'autant (elle commence à 643 px au lieu de 1 156 px). Aucun trou,
donc rien à remonter. Premier écran à 1440×900 : label, nom, titre (2 lignes), les deux boutons et le lien
WhatsApp — le bouton principal finit à **529 px**, les preuves à 629 px. À 390 px : boutons à 571 px,
preuves à 694 px, liste complète, aucune marge morte (14 px de padding sous la dernière ligne).

Captures : `shots-verif/hero-sans-apercu-1440.png` et `-390.png`.

## 66. Vérifications

7 pages en 200 · `scrollWidth = innerWidth` à 390 sur les 7 pages · `eslint` 0 · build vert (136
fichiers, 2 237 ko, aucun secret) · **35 blocs JSON-LD, 1 `Person`** · plus de préchargement de
`terrasigne.webp` dans le `<head>` (il venait du `fetchPriority` de l'image retirée).

---

# Avatar de Killian, deux emplacements (29/11)

## 67. Ce qui a été posé

Quatre WebP copiés de `/opt/data/projets/avatar-killian/export/` dans `public/avatars/`, noms
conservés, **aucune retouche** : `killian-a-propos-1440.webp` (1440×1772, 40 182 o),
`-720.webp` (720×886, 15 860 o), `killian-portrait-512.webp` (512×630, 11 918 o),
`-256.webp` (256×315, 5 378 o). Dimensions vérifiées par lecture d'en-tête, conformes.

**Deux emplacements, pas trois** :
1. `/a-propos` — grande carte, colonne de 380 px à gauche du texte, `<picture>` + `srcset` 720w/1440w
   et `sizes="(max-width: 760px) 100vw, 380px"`, `width`/`height` 720×886, légende unique
   « Avatar généré d'après mes photos. » (13,44 px, `--brown-mid`) sous la carte.
2. Accueil, section `#apropos` — version crème 168 px (dans la fourchette 150-180) en tête de la
   carte de visite, `srcset` 256w/512w, `sizes="180px"`, `width`/`height` 256×315, `loading="lazy"`,
   pas de légende. Rien d'autre n'a bougé dans ce bloc.

Rien dans le héros, rien sur `/contact`, rien dans la fenêtre de l'assistant. `grep avatars/ src/` ne
renvoie que `src/app/page.js` et `src/app/a-propos/page.jsx`.

## 68. Composition de `/a-propos`

Le titre « Mon parcours » est sorti au-dessus de la grille : sans ça, la carte aurait été alignée sur
le titre et non sur le premier paragraphe. Mesure au navigateur : **carte y=554, premier paragraphe
y=554, écart 0 px**. Décalage obtenu par un token unique `--para-espace: 18px` (la valeur que
`.about-txt p.body` utilisait déjà en dur) : une constante, deux usages, pas de nombre magique.

Le portrait reste dans la colonne de 380 px ; la carte de visite existante passe sous lui
(`grid-row: 2`), dans l'ordre du DOM portrait → texte → carte, donc l'ordre visuel et l'ordre de
tabulation coïncident. `justify-self: stretch` pour qu'elle garde ses 340 px (`max-width`).

Palier ≤1080 px : une colonne, carte centrée à `min(340px, 100%)` au-dessus du texte. Palier ≤700 px :
`min(300px, 100%)`, toujours centrée — mesuré 300 × 369, x=45 (390 de large, donc centrée).

## 69. Poids et décalage de mise en page

| Page | Ce que le navigateur télécharge | Déclaré |
|---|---|---|
| `/a-propos` | 15 860 o (720w) en 1× · 40 182 o (1440w) en 2× | 720×886 |
| Accueil | 11 918 o (512w) en 1× · 5 378 o (256w) ou 11 918 o en 2× | 256×315 |

Total ajouté au projet : 73 338 o. Le plus lourd des deux pages reste sous 100 Ko dans tous les cas de
figure. `width`/`height` présents dans le HTML rendu des deux pages ; **CLS mesuré = 0** sur les deux
(PerformanceObserver `layout-shift`, 2 s après chargement, à 390 en 2×).

## 70. Écart signalé : les coins des images sont NOIRS

Les quatre WebP sont en **RGB sans canal alpha** : les angles arrondis du visuel sont remplis de noir
pur (0,0,0), ils ne sont pas transparents. Mesuré à la source : rayon du coin **78 px** sur le 1440
(soit **20,6 px de noir** à l'affichage 380) et **23 px** sur le 512 (soit **7,5 px** à l'affichage
168). Le ticket indiquait 34 px et supposait des coins transparents.

Conséquence visible : quatre encoches noires par carte, nettes à 390 comme à 1440 (capture de coin :
`shots-verif/coin-accueil-rendu.png`, zoom 5×). Non corrigé, parce que la consigne interdit à la fois
de retoucher les fichiers et d'ajouter un `border-radius` CSS. Deux sorties possibles : réexporter
avec un canal alpha, ou poser un rayon CSS **égal** à celui de l'image (20,6 px à 380, 7,5 px à 168),
ce qui masque les coins sans créer de double courbe.

## 71. La couture de fond, elle, ne se voit pas

Fond de l'image (252,245,234) contre fond de la carte au même endroit (249,243,231) : **3 niveaux
d'écart par canal**, soit ~1 % de luminance — sous le seuil de perception sur ces surfaces. La carte se
pose donc bien sans ombre ni bordure ajoutée.

## 72. Vérifications

7 pages en 200 · `/avatars/*.webp` : 200 et `image/webp` pour les quatre · `scrollWidth = innerWidth`
à 390 sur les 7 pages · `eslint` 0 · build vert (136 fichiers, 2 243 ko, aucun secret) · 35 blocs
JSON-LD, 1 `Person`.

---

# Avatar : buste détouré + tête dans l'assistant (29/11)

## 73. La version carte est annulée

`public/avatars/killian-a-propos-1440.webp`, `-720.webp`, `killian-portrait-512.webp` et
`-256.webp` sont supprimés du dépôt **et de la cible de déploiement** (le `tar` n'efface rien) :
`/avatars/killian-a-propos-720.webp` et `/avatars/killian-portrait-512.webp` répondent **404**.
`grep` de `killian-a-propos`, `killian-portrait`, `cv-avatar` dans `src/` : **aucune occurrence**.
Le portrait de la carte de visite de l'accueil est retiré (HTML et CSS `.cv-avatar`) : deux
apparitions suffisent.

## 74. Le buste, page à propos

`killian-buste-647.webp` (647x479, 24 782 o) et `-420.webp` (15 376 o), RGBA, alpha 0 a 255,
**coins réellement transparents** (premier pixel `(0,0,0,0)`).

`<img>` simple : `src` 420, `srcSet` 420w/647w, `sizes="(max-width: 760px) 100vw, 420px"`,
`width="647" height="479"`. Mesuré à 1440 : image **420 x 311**, styles calculés
`border-radius: 0px`, `box-shadow: none`, `border: 0`, `background: rgba(0,0,0,0)` — **le
détourage est le cadre**. Colonne passée de 380 à **420 px** ; alignement sur le premier paragraphe
toujours exact (image y=554, paragraphe y=554). Légende 13,44 px en `--brown-mid`, sous l'image.
A 390 : **320 x 237**, centrée (x=35, centre 195 sur 390), puis le texte.

## 75. La tête dans l'assistant

`Avatar` gagne une variante `tete` : la marque `avatar.svg` reste dans les bulles de conversation,
la tête `killian-tete-128.png` prend l'en-tête et la bulle d'invitation. `.asst-avatar--tete` retire
la pastille moka et le `border-radius` (le PNG est rond, un rayon rognerait le visage) ; le point
vert reste. Mesuré : en-tête **40 x 40**, `width`/`height` 40, image chargée (128x128 naturels),
fond transparent sur le conteneur et sur l'image, `border-radius: 0`, point `rgb(29,168,81)`.
Invitation : **32 x 32**, même source, point présent, apparue à 74 s. Favicon et marque inchangés.

Le PNG n'est transparent qu'en dehors du cercle (21 % de pixels à alpha 0) : l'intérieur du rond est
un fond crème opaque, comportement attendu d'une pastille de profil. A l'écran la tête tourne
proprement dans le rond, sans carré.

## 76. Vérifications

7 pages en 200 · buste et tête servis en **200** (`image/webp`, `image/png`), 420/64/40 aussi ·
anciennes cartes **404** · `scrollWidth = innerWidth` à 390 sur les 7 pages (`/a-propos` 3 393 px,
accueil 8 114) · `eslint` 0 · build vert (136 fichiers, 2 241 ko, aucun secret) · 35 blocs JSON-LD,
1 `Person`. Captures : `shots-verif/avatar2-apropos-1440.png`, `-390.png`,
`avatar2-assistant-entete.png`, `avatar2-assistant-invitation.png`.
