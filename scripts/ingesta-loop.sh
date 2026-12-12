#!/usr/bin/env bash
# Ingesta massiva en local, pensada per córrer tot un cap de setmana sense ningú
# al davant.
#
#   ./scripts/ingesta-loop.sh            # 3 workers, publica cada 20 min
#   WORKERS=4 ./scripts/ingesta-loop.sh  # més paral·lel (si la màquina ho aguanta)
#
# Per què en local i no a GitHub: la primera passada són ~800 municipis i el
# portal deixa llegir des d'una IP de casa sense problemes. Els runners poden
# fer-ho, però per a un escombrat llarg el portàtil és més barat, no té el
# límit de 6 hores per job i no depèn del proxy. El núvol queda per a tandes
# puntuals (`ingesta-nuvol.yml`) i per desplegar.
#
# Com funciona:
#   - N workers agafen municipis de la cua (`scripts/cua.mjs`) reservant-los amb
#     un `mkdir` atòmic, així no es trepitgen.
#   - Cada municipi: `sincronitza` (datasets de l'AOC) + `pagines` (portal).
#   - Un publicador, cada PUBLICA_MINUTOS, regenera els derivats, fa commit i
#     (com a molt cada PUSH_MINUTOS) push. La CI desplega el que arriba a main.
#   - Si un municipi no té res publicat, s'anota a `dades/ingesta-errors.json` i
#     no es torna a intentar sol.
#
# És reprensible: es pot aturar quan vulguis (`pkill -f ingesta-loop.sh`) i en
# tornar a arrencar continua per on era, perquè l'estat viu a `dades/`.

set -uo pipefail

ARREL="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ARREL"

WORKERS="${WORKERS:-3}"
PUBLICA_MINUTOS="${PUBLICA_MINUTOS:-20}"
PUSH_MINUTOS="${PUSH_MINUTOS:-30}"
LOG="${LOG:-$HOME/Library/Logs/municipia/ingesta.log}"
RESERVES="$ARREL/dades/.reserves"
ERRORS="$ARREL/dades/ingesta-errors.json"
MARC_PUSH="${TMPDIR:-/tmp}/municipia-ultim-push"

mkdir -p "$(dirname "$LOG")"

# Una sola instancia alhora: dues ingestes signifiquen dos processos escrivint
# els mateixos municipis i barallant-se pel git.
PIDFILE="${TMPDIR:-/tmp}/municipia-ingesta.pid"
if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE" 2>/dev/null)" 2>/dev/null; then
  echo "Ja hi ha una ingesta corrent (pid $(cat "$PIDFILE"))."
  exit 0
fi
echo $$ >"$PIDFILE"
trap 'rm -f "$PIDFILE"' EXIT

# Una reserva que ha quedat d'una execucio anterior vol dir que aquell municipi
# es va quedar a mitges (si hagues acabat, la reserva s'hauria tret). Esborrar
# les seves carpetes el torna a posar a la cua net: mitja ingesta no es desa.
neteja_incomplet() {
  INE="$1" node -e '
    const fs = require("fs"), path = require("path")
    const directori = JSON.parse(fs.readFileSync("dades/municipis.json", "utf8"))
    const m = directori.municipis.find((x) => x.ine === process.env.INE)
    if (!m) process.exit(0)
    const slug = m.nom.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    for (const t of fs.readdirSync("dades", { withFileTypes: true })) {
      if (!t.isDirectory() || t.name.startsWith(".")) continue
      const cami = path.join("dades", t.name, slug)
      if (fs.existsSync(cami)) fs.rmSync(cami, { recursive: true, force: true })
    }
  '
}

