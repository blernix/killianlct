# DOUTES — ce que je n'ai pas pu trancher

Une ligne par point, avec la question à poser. Rien ici n'est inventé sans le
dire : ce qui suit est soit absent, soit repris d'une source que je te signale.

1. **À propos — texte de parcours** : le brief dit de ne pas l'inventer. La page
   affiche `[À COMPLÉTER PAR KILLIAN]` à l'endroit du parcours. À écrire : années
   de dev, formation (OpenClassrooms ?), ce qui t'a amené à coder, ce que tu
   refuses de faire.
2. **Photo de Killian** : le brief dit « photo fournie plus tard ». Aucun
   emplacement n'est réservé sur /a-propos (pas de trou visuel). Dis-moi si tu en
   veux une, et où.
3. **Délais annoncés** : « vitrine livrée en 3 semaines » (héros) et « 6 à 10
   semaines pour une boutique » (FAQ) viennent de la maquette validée, pas du
   brief. Ce sont des engagements écrits : confirme-tu ces délais ?
4. **Adresse légale** : les mentions légales du site actuel portent « Cesson,
   France » alors que le positionnement est « Guadeloupe ». J'ai repris Cesson
   (fait vérifiable) et affiché Guadeloupe partout ailleurs. Laquelle doit
   figurer en pied de page ?
5. **WhatsApp** : le lien `wa.me` est construit sur le seul numéro connu
   (06 41 97 03 83). Est-ce le bon numéro WhatsApp ?
6. **Formation 2 h** : présentée comme option, sans prix (le brief ne le donne
   pas). Prix à ajouter ou mention à retirer ?
7. **Tarif Ti-Boutik** : « 39 €/mois sans engagement, 0 % de commission, 0 €
   pour créer » vient du brief. Toujours le tarif public ?
8. **Abonnement 150 €/an** : s'applique-t-il aux clients déjà en ligne (Cindy,
   Mimosa, etc.) ou seulement aux nouveaux ? La page ne le dit pas.
9. **TVA** : les mentions légales actuelles indiquent « TVA FR80922893169 ». Si
   tu es en franchise en base, la mention doit dire « TVA non applicable, art.
   293 B du CGI ». À vérifier avant la prod.
10. **Éventail de polaroïds** : la maquette validée (`variante-c.html`) en
    contient un dans le héros, le brief l'interdit explicitement. J'ai suivi le
    brief : le héros montre une seule capture (Terrasigne), à plat.
11. **« 6 sites en ligne »** : vérifié le 27/11, les six URL répondent 200. À
    revérifier avant la mise en prod, une seule adresse morte invaliderait la
    phrase.
12. **Blog** : trois articles réécrits, titres changés, slugs conservés sauf
    `agence-web-vs-freelance-comment-choisir` (301 vers /a-propos, comme demandé).
    Les anciens contenus sont perdus (ils étaient en ligne). Tu confirmes ?
13. **Sitemap** : `lastModified` = date du build, `changeFrequency` et priorités
    choisis par défaut (accueil mensuel, pages annuelles). Ajustables.
14. **Liens sociaux** : LinkedIn et Malt viennent du site actuel. Le lien Fiverr
    qui y figurait n'a pas été repris (pas dans le brief, et il ne correspond
    plus au positionnement).
15. **Analytics** : Umami conservé (mesure sans cookie), session replay retiré.
    Aucune trace de Google Analytics dans le build (vérifié). Si tu veux un
    bandeau de consentement plus tard, c'est le replay qu'il faudra rouvrir, pas
    la mesure.
16. **redirects.conf** : les 11 règles sont prêtes mais **non appliquées** (elles
    le seront au basculement nginx). Tant qu'elles ne le sont pas, les anciennes
    URL renverront 404 sur la nouvelle version.
17. **Formulaire** : l'envoi réel n'a pas été testé (pas de GO). Les clés
    EmailJS sont celles du `.env`, template et variables inchangés. Le premier
    envoi de contrôle (`[TEST REFONTE]`) reste à faire avec ton accord.
18. **Adresse du `Person` (JSON-LD)** : je mets la région (Guadeloupe) et le
    pays, pas de localité, parce que l'adresse légale (Cesson) n'est pas en
    Guadeloupe et qu'annoncer une ville fausse serait pire. Si tu veux une
    localité dans le balisage, dis-moi laquelle.
19. **« Comparer les offres »** du sous-menu pointe vers l'ancre `/#offres` : il
    n'existe pas de page de comparatif. Si tu en veux une (tableau des trois
    offres côte à côte), c'est une page de plus à écrire.
20. **FAQ des pages d'offre** : il n'y en a pas, donc pas de `FAQPage` dessus.
    Ajouter 3 questions par offre obligerait à écrire du contenu : à décider.
