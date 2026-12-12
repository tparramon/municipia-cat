#!/usr/bin/env bash
# Ingesta massiva en bucle, pensada per córrer sense ningú al davant.
#
#   ./scripts/ingesta-loop.sh [municipis per ronda]
#
# Cada ronda agafa els municipis més petits que encara no tenen dades, els
# sincronitza i en transcriu les pàgines del portal, regenera la web i les
# estadístiques, fa commit i push. La CI desplega el que arriba a main.
#
# Si un municipi no té portal a seu-e, queda anotat a dades/ingesta-errors.json
# i no es torna a intentar sol. Les dades ja baixades es conserven: el bucle es
# pot aturar i reprendre quan vulguis.

set -uo pipefail

ARREL="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ARREL"

RONDA="${1:-4}"
LOG="${LOG:-/tmp/municipia-loop.log}"
ERRORS="$ARREL/dades/ingesta-errors.json"

exec >>"$LOG" 2>&1
echo "== Bucle d'ingesta: $(date -u +%FT%TZ) ($RONDA per ronda)"

anota_error() {
  local ine="$1" motiu="$2"
  INE="$ine" MOTIU="$motiu" node -e '
    const fs = require("fs")
    const cami = "dades/ingesta-errors.json"
    const dades = fs.existsSync(cami) ? JSON.parse(fs.readFileSync(cami, "utf8")) : {}
    dades[process.env.INE] = { motiu: process.env.MOTIU, data: new Date().toISOString().slice(0, 10) }
    fs.writeFileSync(cami, JSON.stringify(dades, null, 2) + "\n")
  '
}

mentre_queden() {
  node scripts/cua.mjs --limit 1 | grep -q .
}

ronda=0
while mentre_queden; do
  ronda=$((ronda + 1))
  echo "-- Ronda $ronda"
  node scripts/cua.mjs --limit "$RONDA" > /tmp/municipia-cua.txt
  if [ ! -s /tmp/municipia-cua.txt ]; then break; fi

  while IFS=$'\t' read -r ine nom poblacio; do
    [ -z "${ine:-}" ] && continue
    echo "== $ine $nom ($poblacio hab.) $(date -u +%T)"

    if ! (cd ingest && .venv/bin/python -m municipia.cli sincronitza "$ine" --reintenta) >/tmp/municipia-$ine.log 2>&1; then
      echo "   sincronitza ha fallat; es continua amb el que hi hagi"
    fi
    (cd ingest && .venv/bin/python -m municipia.cli pagines "$ine") >>/tmp/municipia-$ine.log 2>&1 \
      || echo "   pagines: res (portal bloquejat o sense contingut)"

    node scripts/indexa-web.mjs >/dev/null
    node scripts/publica-text.mjs >/dev/null
    node scripts/indexa-cerca.mjs >/dev/null
    node scripts/estadistiques.mjs >/dev/null

    # Si després de tot no hi ha cap dada, el municipi no publica a seu-e.
    if ! node -e 'const m=require("./web/src/dades/index.json"); process.exit(m[process.argv[1]] ? 0 : 1)' "$ine"; then
      echo "   sense dades: s'anota i no es torna a intentar sol"
      anota_error "$ine" "Cap conjunt de dades ni pàgina del portal per a aquest ens (seu-e respon 404). Cal un portal propi o indicar-ne el codi d'ens."
    fi

    git add dades
    if ! git diff --cached --quiet; then
      git commit -q -m "dades: ingesta massiva de $nom ($ine)"
      git push -q origin main || echo "   push ha fallat (es reintentarà a la ronda seguent)"
    fi
done < /tmp/municipia-cua.txt
done

echo "== Fi del bucle: $(date -u +%FT%TZ)"
