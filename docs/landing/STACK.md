# Bymax Bio Landing — Tech Stack

**Última atualização**: 2026-05-16
**Versões verificadas via**: `npm view <pkg> version` em 2026-05-16

> ⛔ **SUPERSEDED (2026-06-03) por [`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md).**
> Este STACK.md é mantido **apenas como referência de tokens e metas de performance**. NÃO siga as seções de
> estrutura de pastas, libs de animação, ícones, TS ou o "comando único" — elas precedem as decisões oficiais:
> **sem motion/lenis/lucide/three/lottie (nativo: CSS + IntersectionObserver + rAF)**, **monorepo `apps/landing`**
> (não single-package), **TypeScript 5.9** (não 6.0.3), **rotas legais em inglês, iguais nos três idiomas** (`/privacy`, `/terms`, `/disclaimer`, `/support`; os slugs em português de antes de 2026-10-15 continuam respondendo — ver `apps/landing/src/lib/redirects.ts`),
> e os efeitos reais estão em `docs/landing/preview/` (fonte da verdade).

> ⚠️ **Antes de instalar**: aplica-se a regra dos 7 dias do projeto (CLAUDE.md). Verifica
> `npm view <pkg> time.modified` antes do `pnpm add` pra confirmar que a versão pinada tem
> ≥7 dias de idade. Se uma versão mais nova foi publicada nos últimos 7 dias, usa a anterior.

---

## TL;DR — como o projeto sobe (realidade atual)

> ⛔ Superseded — ver banner no topo. Não há "comando único" com `create-next-app` + libs de animação.

A landing NÃO é um repo single-package. É um **monorepo pnpm + Turborepo** (scaffold na **P0**) com o app
Next 16 em **`apps/landing`** (scaffold na **P1**, pacote `@bymax/landing`). As **únicas** libs de runtime
são `clsx` + `tailwind-merge` (+ `next-intl` pro i18n) — animações são **nativas** (CSS + IntersectionObserver
+ rAF), então **sem** `motion`/`lenis`/`lucide-react`/`three`/`@react-three`/`lottie`. Os passos reais (scaffold
do monorepo, criação do app, tokens) estão em [`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md)
e em [`docs/tasks/phase-00-monorepo-bootstrap.md`](../tasks/phase-00-monorepo-bootstrap.md) + [`phase-01-landing-scaffold-and-tokens.md`](../tasks/phase-01-landing-scaffold-and-tokens.md).

---

## Stack completa — versões pinadas + porquê

### Framework

| Lib            | Versão     | Por quê                                                                                                                                                            |
| -------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **next**       | **`16.x`** | Stable. App Router (RSC + Server Actions), Turbopack default, partial prerendering estável. SEO out-of-the-box (metadata API), static export pra Vercel free tier. (pin ilustrativo — revalidar idade ≥7d no install) |
| **react**      | **`19.x`** | React 19 estável. `use()` hook, async transitions, useOptimistic, document metadata via JSX, novo compiler RC. (pin ilustrativo — revalidar idade ≥7d no install) |
| **react-dom**  | **`19.x`** | Par obrigatório do React 19. (pin ilustrativo — revalidar idade ≥7d no install)                                                                                   |
| **typescript** | **`5.9.x`** | TS 5.9 estável (TS 6 **não** é GA — não use). Pin real do Bymax: ~5.9.3, strict. (pin ilustrativo — revalidar idade ≥7d no install)                              |

**Por que Next 16 ao invés de Remix / Astro?**

- Bymax Bio é landing simples (~5-7 seções) — Astro seria overkill pra dev experience pior
- Next 16 + Vercel = zero config deploy, edge cache automático, analytics free
- App Router permite Server Components que já mandam HTML completo (SEO/social previews funcionam mesmo sem JS rodar)
- As animações são feitas com **APIs nativas do browser** (CSS `@keyframes` + IntersectionObserver + rAF), que rodam first-class em Server/Client Components do Next sem dependência externa

### Styling

| Lib                | Versão          | Por quê                                                                                                                                   |
| ------------------ | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **tailwindcss**    | **`4.x`**       | v4 reescrita em Rust (Lightning CSS), config via `@theme` em CSS nativo (não mais `tailwind.config.js`), JIT puro, build 10x mais rápido. (pin ilustrativo — revalidar idade ≥7d no install) |
| **postcss**        | (auto via Next) | Next 16 instala automaticamente.                                                                                                          |
| **clsx**           | **`2.1.1`**     | Compose classes condicionais tipo `cn('btn', isPrimary && 'btn-primary')`. ~200 bytes.                                                    |
| **tailwind-merge** | **`3.6.0`**     | Resolve conflitos de classes Tailwind (`px-2 px-4` → `px-4`). Indispensável pra prop `className` override em componentes reusáveis.       |

