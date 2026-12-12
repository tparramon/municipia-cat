#!/usr/bin/env bash
# Atura la recopilació local engegada amb `npm run recull`.
#
# Envia el senyal al procés principal, que baixa els workers i deixa l'estat a
# `dades/`. Si algun ingest queda a mitges, la propera arrencada el reprèn.

set -uo pipefail

ARREL="$(cd "$(dirname "$0")/.." && pwd)"
PIDFILE="$ARREL/.ingesta/ingesta.pid"

if [ ! -f "$PIDFILE" ]; then
  echo "No hi ha cap recopilació corrent."
  exit 0
fi

PID="$(cat "$PIDFILE" 2>/dev/null)"
if [ -z "$PID" ] || ! kill -0 "$PID" 2>/dev/null; then
  echo "El procés $PID ja no hi és; es neteja la marca."
  rm -f "$PIDFILE"
  exit 0
fi

kill -TERM "$PID" 2>/dev/null
for _ in $(seq 1 20); do
  kill -0 "$PID" 2>/dev/null || break
  sleep 1
done
pkill -f "municipia.cli" 2>/dev/null
rm -f "$PIDFILE"
echo "Recopilació aturada (pid $PID)."
