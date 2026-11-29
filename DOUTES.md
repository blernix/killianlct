# DOUTES — ce qui reste à trancher

Mis à jour le 29/11/2026, après vérification dans le code et sur le site en ligne.
Ce qui est listé ici n'est **pas** fait : soit ça attend une décision de Killian,
soit c'est un fait à confirmer (je ne l'invente pas).

## 1. Faits à confirmer (à ne pas publier sans vérification)

- **Parcours sur /a-propos** : la page raconte « études de psychologie, puis Covid,
  réorientation vers l'informatique, puis développement web, puis Ti-Boutik ».
  C'est écrit, ce n'est pas vérifié par Killian. À confirmer mot pour mot.
- **Photo** : aucun emplacement réservé. L'avatar généré sert de portrait sur
  /a-propos (légende « Avatar généré d'après mes photos »).
- **Abonnement 150 €/an** : s'applique-t-il aux clients déjà en ligne (Cindy,
  Mimosa, Univers Clean…) ou seulement aux nouveaux ? La page ne le dit pas.
- **Livraison du formulaire** : plus aucune trace d'EmailJS dans le code (remplacé
  par `/api/contact` via Brevo), mais aucun envoi réel n'a été confirmé de bout
  en bout par Killian.

## 2. Décisions en attente

- **Positionnement Ti-Boutik** face à la grille des offres : « si le budget ne
  suit pas » ? Killian n'a pas tranché.
- **Taille des titres de section** : 43 px en Gloock. Proposé de descendre à 37.
- **Mogra** : écartée au profit de Gloock + Bricolage Grotesque.

## 3. Avant la mise en production sur killian-lecrut.com

- **Mentions légales** : affichent encore « N° TVA : FR80922893169 ». Si Killian
  est en franchise en base, la mention doit devenir « TVA non applicable,
  article 293 B du CGI ».
- **Redirections 301** : `redirects.conf` (11 URL) est prêt mais pas branché dans
  nginx.
- **Page de travail `/polices`** : à supprimer de l'export.