**Como mapear os tokens do DESIGN.md pra Tailwind v4?**
Cria `src/app/globals.css` com:

```css
@import 'tailwindcss';

@theme {
  /* Mirror cada token do DESIGN.md */
  --color-canvas: #08070d;
  --color-surface-1: #131015;
  --color-surface-2: #1a1820;
  --color-surface-3: #221f28;
  --color-surface-4: #2a2733;
  --color-primary: #a3ff3c;
  --color-primary-soft: #c6f36b;
  --color-primary-deep: #6abf20;
  --color-on-primary: #08070d;
  --color-ink: #f2f2f2;
  --color-ink-strong: #ffffff;
  --color-body: #bdbdbd;
  --color-mute: #8b949e;
  --color-subtle: #62666d;
  --color-hairline: #26252e;
  --color-hairline-strong: #3d3a47;

  --font-display: 'Instrument Serif', 'New York', Georgia, serif;
  --font-body: 'DM Sans', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', monospace;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-pill: 9999px;
}

body {
  background: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-body);
}
```

Aí no JSX você usa `className="bg-canvas text-ink"`, `className="font-display text-7xl"`, etc.
Tailwind v4 gera tudo automaticamente a partir dos tokens declarados em `@theme`.

### Motion & Animation

> ⛔ Superseded — ver banner no topo. **Sem `motion` e sem `lenis`.** As tabelas e os blocos de código
> de Lenis/Motion abaixo foram removidos por contradizerem a Decision #2 do plano.

Animações são **100% nativas**, replicando o preview 1:1:

- Entradas/reveals e gatilhos no scroll → **`@keyframes` CSS** + **IntersectionObserver**.
- Contadores, path-draw da hélice e progresso do sticky-pin → **`requestAnimationFrame`** (rAF, com throttle).
- Smooth scroll → CSS `scroll-behavior: smooth` + um handler de âncora com **offset de 66px** (altura da nav).
- Tudo desligado em `prefers-reduced-motion: reduce`.

Fonte da verdade dos efeitos: [`docs/landing/preview/landing.js`](preview/landing.js) e
[`docs/landing/preview/landing.css`](preview/landing.css). Ver também a Decision #2 em
[`docs/plans/landing-page-plan.md`](../plans/landing-page-plan.md). Nenhum `import` de `motion`/`lenis` deve existir.

### Icons

> ⛔ Superseded — ver banner no topo. **Sem `lucide-react`.**

Ícones são **inline SVG** (paths colados direto no JSX, como no preview) — zero dependência de icon-font/lib,
tree-shaking trivial e fidelidade 1:1 com o preview. O set de ícones é montado na **fase-02** (componentes de UI).
Ver [`docs/tasks/phase-02-design-system-primitives.md`](../tasks/phase-02-design-system-primitives.md).

### 3D

> ⛔ Superseded — ver banner no topo.

❌ Não usado — fora de escopo (sem `three.js` / `@react-three/fiber` / `@react-three/drei`). A hélice do hero é um **PNG** com a animação `gentle-float` em CSS.

### Lottie

> ⛔ Superseded — ver banner no topo.

❌ Não usado — fora de escopo (sem `lottie-react`). A hélice do hero é um **PNG** com a animação `gentle-float` em CSS.

### Tooling local

| Lib          | Versão          | Por quê                                                                                                                                                                                 |
| ------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **pnpm**     | **10.x**        | Package manager 30% mais rápido que npm, link symlinks ao invés de copiar (economia de GB no node_modules). Bymax padrão atual: `pnpm@10.22.0` (pinado via `packageManager` no `package.json` raiz). |
| **node**     | **24 LTS**      | Node 24 (Active LTS; alinhado ao bymax.one). Suporte nativo a fetch, ESM, watch mode.                                                                                                                 |
| **eslint**   | (auto via Next) | Next instala automaticamente.                                                                                                                                                           |
| **prettier** | **3.x**         | Mesmo formatador do app principal — mantém estilo consistente entre repos.                                                                                                              |

---

## Estrutura de pastas (monorepo — realidade)

> ⛔ A árvore single-package antiga foi substituída. É um **monorepo pnpm + Turborepo**; o app vive em
> `apps/landing` (não em `bymax-bio-web/src`), as rotas legais são **PT** e os nomes de seção seguem o **preview**
> (não os nomes genéricos `social-proof`/`feature-triplet`/`product-showcase`/`metrics-strip`).

