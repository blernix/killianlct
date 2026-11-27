# API de contact

Un seul endpoint dynamique : `POST /api/contact`. Le site reste un export statique.

- Service : `refonte-api` (systemd), utilisateur système dédié, écoute sur `127.0.0.1:4311`.
- Secrets : `/etc/refonte-api/brevo.env` (`BREVO_API_KEY`, `CONTACT_TO`, `CONTACT_FROM_EMAIL`,
  `CONTACT_FROM_NAME`, `HTTP_PORT`), mode 640 `root:refonte-api`. **Jamais dans le dépôt.**
- nginx : `deploy/nginx-api.conf` (location exacte `/api/contact`, proxy vers 4311).
- Envoi : Brevo `/v3/smtp/email`, expéditeur sur le domaine vérifié `killian-lecrut.com`,
  `replyTo` = adresse du visiteur.

Codes de réponse : `201` envoyé · `202` accepté sans envoi (piège ou délai trop court) ·
`400` validation (`fields`) · `413` corps trop gros · `429` trop de messages (5 / 10 min / IP) ·
`502` Brevo en échec.

Installation : `deploy/refonte-api.service` → `/etc/systemd/system/`, code → `/opt/refonte-api/`,
puis `systemctl daemon-reload && systemctl enable --now refonte-api`.
