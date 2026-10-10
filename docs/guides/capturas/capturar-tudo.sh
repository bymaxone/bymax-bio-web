#!/usr/bin/env bash
# Captura as telas dos guias nos três idiomas, só com Tirzepatida, e as publica em
# apps/landing/public/assets/guides/<idioma>/. Pré-requisitos: simulador ligado, o Metro do
# app (o commit 23c7b5e6 do bymax-bio-mobile) rodando e o app de desenvolvimento instalado.
# Uso: ./capturar-tudo.sh [UDID]
set -euo pipefail
UDID="${1:-187030E9-854F-4B53-9FC7-9915CDA8EB45}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
OUT="$(mktemp -d)"
# O seed usa o relógio real (telas.md, regra 1): a leva inteira tem de sair no mesmo dia.
DAY="$(date +%F)"
mesmo_dia() { [ "$(date +%F)" = "$DAY" ] || { echo "a data mudou durante a leva; recomece" >&2; exit 1; }; }
for LOCALE in pt-BR en es; do
  mesmo_dia
  "$HERE/preparar.sh" "$LOCALE" "$UDID"
  for flow in b1-home-metrics b2-progress-export b3-logging b4-settings b4b-settings b6-extras; do
    "$HERE/rodar.sh" "$LOCALE" "$flow.yaml" "$OUT/$LOCALE" "$UDID"
  done
  mesmo_dia
  node "$HERE/publicar.mjs" "$LOCALE" "$OUT/$LOCALE"
done
echo "capturas em $OUT"