```
bymax-bio-web/                      # raiz do monorepo
├── pnpm-workspace.yaml             # globs: apps/*, packages/*
├── turbo.json                      # pipeline build/lint/type-check/dev
├── package.json                    # raiz, private, packageManager: pnpm@10.22.0, engines.node 24.x
├── .nvmrc                          # 24
│
└── apps/
    └── landing/                    # pacote @bymax/landing (Next 16)
        ├── public/                 # favicons, OG, PWA icons, logo-helix.png (de src/assets/images/web/ do app)
        ├── next.config.ts
        ├── tsconfig.json           # @/* → apps/landing/src/*
        ├── package.json            # "@bymax/landing"
        └── src/
            ├── app/
            │   └── [locale]/
            │       ├── layout.tsx          # root layout + metadata (sem provider de Lenis)
            │       ├── page.tsx            # landing (compõe as seções)
            │       ├── globals.css         # Tailwind v4 + @theme tokens + @keyframes
            │       └── (legal)/
            │           ├── privacy/page.tsx     # Política de Privacidade
            │           ├── terms/page.tsx       # Termos de Uso
            │           ├── disclaimer/page.tsx  # Aviso médico
            │           └── support/page.tsx     # Suporte
            │
            ├── components/
            │   ├── ui/             # primitivos (button, card, pill, eyebrow, reveal, glass-hud, ...)
            │   └── sections/       # seções com os nomes do preview:
            │       │               #   nav, hero, marquee, problem, pharmacokinetic-pin,
            │       │               #   register, heatmap, pdf, carousel, privacy, comparison,
            │       │               #   early-access, pricing, faq, cta, footer
            │       └── ...
            │
            └── lib/
                └── cn.ts           # wrapper clsx + tailwind-merge
```

A lista exata de componentes por seção está nas fases:
[`phase-02`](../tasks/phase-02-design-system-primitives.md) (primitivos),
[`phase-03`](../tasks/phase-03-sections-shell.md) (nav · hero · marquee · problem · footer),
[`phase-04`](../tasks/phase-04-sections-signature.md) (pharmacokinetic-pin · register · heatmap · pdf),
[`phase-05`](../tasks/phase-05-sections-conversion.md) (carousel · privacy · comparison · early-access · pricing · faq · cta).

---

## Hospedagem

| Provedor   | Plano | Custo  | Por quê                                                                                                                                                |
| ---------- | ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Vercel** | Hobby | Grátis | 1 click deploy via GitHub. Edge cache global. Analytics free. Preview deploys por PR. Domínio custom grátis. SSL automático. Build automático em push. |

```bash
# Setup inicial (uma vez só)
pnpm dlx vercel login
pnpm dlx vercel link
pnpm dlx vercel domains add bymax.bio

# Deploy production
git push origin main   # Vercel detecta e deploya automaticamente
```

DNS: aponta o A record de `bymax.bio` pro Vercel (`76.76.21.21`) ou usa CNAME pra `cname.vercel-dns.com`.

---

## Performance targets

Pra ser considerada "premium SaaS landing" no padrão Linear / Vercel:

| Métrica                  | Target   | Como medir                         |
| ------------------------ | -------- | ---------------------------------- |
| Lighthouse Performance   | ≥ 95     | Chrome DevTools / Vercel Analytics |
| Lighthouse Accessibility | ≥ 95     | Chrome DevTools                    |
| Lighthouse SEO           | 100      | Chrome DevTools                    |
| First Contentful Paint   | < 1.0 s  | Vercel Analytics                   |
| Largest Contentful Paint | < 1.8 s  | Vercel Analytics                   |
| Cumulative Layout Shift  | < 0.1    | Vercel Analytics                   |
| Time to Interactive      | < 2.0 s  | Vercel Analytics                   |
| Total page weight        | < 500 KB | Network tab                        |

**Otimizações automáticas do Next 16 que ajudam:**

- Image optimization (`next/image`) — WebP/AVIF automático + lazy load
- Font optimization (`next/font/google`) — fonts self-hosted automaticamente, zero FOIT/FOUT
- Static generation pra todas as páginas marketing
- Partial prerendering pra trechos dinâmicos
- Automatic code-splitting por rota

---

## Verificação antes de cada install (regra do projeto)

```bash
# Pra cada pacote da lista acima, antes do pnpm add:
pkg=tailwind-merge
npm view "$pkg" version           # confirma versão
npm view "$pkg" time.modified     # confirma idade (≥ 7 dias)

# Se a versão mais recente tem < 7 dias, instala a anterior:
pnpm add tailwind-merge@3.5.0  # exemplo de fallback
```

