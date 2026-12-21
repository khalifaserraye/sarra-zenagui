#!/usr/bin/env bash
# Met en ligne (ou met à jour) le portfolio sur le serveur Oracle.
# Usage, depuis le dossier portfolio :
#   deploy/oracle/deployer.sh opc@141.253.99.12 <chemin-de-la-clé-ssh>
# Facultatif : SITE_URL=https://mon-domaine.fr deploy/oracle/deployer.sh …
set -euo pipefail

HOTE="${1:?Hôte SSH attendu, ex. opc@141.253.99.12}"
CLE="${2:?Chemin de la clé SSH attendu}"
URL="${SITE_URL:-https://sarra-zenagui.serrai.fr}"
DOSSIER=/home/opc/portfolio-sarra
SITES=/home/opc/neolinho/deploy/sites
CADDY=neolinho-caddy-1
ICI="$(cd "$(dirname "$0")" && pwd)"
RACINE="$(cd "$ICI/../.." && pwd)"
SSH="ssh -i $CLE -o BatchMode=yes"

echo "1/4 Construction du site pour $URL"
(cd "$RACINE" && NEXT_PUBLIC_SITE_URL="$URL" npm run build)

echo "2/4 Envoi des fichiers"
$SSH "$HOTE" "mkdir -p $DOSSIER/site"
rsync -az -e "$SSH" "$ICI/docker-compose.yml" "$ICI/serveur-statique.Caddyfile" "$HOTE:$DOSSIER/"
rsync -az --delete -e "$SSH" "$RACINE/out/" "$HOTE:$DOSSIER/site/"

echo "3/4 Conteneur du site (172.17.0.1:8098)"
$SSH "$HOTE" "cd $DOSSIER && docker compose up -d"

echo "4/4 Caddy partagé : validation puis rechargement (jamais de redémarrage)"
rsync -az -e "$SSH" "$ICI/portfolio-sarra.caddy" "$HOTE:$SITES/portfolio-sarra.caddy"
$SSH "$HOTE" "
  if docker exec $CADDY caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; then
    docker exec $CADDY caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
  else
    rm -f $SITES/portfolio-sarra.caddy
    echo 'Configuration Caddy invalide : fichier retiré, les autres sites ne sont pas touchés.' >&2
    exit 1
  fi"

echo "En ligne : $URL"