if [ -d "$RESERVES" ]; then
  for reserva in "$RESERVES"/*; do
    [ -d "$reserva" ] || continue
    echo "-- municipi a mitges: $(basename "$reserva") (es torna a fer)"
    neteja_incomplet "$(basename "$reserva")"
  done
fi
rm -rf "$RESERVES"
mkdir -p "$RESERVES"

exec >>"$LOG" 2>&1

echo
echo "== Ingesta local: $(date -u +%FT%TZ) · $WORKERS workers · publica cada $PUBLICA_MINUTOS min"

# Que el portàtil no s'adormi mentre hi ha feina (si va amb bateria, macOS pot
# aturar-ho igualment: la feina no es perd, només s'espera).
if command -v caffeinate >/dev/null 2>&1; then
  caffeinate -i -w $$ 2>/dev/null &
fi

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

# Un municipi compta com a ingerit quan té alguna carpeta a dades/.
te_dades() {
  node -e '
    const { existsSync } = require("fs")
    const ine = process.argv[1]
    const directori = require("./dades/municipis.json")
    const m = directori.municipis.find((x) => x.ine === ine)
    if (!m) process.exit(1)
    const slug = m.nom.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    const tipus = require("fs").readdirSync("dades", { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    for (const t of tipus) {
      if (existsSync(`dades/${t.name}/${slug}/_index.json`)) process.exit(0)
    }
    process.exit(1)
  ' "$1"
}

ingereix() {
  local ine="$1" nom="$2" poblacio="$3"
  echo "== $ine $nom ($poblacio hab.) $(date -u +%FT%T) [worker $4]"

  if ! (cd ingest && .venv/bin/python -m municipia.cli sincronitza "$ine" --reintenta) >"/tmp/municipia-$ine.log" 2>&1; then
    echo "   sincronitza ha fallat; es continua amb el que hi hagi"
  fi
  (cd ingest && .venv/bin/python -m municipia.cli pagines "$ine") >>"/tmp/municipia-$ine.log" 2>&1 \
    || echo "   pagines: res (portal bloquejat o sense contingut)"

  # La reserva es treu sempre en acabar: si en queda una, vol dir que el
  # proces va morir a mitges.
  rmdir "$RESERVES/$ine" 2>/dev/null

  if te_dades "$ine"; then
    echo "   fet $(date -u +%FT%T)"
  else
    echo "   sense dades: s'anota i no es torna a intentar sol"
    anota_error "$ine" "Cap conjunt de dades ni pàgina del portal per a aquest ens (seu-e respon 404). Cal un portal propi o indicar-ne el codi d'ens."
  fi
}

worker() {
  local id="$1"
  while true; do
    local triat=""
    while IFS=$'\t' read -r ine nom poblacio; do
      [ -z "${ine:-}" ] && continue
      if mkdir "$RESERVES/$ine" 2>/dev/null; then
        triat="$ine"$'\t'"$nom"$'\t'"$poblacio"
        break
      fi
    done < <(node scripts/cua.mjs --limit 60)

    if [ -z "$triat" ]; then
      # Potser tot el que queda ja l'ha agafat un altre worker.
      sleep 120
      continue
    fi

    IFS=$'\t' read -r ine nom poblacio <<<"$triat"
    ingereix "$ine" "$nom" "$poblacio" "$id"
    # Es deixa la reserva: el municipi ja no és pendent perquè té dades (o
    # perquè ha quedat anotat com a sense portal).
  done
}

publica() {
  node scripts/indexa-web.mjs >/dev/null 2>&1
  node scripts/publica-text.mjs >/dev/null 2>&1
  node scripts/indexa-cerca.mjs >/dev/null 2>&1
  node scripts/estadistiques.mjs >/dev/null 2>&1

  git add dades >/dev/null 2>&1
  if git diff --cached --quiet 2>/dev/null; then
    return
  fi
  local quants
  # dades/<tipus>/<municipi>/... : el tercer tros es el municipi.
  quants=$(git diff --cached --name-only | awk -F/ 'NF>2 {print $3}' | sort -u | wc -l | tr -d ' ')
  git commit -q -m "dades: ingesta massiva local ($quants municipis, $(date -u +%FT%TZ))" || return

  local ara ultim
  ara=$(date +%s)
  ultim=$(cat "$MARC_PUSH" 2>/dev/null || echo 0)
  if [ $((ara - ultim)) -ge $((PUSH_MINUTOS * 60)) ]; then
    if git push -q origin main 2>/dev/null; then
      echo "$ara" >"$MARC_PUSH"
      echo "-- push fet $(date -u +%FT%TZ)"
    else
      echo "-- push ha fallat; es reintentarà"
    fi
  fi
}

publicador() {
  while true; do
    sleep $((PUBLICA_MINUTOS * 60))
    publica
  done
}

publicador &
PUB=$!

trap 'kill $PUB 2>/dev/null; echo "== Aturat: $(date -u +%FT%TZ)"; exit 0' INT TERM

pids=()
for i in $(seq 1 "$WORKERS"); do
  worker "$i" &
  pids+=($!)
done

wait "${pids[@]}"