---

## Checklist setup completo

- [ ] Node 24 LTS instalado (`node -v`)
- [ ] pnpm 10 instalado (`pnpm -v`; padrão `pnpm@10.22.0`)
- [ ] Monorepo scaffoldado (P0): `pnpm-workspace.yaml` + `turbo.json` + `package.json` raiz
- [ ] App `apps/landing` criado (P1, pacote `@bymax/landing`)
- [ ] Copiar tudo de `src/assets/images/web/` pro `apps/landing/public/`
- [ ] Copiar `bymax-bio-logo-transparent.png` pro `apps/landing/public/logo-helix.png`
- [ ] Editar `apps/landing/src/app/[locale]/globals.css` com `@theme` mapping dos tokens + `@keyframes`
- [ ] Instalar **apenas** `clsx` + `tailwind-merge` (sem motion/lenis/lucide)
- [ ] Smooth scroll **nativo** (CSS `scroll-behavior: smooth` + handler de âncora com offset 66px) — sem provider de Lenis
- [ ] Setup metadata via `export const metadata` (copiar do `head-snippet.html`)
- [ ] Setup `next/font/google` pra Instrument Serif + DM Sans + JetBrains Mono
- [ ] Componente `<Hero />` seguindo o preview
- [ ] Composição mínima da landing em `apps/landing/src/app/[locale]/page.tsx`
- [ ] Vercel deploy + domínio bymax.bio configurado
- [ ] DNS apontando

---

## Stacks que NÃO vamos usar (e por quê)

| Lib                             | Por que rejeitada                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **motion / framer-motion**      | Rejeitamos **todas** as libs de animação em favor de APIs nativas (CSS `@keyframes` + IntersectionObserver + rAF): menor superfície de supply-chain e fidelidade 1:1 com o preview |
| **lenis**                       | Smooth scroll é nativo (CSS `scroll-behavior` + offset 66px) — sem dependência externa                                          |
| **lucide-react**                | Ícones são inline SVG (paths do preview) — sem icon-lib                                                                         |
| **three / @react-three/fiber**  | Fora de escopo — hélice é PNG + `gentle-float` CSS, sem 3D/WebGL                                                                |
| **lottie-react**                | Fora de escopo — animação da hélice é CSS, sem runtime de Lottie                                                               |
| **GSAP**                        | APIs nativas (CSS+IO+rAF) cobrem 100% do preview com bundle ~zero — não vale a dependência                                     |
| **Locomotive Scroll**           | Smooth scroll é nativo (CSS) — nenhuma lib de scroll é usada                                                                    |
| **Theatre.js**                  | Overkill pra landing simples — só vale a pena pra animações tipo timeline cinematográficas                                      |
| **shadcn/ui**                   | Componentes prontos quebram a brand discipline — o ponto é ter design system próprio do DESIGN.md, não estilo "shadcn template" |
| **Radix UI**                    | Útil pra app complexo com modals/dropdowns, overkill pra landing                                                                |
| **Styled Components / Emotion** | CSS-in-JS perdeu pra Tailwind v4 — runtime cost desnecessário                                                                   |
| **Sanity / Contentful**         | Landing tem ~5 textos estáticos — overkill                                                                                      |
| **Vite**                        | Next 16 com Turbopack já tem dev server tão rápido quanto                                                                       |

---

## Quando upgradear

| Componente     | Política de upgrade                                                    |
| -------------- | ---------------------------------------------------------------------- |
| Next           | Major (15→16→17) só após 60 dias estável + lendo release notes         |
| React          | Major (19→20) só após 90 dias estável + smoke test do build            |
| Tailwind       | Patches/minors auto via Dependabot; major manual                       |
| Motion / Lenis | N/A (não usado — animações nativas)                                     |
| Outras libs    | Patches auto, minors trimestral, majors anual                          |

---

## Referências

- [Next.js 16 docs](https://nextjs.org/docs)
- [Tailwind CSS v4 docs](https://tailwindcss.com/docs)
- [MDN: IntersectionObserver](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API) — gatilhos de scroll nativos
- [MDN: CSS @keyframes](https://developer.mozilla.org/docs/Web/CSS/@keyframes) — animações nativas
- [Vercel deploy](https://vercel.com/docs/deployments)
- [DESIGN.md spec original (Stitch)](https://stitch.withgoogle.com/docs/design-md/overview/)
- ~~Motion / Lenis / React Three Fiber~~ — N/A (não usado; ver Decision #2)

_Source: docs/marketing/landing/DESIGN.md (single source of truth pra tokens)._
