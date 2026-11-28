# API de contact

Un seul endpoint dynamique : `POST /api/contact`. Le site reste un export statique.

- Service : `api-email` (systemd), utilisateur système dédié, écoute sur `127.0.0.1:4311`.
- Secrets : `/etc/api-email/api.env` (`BREVO_API_KEY`, `CONTACT_TO`, `CONTACT_FROM_EMAIL`,
  `CONTACT_FROM_NAME`, `HTTP_PORT`), mode 640 `root:api-email`. **Jamais dans le dépôt.**
- nginx : `deploy/nginx-api.conf` (location exacte `/api/contact`, proxy vers 4311).
- Envoi : Brevo `/v3/smtp/email`, expéditeur sur le domaine vérifié `killian-lecrut.com`,
  `replyTo` = adresse du visiteur.

Codes de réponse : `201` envoyé · `202` accepté sans envoi (piège ou délai trop court) ·
`400` validation (`fields`) · `413` corps trop gros · `429` trop de messages (5 / 10 min / IP) ·
`502` Brevo en échec.

Installation : `deploy/api-email.service` → `/etc/systemd/system/`, code → `/opt/api-email/`,
puis `systemctl daemon-reload && systemctl enable --now api-email`.

## Assistant du site — `POST /api/chat`

Corps : `{ session: "<uuid>", message: "<texte>" }`. Réponse : `{ ok, reply, turnsLeft, recapSent }`.

- Modèle `deepseek-flash` **avec `thinking: {type:'disabled'}`** — sans ça le modèle consomme son budget
  en raisonnement interne et renvoie des réponses tronquées ou vides (mesuré : 158 tokens de raisonnement
  sur 224 de sortie).
- Aucun outil, aucune recherche web, aucun accès au serveur : le modèle ne voit que le prompt système figé
  et l'historique de la conversation.
- Garde-fous : 600 caractères par message, 12 messages par conversation, 40 messages/h et 8 conversations/j
  par IP, 600 messages/j au total, session liée à l'IP et expirée à 45 min. Le visiteur ne peut pas forger
  un bloc `[[RECAP]]` (nettoyé à l'entrée).
- Récapitulatif : quand le modèle a nom + email + besoin, il produit un bloc `[[RECAP]]{json}[[/RECAP]]`,
  retiré de la réponse affichée, transformé en email (Brevo) **et** message Telegram à Killian.
  Une seule fois par conversation.
- Clés dans `/etc/api-email/api.env` (`DEEPSEEK_API_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`).
