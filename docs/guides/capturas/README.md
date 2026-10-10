# Roteiros de captura das telas do app

Roteiros [Maestro](https://maestro.dev) que recriam as capturas listadas em [`../telas.md`](../telas.md)
no simulador do iPhone, com dados fictícios do seed de desenvolvimento do `bymax-bio-mobile`.

## Pré-requisitos (máquina com Xcode 27)

- iPhone 17 ligado no simulador (`xcrun simctl list devices booted`). O Xcode 27 desta máquina não
  traz o `Simulator.app`; o simulador roda sem janela e isso basta.
- Build de desenvolvimento do app instalado. Se o dev client estiver desatualizado:
  ```bash
  xcodebuild -workspace ios/BymaxBio.xcworkspace -scheme BymaxBio -configuration Debug \
    -sdk iphonesimulator -destination id=<UDID> -derivedDataPath ios/build \
    IPHONEOS_DEPLOYMENT_TARGET=18.0 build
  xcrun simctl install <UDID> ios/build/Build/Products/Debug-iphonesimulator/BymaxBio.app
  ```
  (no repo do mobile; o override só vale para o build local de simulador)
- Metro rodando: `corepack pnpm@11.24.0 -C <repo-mobile> exec expo start`.
- Barra de status e botão flutuante do dev client:
  ```bash
  xcrun simctl status_bar <UDID> override --time 11:11 --dataNetwork wifi --wifiMode active \
    --wifiBars 3 --cellularMode active --cellularBars 4 --operatorName "" \
    --batteryState discharging --batteryLevel 100
  xcrun simctl spawn <UDID> defaults write one.bymax.bio EXDevMenuShowFloatingActionButton -bool NO
  ```
- Java para o Maestro: o `openjdk@17` do Homebrew (keg-only, não aparece no `java_home`).
- **Atividade estimada ligada** (Ajustes › Ferramentas) antes de `b2`, `b6` e das capturas do card no Início: o
  `featureRichUser` não liga o recurso, que vem desligado. O `b6` para com uma asserção nomeada quando ele está
  desligado.

## Rodar

```bash
export JAVA_HOME=$(brew --prefix openjdk@17)/libexec/openjdk.jdk/Contents/Home
cd docs/guides/capturas/flows
ARGS=(-e SCENARIO=featureRichUser -e LOCALE=pt-BR -e NOW=1791382260000)
# rótulos do idioma (os roteiros tocam por texto onde o app não expõe testID)
while IFS='=' read -r k v; do [[ -z "$k" || "$k" == \#* ]] || ARGS+=(-e "$k=$v"); done < ../locales/pt-BR.env
~/.maestro/bin/maestro --device <UDID> test "${ARGS[@]}" \
  --test-output-dir <pasta-de-saida> b1-home-metrics.yaml
```

Os rótulos de cada idioma (`T_*`) ficam em [`locales/`](locales/) (`pt-BR.env`, `en.env`, `es.env`),
extraídos do bundle do app em `23c7b5e6`. Para en ou es, troque `LOCALE` e o arquivo `.env`.
| Roteiro                 | Cenário           | Telas                                                    |
| ----------------------- | ----------------- | -------------------------------------------------------- |
| `b1-home-metrics.yaml`  | `featureRichUser` | 10–12, 20–23b                                            |
| `b2-progress-export.yaml` | `featureRichUser` | 30–39 (a metodologia, `30m`, fica no `b6`)             |
| `b3-logging.yaml`       | `featureRichUser` | 70–80                                                    |
| `b4-settings.yaml`      | `featureRichUser` | 50–51, 57, 44–46                                         |
| `b4b-settings.yaml`     | `featureRichUser` | 43, 40–42b, 47–48, 52–56, 58–60                 |
| `b5-cycle.yaml`         | `cycleEnabled`    | 90–96                                                    |
| `b6-extras.yaml`        | `featureRichUser` | 30m (metodologia), 79 (cintura)                          |

Cada roteiro começa em `common/start.yaml`: fecha o app, reconecta o dev client ao Metro e aplica o
seed por deep link (`/_dev/seed?scenario=…&locale=…&now=…`), que aceita idioma e relógio fixo — o
seed por toque força pt-BR e relógio real. Antes de cada captura o roteiro espera um elemento da tela
e um intervalo curto (`common/settle.yaml`), porque a troca de rota é assíncrona.

## Limites

- Os toques por **texto** usam as variáveis `T_*` (`locales/<idioma>.env`), com os rótulos de cada idioma
  no app `23c7b5e6`; se o app mudar um rótulo, o `.env` precisa acompanhar.
- Os roteiros refazem o seed, e o cenário `featureRichUser` traz outro medicamento (regra 7 de `telas.md`);
  a preparação só com Tirzepatida ainda não faz parte destes roteiros (fase GP1.1).
- No Maestro 2.10, `takeScreenshot` só grava dentro de `--test-output-dir`; use nomes relativos.
- O Maestro grava imagens de depuração (`step-*.png`) junto das capturas; apague antes de usar.
