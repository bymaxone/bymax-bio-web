#!/usr/bin/env bash
# Prepara o simulador para as capturas publicadas (regra 7 de telas.md: só Tirzepatida).
# Uso: ./preparar.sh <pt-BR|en|es> [UDID]
# 1. põe o idioma do sistema no locale pedido (sobrevive ao reinício do app);
# 2. aplica o cenário featureRichUser sem relógio fixo (o relógio fixo some no reinício);
# 3. apaga o BPC-157 e as linhas ligadas a ele direto no SQLite do app;
# 4. reinicia o app, que relê o banco já sem o BPC-157;
# 5. liga a atividade estimada.
# Depois, rode os roteiros com ./rodar.sh <locale> <roteiro> (SEED=no).
set -euo pipefail
LOCALE="${1:?locale: pt-BR, en ou es}"
UDID="${2:-187030E9-854F-4B53-9FC7-9915CDA8EB45}"
HERE="$(cd "$(dirname "$0")" && pwd)"
case "$LOCALE" in pt-BR) APPLE=pt_BR ;; en) APPLE=en_US ;; es) APPLE=es_ES ;; *) echo "locale inválido" >&2; exit 1 ;; esac
xcrun simctl spawn "$UDID" defaults write -g AppleLanguages -array "$LOCALE"
xcrun simctl spawn "$UDID" defaults write -g AppleLocale "$APPLE"
MAESTRO="${MAESTRO:-$HOME/.maestro/bin/maestro}"
OUT="$(mktemp -d)"
"$MAESTRO" --device "$UDID" test -e LOCALE="$LOCALE" --test-output-dir "$OUT" "$HERE/flows/common/seed-real-clock.yaml"
DB="$(xcrun simctl get_app_container "$UDID" one.bymax.bio data)/Documents/SQLite/bymax-bio.db"
B="$(sqlite3 "$DB" "select id from user_medications where catalog_id='bpc157'")"
if [ -n "$B" ]; then
  sqlite3 "$DB" "begin;
    delete from side_effect_logs where user_medication_id='$B'
      or application_id in (select id from applications where user_medication_id='$B');
    delete from reminders where user_medication_id='$B';
    delete from applications where user_medication_id='$B';
    delete from user_medications where id='$B';
    commit;"
fi
echo "medicamentos: $(sqlite3 "$DB" "select group_concat(catalog_id) from user_medications")"
"$MAESTRO" --device "$UDID" test --test-output-dir "$OUT" "$HERE/flows/common/start-sem-seed.yaml"
# 5. liga a atividade estimada, que vem desligada na instalação (os guias mostram o medidor)
"$HERE/rodar.sh" "$LOCALE" ligar-atividade.yaml "$OUT" "$UDID"
