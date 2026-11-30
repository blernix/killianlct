#!/usr/bin/env bash
# Déploie l'export statique sur refonte.killian-lecrut.com (environnement de test, noindex).
# N'écrit JAMAIS dans /var/www/moi/ (site de prod killian-lecrut.com).
set -euo pipefail
cd "$(dirname "$0")/.."

TARGET="/var/www/refonte"
URL="https://refonte.killian-lecrut.com/"

[ "$TARGET" = "/var/www/refonte" ] || { echo "cible interdite : $TARGET" >&2; exit 1; }

npm run build
test -f out/index.html || { echo "build incomplet : out/index.html absent" >&2; exit 1; }

# Le dossier appartient à webapp (uid 1001) : on passe par le poseur commun,
# qui écrit via un conteneur et remet le propriétaire.
/opt/data/bin/poser-site.sh "$TARGET" ./out

code=$(curl -s -o /dev/null -w '%{http_code}' "$URL")
echo "$URL -> $code"
[ "$code" = "200" ] || exit 1
