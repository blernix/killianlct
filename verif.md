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

