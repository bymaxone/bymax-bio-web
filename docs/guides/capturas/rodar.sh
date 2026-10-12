#!/usr/bin/env bash
# Roda um roteiro com os rótulos do idioma, sem refazer o seed (depois de ./preparar.sh).
# Uso: ./rodar.sh <pt-BR|en|es> <roteiro.yaml> <pasta-de-saída> [UDID]
set -euo pipefail
LOCALE="${1:?locale}"; FLOW="${2:?roteiro}"; OUTDIR="${3:?pasta de saída}"
UDID="${4:-187030E9-854F-4B53-9FC7-9915CDA8EB45}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ARGS=(-e LOCALE="$LOCALE")
while IFS='=' read -r key value; do
  [[ -z "$key" || "$key" == \#* ]] && continue
  ARGS+=(-e "$key=$value")
done < "$HERE/locales/$LOCALE.env"
TMP="$(mktemp -d)"
cp -R "$HERE/flows/." "$TMP/"
cp "$TMP/common/start-sem-seed.yaml" "$TMP/common/start.yaml"
cd "$TMP"
"${MAESTRO:-$HOME/.maestro/bin/maestro}" --device "$UDID" test "${ARGS[@]}" --test-output-dir "$OUTDIR" "$FLOW"
