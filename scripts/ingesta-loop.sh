#!/usr/bin/env bash
# Recopilació massiva en local, per arrencar-la quan tu vulguis i aturar-la quan
# vulguis. No instal·la res al sistema: ni dimonis, ni launchd, ni res fora
# d'aquest directori.
#
#   npm run recull                    # 3 workers, commit cada 20 min, push cada 30
#   WORKERS=4 npm run recull          # més paral·lel (si la màquina ho aguanta)
#   PUSH_MINUTOS=0 npm run recull     # push a cada commit (un commit per tanda)
#   npm run recull:atura              # atura-ho
#   npm run recull:estat              # quants municipis falten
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
# És reprensible: es pot aturar quan vulguis i en tornar a arrencar continua per
# on era, perquè l'estat viu a `dades/`. Tot el que genera (logs, pid, marques)
# va a `.ingesta/`, que no es versiona.

set -uo pipefail

ARREL="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ARREL"

WORKERS="${WORKERS:-3}"
PUBLICA_MINUTOS="${PUBLICA_MINUTOS:-20}"
PUSH_MINUTOS="${PUSH_MINUTOS:-30}"

FEINA="$ARREL/.ingesta"
LOG="${LOG:-$FEINA/ingesta.log}"
PIDFILE="$FEINA/ingesta.pid"
PRIORITARIS="$FEINA/prioritaris"
MARC_PUSH="$FEINA/ultim-push"
RESERVES="$ARREL/dades/.reserves"

mkdir -p "$FEINA"

# Una sola instància alhora: dues ingestes signifiquen dos processos escrivint
# els mateixos municipis i barallant-se pel git.
if [ -f "$PIDFILE" ] && kill -0 "$(cat "$PIDFILE" 2>/dev/null)" 2>/dev/null; then
  echo "Ja hi ha una recopilació corrent (pid $(cat "$PIDFILE"))."
  echo "Atura-la amb: npm run recull:atura"
  exit 1
fi
echo $$ >"$PIDFILE"

exec >>"$LOG" 2>&1

echo
echo "== Recopilació local: $(date -u +%FT%TZ) · $WORKERS workers · commit cada $PUBLICA_MINUTOS min"

# Que el portàtil no s'adormi mentre hi ha feina (si va amb bateria, macOS pot
# aturar-ho igualment: la feina no es perd, només s'espera).
if command -v caffeinate >/dev/null 2>&1; then
  caffeinate -i -w $$ 2>/dev/null &
fi

# Un municipi que es va quedar a mitges (la reserva hi és, però el procés ja no)
# torna a la cua el primer, sense esborrar res: les passes són idempotents i
# acaben d'omplir el que faltava.
: >"$PRIORITARIS"
if [ -d "$RESERVES" ]; then
  for reserva in "$RESERVES"/*; do
    [ -d "$reserva" ] || continue
    INE="$(basename "$reserva")" node -e '
      const directori = require("./dades/municipis.json")
      const m = directori.municipis.find((x) => x.ine === process.env.INE)
      if (m) console.log([m.ine, m.nom, m.poblacio ?? 0].join("\t"))
    ' >>"$PRIORITARIS"
    echo "-- pendent de la vegada anterior: $(basename "$reserva")"
  done
fi
rm -rf "$RESERVES"
mkdir -p "$RESERVES"

# Actualitzar la llista de prioritaris és una secció crítica: si dos workers la
# reescriuen alhora es pot quedar una línia òrfena i el bucle es bloquejaria.
bloca_prioritaris() {
  local intents=0
  until mkdir "$FEINA/prioritaris.lock" 2>/dev/null; do
    intents=$((intents + 1))
    [ "$intents" -gt 50 ] && return 1
    sleep 0.2
  done
}

desbloca_prioritaris() {
  rmdir "$FEINA/prioritaris.lock" 2>/dev/null
}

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
    const fs = require("fs")
    const { existsSync } = fs
    const directori = require("./dades/municipis.json")
    const m = directori.municipis.find((x) => x.ine === process.argv[1])
    if (!m) process.exit(1)
    const slug = m.nom.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    for (const t of fs.readdirSync("dades", { withFileTypes: true })) {
      if (!t.isDirectory() || t.name.startsWith(".")) continue
      if (existsSync(`dades/${t.name}/${slug}/_index.json`)) process.exit(0)
    }
    process.exit(1)
  ' "$1"
}

ingereix() {
  local ine="$1" nom="$2" poblacio="$3" worker="$4"
  echo "== $ine $nom ($poblacio hab.) $(date -u +%FT%T) [worker $worker]"

  if ! (cd ingest && .venv/bin/python -m municipia.cli sincronitza "$ine" --reintenta) >"$FEINA/$ine.log" 2>&1; then
    echo "   sincronitza ha fallat; es continua amb el que hi hagi"
  fi
  (cd ingest && .venv/bin/python -m municipia.cli pagines "$ine") >>"$FEINA/$ine.log" 2>&1 \
    || echo "   pagines: res (portal bloquejat o sense contingut)"

  # La reserva es treu sempre en acabar: si en queda una, vol dir que el procés
  # va morir a mitges i el municipi es reprendrà el pròxim cop.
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
    local llista
    # Primer el que va quedar a mitges, després la cua normal.
    if [ -s "$PRIORITARIS" ]; then
      llista="$(cat "$PRIORITARIS")"
    else
      llista="$(node scripts/cua.mjs --limit 60)"
    fi

    while IFS=$'\t' read -r ine nom poblacio; do
      [ -z "${ine:-}" ] && continue
      if mkdir "$RESERVES/$ine" 2>/dev/null; then
        if [ -s "$PRIORITARIS" ] && bloca_prioritaris; then
          awk -F'\t' -v i="$ine" '$1 != i' "$PRIORITARIS" >"$FEINA/prioritaris.$$" 2>/dev/null
          mv "$FEINA/prioritaris.$$" "$PRIORITARIS"
          desbloca_prioritaris
        fi
        triat="$ine"$'\t'"$nom"$'\t'"$poblacio"
        break
      fi
    done <<<"$llista"

    if [ -z "$triat" ]; then
      # Potser tot el que queda ja l'ha agafat un altre worker.
      sleep 120
      continue
    fi

    IFS=$'\t' read -r ine nom poblacio <<<"$triat"
    ingereix "$ine" "$nom" "$poblacio" "$id"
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

  # dades/<tipus>/<municipi>/... : el tercer tros és el municipi.
  local quants
  quants=$(git diff --cached --name-only | awk -F/ 'NF>2 {print $3}' | sort -u | wc -l | tr -d ' ')
  git commit -q -m "dades: recopilació local ($quants municipis, $(date -u +%FT%TZ))" || return

  local ara ultim
  ara=$(date +%s)
  ultim=$(cat "$MARC_PUSH" 2>/dev/null || echo 0)
  if [ "$PUSH_MINUTOS" -eq 0 ] || [ $((ara - ultim)) -ge $((PUSH_MINUTOS * 60)) ]; then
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

# En aturar-se (Ctrl-C o `npm run recull:atura`) no es deixa res penjat: els
# workers moren, l'ingest en curs queda com a reserva i es reprèn al pròxim cop.
atura() {
  trap - INT TERM
  pkill -P $$ 2>/dev/null
  pkill -f "municipia.cli" 2>/dev/null
  sleep 1
  rm -f "$PIDFILE"
  echo "== Aturat: $(date -u +%FT%TZ)"
  exit 0
}
trap atura INT TERM

publicador &
pids=()
for i in $(seq 1 "$WORKERS"); do
  worker "$i" &
  pids+=($!)
done

wait "${pids[@]}"
