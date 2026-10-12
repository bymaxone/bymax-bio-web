#!/usr/bin/env node
/**
 * Prepara os PNG que os guias publicam: escolhe, entre as capturas dos roteiros, as
 * telas que o registro dos guias cita, reduz de 1206×2622 para 804×1748 (o tamanho
 * das telas do site) e grava em apps/landing/public/assets/guides/<idioma>/<id>.png.
 *
 * Uso: node docs/guides/capturas/publicar.mjs <idioma> <pasta-de-saída-do-maestro>
 *
 * Sem dependência nova: usa o `sharp` que o pnpm já instalou na raiz do monorepo.
 */
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const [locale, source] = process.argv.slice(2)
if (!locale || !source) {
  console.error('uso: publicar.mjs <pt-BR|en|es> <pasta-de-saída-do-maestro>')
  process.exit(1)
}

const ROOT = path.resolve(import.meta.dirname, '..', '..', '..')
const pnpmDir = path.join(ROOT, 'node_modules', '.pnpm')
const sharpDir = readdirSync(pnpmDir).find(name => name.startsWith('sharp@'))
if (!sharpDir) throw new Error('sharp não está instalado (rode pnpm install)')
const sharp = createRequire(import.meta.url)(path.join(pnpmDir, sharpDir, 'node_modules', 'sharp'))

/** Telas que o registro dos guias cita, com o nome do arquivo que o roteiro grava. */
const SCREENS = [
  '10-home-1', '20-metrics-weight', '23-metrics-nutrition', '30-progress-1', '31-progress-2',
  '34-progress-advanced-1', '37-export-1', '39-export-custom-period', '43-medication-new',
  '44-medication-detail-1', '45-medication-detail-2', '47-medication-custom-1',
  '52-settings-notifications', '55-settings-privacy-1', '56-settings-privacy-2',
  '71-application-form-1', '72-application-bodymap-front', '73-application-bodymap-back',
  '76-effect-log', '11-home-2', '21-metrics-measures', '30m-activity-methodology-1',
  '30m-activity-methodology-2', '32-progress-3', '53-settings-tools', '54-settings-health',
  '74-application-form-end', '75-effect-catalog', '77-weight-log', '79-measure-waist-log',
  '22b-metrics-effects-2', '35-progress-advanced-2', '80-wellbeing-log'
]

/** Acha `<id>.png` dentro da pasta do Maestro (a execução mais recente que o tiver). */
function find(dir, file) {
  const hits = []
  const walk = current => {
    for (const entry of readdirSync(current)) {
      const full = path.join(current, entry)
      if (statSync(full).isDirectory()) walk(full)
      else if (entry === file && full.includes(`${path.sep}takeScreenshot${path.sep}`)) hits.push(full)
    }
  }
  walk(dir)
  return hits.sort().at(-1)
}

const out = path.join(ROOT, 'apps', 'landing', 'public', 'assets', 'guides', locale)
mkdirSync(out, { recursive: true })
let missing = 0
for (const id of SCREENS) {
  const input = find(source, `${id}.png`)
  if (!input || !existsSync(input)) {
    console.error(`falta ${id}`)
    missing += 1
    continue
  }
  await sharp(input).resize(804, 1748, { kernel: 'lanczos3' }).png({ palette: true, quality: 90, effort: 10 }).toFile(path.join(out, `${id}.png`))
}
console.log(`${locale}: ${SCREENS.length - missing}/${SCREENS.length} telas em ${path.relative(ROOT, out)}`)
process.exit(missing === 0 ? 0 : 1)
