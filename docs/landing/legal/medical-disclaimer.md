# Medical Disclaimer — Bymax Bio

Texto canônico do **disclaimer médico obrigatório**. Aparece em três pontos de contato:

1. **Onboarding** — etapa 4/7, não pulável, checkbox obrigatório antes de prosseguir
2. **Tela de adição de medicamento** — micro-disclaimer abaixo do campo de dose
3. **Ajustes → Privacidade** — link "Disclaimer médico" que abre modal com texto completo

Este é o texto de referência. As versões nos bundles de i18n (`src/shared/i18n/bundles/`) devem espelhar exatamente.

---

## Texto completo (usado no onboarding e modal)

### 🇧🇷 Português (pt-BR) — canônico

**Antes de começar**

Bymax Bio é uma ferramenta de **registro**. Não substitui orientação médica, diagnóstico ou tratamento. Não oferecemos recomendações de dose. Sempre siga a prescrição do seu profissional de saúde.

**Bymax Bio não:**

- Diagnostica condições de saúde
- Sugere, recomenda ou calcula doses
- Interpreta efeitos colaterais
- Substitui consulta médica
- Substitui acompanhamento clínico

**Bymax Bio:**

- Registra aplicações que você informa voluntariamente
- Organiza suas próprias anotações
- Gera relatórios com seus dados para compartilhar com seu médico
- Mantém seus registros no aparelho

**Ao continuar, você confirma que:**

- Tem 18 anos ou mais
- Está sob orientação de profissional de saúde habilitado
- Compreende que o Bymax Bio é uma ferramenta de registro, não de aconselhamento

**Checkbox obrigatório:**

☐ Li e entendo que o Bymax Bio não substitui orientação médica.

### 🇺🇸 English (en)

**Before you start**

Bymax Bio is a **tracking** tool. It doesn't replace medical advice, diagnosis or treatment. We don't recommend doses. Always follow your healthcare provider's prescription.

**Bymax Bio does not:**

- Diagnose health conditions
- Suggest, recommend or calculate doses
- Interpret side effects
- Replace medical consultation
- Replace clinical follow-up

**Bymax Bio does:**

- Log applications you voluntarily record
- Organize your own notes
- Generate reports with your data to share with your doctor
- Keep your records on your device

**By continuing, you confirm that:**

- You are 18 years old or older
- You are under the guidance of a qualified healthcare professional
- You understand that Bymax Bio is a tracking tool, not a medical advice tool

**Required checkbox:**

☐ I read and understand that Bymax Bio doesn't replace medical advice.

### 🇪🇸 Español (es)

**Antes de empezar**

Bymax Bio es una herramienta de **registro**. No reemplaza consejo médico, diagnóstico o tratamiento. No recomendamos dosis. Sigue siempre la prescripción de tu profesional de salud.

**Bymax Bio no:**

- Diagnostica condiciones de salud
- Sugiere, recomienda o calcula dosis
- Interpreta efectos secundarios
- Reemplaza consulta médica
- Reemplaza seguimiento clínico

**Bymax Bio sí:**

- Registra aplicaciones que ingresas voluntariamente
- Organiza tus propias notas
- Genera informes con tus datos para compartir con tu médico
- Mantiene tus registros en tu dispositivo

**Al continuar, confirmas que:**

- Tienes 18 años o más
- Estás bajo la orientación de un profesional de salud habilitado
- Comprendes que Bymax Bio es una herramienta de registro, no de asesoramiento

**Checkbox obligatorio:**

☐ Leí y entiendo que Bymax Bio no reemplaza el consejo médico.

---

## Micro-disclaimers (pontos secundários)

### Tela de adição de medicamento (abaixo do campo de dose)

| Locale | Texto                                                                          |
| ------ | ------------------------------------------------------------------------------ |
| pt-BR  | Bymax Bio registra, não prescreve. Informe a dose prescrita pelo seu médico.   |
| en     | Bymax Bio tracks, doesn't prescribe. Enter the dose prescribed by your doctor. |
| es     | Bymax Bio registra, no receta. Ingresa la dosis recetada por tu médico.        |

### Tela de registro de aplicação (abaixo do CTA)

| Locale | Texto                                      |
| ------ | ------------------------------------------ |
| pt-BR  | Registre a dose prescrita pelo seu médico. |
| en     | Log the dose prescribed by your doctor.    |
| es     | Registra la dosis recetada por tu médico.  |

### Exportação PDF (rodapé do documento)

| Locale | Texto                                                                        |
| ------ | ---------------------------------------------------------------------------- |
| pt-BR  | Documento gerado automaticamente pelo Bymax Bio. Não é um documento médico.  |
| en     | Document generated automatically by Bymax Bio. Not a medical document.       |
| es     | Documento generado automáticamente por Bymax Bio. No es un documento médico. |

---

## Regras de uso

1. **Nunca suavizar o texto.** O disclaimer é propositadamente firme.
2. **Nunca remover a checkbox obrigatória.** CTA do disclaimer fica desabilitado até ser marcada.
3. **Não pular o onboarding.** Nenhum caminho no app permite acessar features sem passar pelo disclaimer.
4. **Trademark:** Ozempic®, Wegovy®, Mounjaro®, Zepbound®, Rybelsus®, Saxenda®, Victoza® sempre com ®. Nunca traduzir nomes comerciais.
5. **Persistir aceite:** `settings.disclaimerAcceptedAt` guarda timestamp. Em eventual update do disclaimer, pedir re-aceite.

## Validação legal

Em caso de dúvida sobre qualquer palavra:

- PT-BR tem preferência de texto (canônico)
- Tradução EN/ES validada por tradutor médico-jurídico antes do lançamento nas respectivas jurisdições
- Qualquer alteração de wording substantivo exige novo ADR e nova data em `Última atualização`

## Referências

- [../knowledge-base/15-security-privacy.md](../knowledge-base/15-security-privacy.md) § "Disclaimer médico (texto base)"
- [../knowledge-base/03-copywriting.md](../knowledge-base/03-copywriting.md) § "disclaimer"
- [../decisions/0004-dose-never-default.md](../decisions/0004-dose-never-default.md) (ADR que estabelece a postura regulatória)
