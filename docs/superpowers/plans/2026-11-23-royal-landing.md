# Royal Imports: Plano de Implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans. Passos com checkbox (`- [ ]`).

**Objetivo:** landing page clara e animada da Royal Imports que leva ao WhatsApp, com painel `/admin` para o Deyvid editar o catálogo pelo celular.

**Arquitetura:** app Next.js em `site/`. A página pública lê o catálogo por uma única função (`getCatalog`) que usa o Supabase quando há variáveis de ambiente e o `data/seed.json` quando não há. Assim o site inteiro é construído e testado antes de o banco existir. O admin grava no Supabase e chama `revalidatePath('/')`.

**Stack:** Next.js (versão estável atual, App Router, TypeScript) · Tailwind v4 · GSAP + ScrollTrigger · Lenis · Supabase (`@supabase/ssr`) · Vitest · Playwright · Vercel.

**Spec:** `docs/superpowers/specs/2026-11-23-royal-landing-design.md` (ler junto).

## Restrições globais
- Raiz do app: `C:\Users\Icaro\Desktop\Projetos DEV\Landinpage Royal\site`. Git inicializado na raiz do projeto (`Landinpage Royal/`).
- Paleta: off-white `#F8F8F6`, grafite `#1E2023`, dourado `#A7834B` (pontual), vermelho `#BE262E` (só scooters). Tipografia final vem do `DESIGN.md` (Task 0).
- WhatsApp padrão: `5561991662978`. Mensagem: `Olá! Vi no site o *{nome}* ({linha}, {tamanho}) por {preço}. Ainda tem?`
- Brand Collection: **nunca** nome de grife no site, no seed, no banco ou em alt text. Exibe `Brand Nº {código} · {família}`.
- Nunca inventar preço, spec, garantia, estoque. Campo vazio = não renderiza.
- Selos permitidos: "Produtos 100% originais", "Compra segura e privacidade", "Envio rápido e rastreado".
- Preço sempre em centavos (`number`), exibido `R$ 259,90`.
- Responsivo 360 → 1440 px sem rolagem horizontal; `prefers-reduced-motion` desliga Lenis e animações de scroll.
- Produção (deploy, criação do projeto Supabase, domínio) só com OK do Ícaro.

## Foco de revisão
1. Preço digitado como `259,9`, `1.299,90`, `R$ 79,90` ou `79.90` → vira o número de centavos certo; texto inválido é recusado com mensagem. (teste na Task 3)
2. Nome com `&`, acento, aspas ou emoji → link do WhatsApp abre com a mensagem intacta. (Task 3)
3. Produto sem foto, sem notas ou com nome muito longo → card não quebra; campos vazios somem. (Task 5)
4. Foto de 12 MB, HEIC ou retrato vertical do iPhone → comprimida para WebP ≤ 1600 px, ou erro claro se o formato não for suportado. (Task 9)
5. Sessão expirada no meio da edição → salvar mostra "Entre de novo", nada é perdido em silêncio. (Task 9)

---

### Task 0: Fundação de design
**Arquivos:** criar `PRODUCT.md`, `DESIGN.md` na raiz do projeto.
- [ ] Rodar `/impeccable init` com o spec como contexto → `PRODUCT.md`.
- [ ] Rodar `/impeccable document` → `DESIGN.md` com tokens (cores acima, escala tipográfica, espaçamentos, raios, sombras, durações/easings de movimento).
- [ ] Verificar: `DESIGN.md` contém os 4 hex da paleta e um par tipográfico definido. Commit `docs: design foundation`.

### Task 1: Esqueleto do app
**Arquivos:** `site/` (create-next-app), `site/app/globals.css` (tokens do DESIGN.md como `@theme`), `site/vitest.config.ts`, `site/playwright.config.ts`, `site/tests/e2e/smoke.spec.ts`, `.gitignore`.
**Produz:** scripts `npm run dev | build | test | test:e2e`.
- [ ] `git init` na raiz; criar app em `site/` (TypeScript, App Router, Tailwind, ESLint, sem `src/`).
- [ ] Teste e2e `smoke`: `/` responde 200 e tem `<html lang="pt-BR">`.
- [ ] Rodar `npm run build && npm run test:e2e` → PASS. Commit.

### Task 2: Extração do catálogo (boa para o Codex)
**Arquivos:** `tools/extract_catalog.py`, `site/data/seed.json`, `site/public/catalog/*.webp`, `tools/README.md`.
**Produz:** `seed.json` no formato `{ products: Product[], settings: Settings }` (tipos da Task 3).
- [ ] Script PyMuPDF lê `CATALOGO ROYAL (2).pdf`: por página, nome, marca, linha, gênero, tamanho, preço, acordes, notas topo/coração/base; extrai a foto principal do frasco → WebP ≤ 1600 px.
- [ ] Brand/Arabic Collection 25 ml: código e família lidos das artes `perfumes/FOTO ROYAL PARFUMS (*).png` (ex.: "No. 005", "A020"). Sem código confirmado → `status: "oculto"`. Nome de grife descartado.
- [ ] Trocar as 7 fotos limpas `perfumes/ChatGPT Image*.png` nos produtos correspondentes.
- [ ] Verificar: `seed.json` valida contra o schema Zod da Task 3; `grep -i -E "dior|chanel|invictus|valentino|burberry|212|good girl|scandal|le male|phantom|my self|d&g|la vie" site/data/seed.json` → nenhum resultado. Commit.

### Task 3: Domínio (tipos e regras puras)
**Arquivos:** `site/lib/catalog/types.ts`, `site/lib/catalog/schema.ts` (Zod), `site/lib/format.ts`, `site/lib/whatsapp.ts`, `site/lib/catalog/select.ts`, testes em `site/tests/unit/*.test.ts`.
**Produz:**
- `type Line = 'arabe_100' | 'arabic_25' | 'brand_25' | 'scooter' | 'kit'`; `type Status = 'ativo' | 'esgotado' | 'oculto'`
- `Product` (campos da spec §5.5) e `Settings` (§5.5 + `installments_default: Record<Line, number>`)
- `formatPrice(cents: number): string` · `parsePrice(input: string): number | null`
- `installmentsFor(p: Product, s: Settings): number`
- `whatsappHref(p: Product | null, s: Settings): string`
- `displayName(p: Product): string` (brand_25/arabic_25 → `Brand Nº 005` / `Arabic Nº A020`)
- `visibleProducts(ps: Product[], opts?: { line?: Line; gender?: 'feminino' | 'masculino' }): Product[]` (remove `oculto`, ordena por `sort`)
- `heroMode(ps: Product[]): 'scooter' | 'perfume'`
- [ ] Testes (escrever antes):
  - `formatPrice(25990) === 'R$ 259,90'`; `formatPrice(7990) === 'R$ 79,90'`
  - `parsePrice('259,9') === 25990`, `parsePrice('1.299,90') === 129990`, `parsePrice('R$ 79,90') === 7990`, `parsePrice('79.90') === 7990`, `parsePrice('abc') === null`
  - `installmentsFor` usa o override do produto quando existe, senão o padrão da linha (arabe_100 → 5, brand_25 → 2)
  - `whatsappHref` começa com `https://wa.me/5561991662978?text=` e `decodeURIComponent` devolve a mensagem exata da spec para Yara (Árabes 100 ml, R$ 259,90); nome `Rose & Oud "Gold" ✨` sobrevive intacto
  - `visibleProducts` exclui `oculto`, mantém `esgotado`, respeita `sort`
  - `heroMode` → `'perfume'` sem scooter ativa; `'scooter'` com ≥ 1
- [ ] Implementar, `npm test` → PASS. Commit.

### Task 4: Fonte de dados
**Arquivos:** `site/lib/catalog/source.ts`, `site/lib/supabase/server.ts`, `site/tests/unit/source.test.ts`.
**Consome:** tipos/Zod da Task 3, `seed.json` da Task 2. **Produz:** `getCatalog(): Promise<{ products: Product[]; settings: Settings }>`.
- [ ] Teste: sem `NEXT_PUBLIC_SUPABASE_URL`, retorna o seed validado; produtos `oculto` não chegam à página (filtragem só via `visibleProducts`).
- [ ] Implementar (com env → Supabase, `status <> 'oculto'`, ordem por `sort`). PASS. Commit.

### Task 5: Página pública: estrutura e conteúdo
**Arquivos:** `site/app/page.tsx` e `site/components/sections/{Header,Hero,Collections,BrandMarquee,PerfumeShowcase,ProductCard,ProductSheet,FeaturedPerfume,Scooters,WhyRoyal,Store,Faq,Footer,WhatsAppFab}.tsx`, `site/tests/e2e/home.spec.ts`.
**Consome:** `getCatalog`, `visibleProducts`, `displayName`, `whatsappHref`, `heroMode`, `formatPrice`, `installmentsFor`.
- [ ] Testes e2e (seed como fonte):
  - em 360, 390, 768 e 1440 px: `document.documentElement.scrollWidth <= innerWidth`
  - aba "Brand Collection" + filtro "Feminino" mostra só esses; card esgotado exibe "Esgotado" e o botão continua levando ao WhatsApp
  - botão "Quero este" do primeiro card tem `href` começando com `https://wa.me/5561991662978`
  - tocar no card abre a gaveta com "Topo", "Coração", "Base"; Esc fecha
  - produto de teste sem foto e sem notas renderiza card tipográfico, sem seção de notas vazia
  - sem scooter ativa: hero mostra perfume e seção Scooters mostra "Chegando em breve"
  - nenhum texto da página contém nome de grife (mesma lista da Task 2)
- [ ] Implementar seções na ordem da spec §5.2 (HTML semântico, `next/image` com `sizes`, alt text, foco visível, alvos de toque ≥ 44 px). PASS. Commit.

### Task 6: Movimento
**Arquivos:** `site/components/motion/{SmoothScroll,Reveal,Parallax}.tsx`, `site/lib/motion.ts`, `site/tests/e2e/motion.spec.ts`.
- [ ] Usar skills `emil-design-eng` + `animate`. Entradas com stagger ≤ 400 ms ease-out; parallax só em Hero e FeaturedPerfume; marquee CSS; no celular sem pin longo.
- [ ] Testes: com `reducedMotion: 'reduce'`, todo conteúdo está visível (opacity 1) sem rolar; sem erros no console.
- [ ] Lighthouse mobile em `next start`: Performance ≥ 85, LCP ≤ 2,5 s, CLS ≤ 0,1. Commit.

### Task 7: Supabase (precisa do OK do Ícaro para criar o projeto)
**Arquivos:** `supabase/migrations/0001_init.sql`, `tools/load_seed.ts`, `site/.env.example`.
- [ ] Migration: tabelas `products`, `settings` (spec §5.5), enums, `updated_at` trigger; RLS: `select` público só `status <> 'oculto'`; `insert/update/delete` só `auth.uid()` na tabela `admins`; bucket público `products`, escrita só admin.
- [ ] Teste de RLS com a anon key: select de produto `oculto` → 0 linhas; insert → erro de permissão.
- [ ] `load_seed.ts` sobe `seed.json` + imagens. Conferir no site com env: mesma contagem de cards que o seed. Commit.

### Task 8: Admin: login e lista
**Arquivos:** `site/middleware.ts`, `site/app/admin/login/page.tsx`, `site/app/admin/page.tsx`, `site/components/admin/{ProductList,StatusToggle}.tsx`, `site/app/admin/actions.ts`, `site/tests/e2e/admin.spec.ts`.
**Produz (actions):** `setStatus(id: string, status: Status)`, `moveProduct(id: string, dir: 'up' | 'down')`, ambas chamam `revalidatePath('/')`.
- [ ] Testes: `/admin` sem sessão → redireciona para `/admin/login`; login com usuário de teste (`ADMIN_TEST_EMAIL/PASSWORD` em `.env.test.local`, fora do git) mostra a lista; alternar Esgotado reflete em `/` após recarregar.
- [ ] Layout 360 px primeiro: busca, abas por linha, foto + nome + preço + chave. Commit.

### Task 9: Admin: editar produto e foto
**Arquivos:** `site/app/admin/produto/[id]/page.tsx`, `site/app/admin/produto/novo/page.tsx`, `site/components/admin/{ProductForm,PhotoInput}.tsx`, `site/lib/image.ts`, testes.
**Produz:** `saveProduct(input: ProductInput): Promise<{ ok: true } | { ok: false; error: string }>`; `targetSize(w: number, h: number, max = 1600): { w: number; h: number }`.
- [ ] Testes unit: `targetSize(4032, 3024) → { w: 1600, h: 1200 }`; `targetSize(800, 600) → { w: 800, h: 600 }`; `saveProduct` recusa preço inválido com "Preço inválido"; sessão expirada → `{ ok: false, error: 'Entre de novo' }` e o formulário mantém o que foi digitado.
- [ ] `PhotoInput`: `accept="image/*" capture="environment"`, compressão no navegador para WebP; formato não decodificável → "Não consegui ler essa foto. Tente tirar de novo."
- [ ] e2e: editar preço para `249,90` → `/` mostra `R$ 249,90`. Toast "Salvo, já está no site". Commit.

### Task 10: Admin: configurações
**Arquivos:** `site/app/admin/config/page.tsx`, `site/components/admin/SettingsForm.tsx`.
- [ ] Campos: WhatsApp, endereço, horário, texto do hero, aviso, FAQ (lista editável), parcelas por linha.
- [ ] e2e: trocar o aviso → faixa aparece em `/`; WhatsApp inválido (menos de 12 dígitos) é recusado. Commit.

### Task 11: SEO e medição
**Arquivos:** `site/app/layout.tsx` (metadata), `site/app/sitemap.ts`, `site/app/robots.ts`, `site/app/opengraph-image.tsx`, `site/components/LocalBusinessJsonLd.tsx`, `site/lib/track.ts`.
- [ ] `track('whatsapp_click', { product, line })` via Vercel Analytics em todo link do WhatsApp.
- [ ] Testes: `/` tem `<script type="application/ld+json">` com `@type: "Store"` e cidade "Planaltina"; `/admin` tem `noindex`; `/sitemap.xml` não lista `/admin`. Commit.

### Task 12: Acabamento e publicação
- [ ] `/impeccable critique` + `/impeccable audit` na página e no admin; corrigir o que for P0/P1.
- [ ] Teste real no celular (preview Vercel) por Ícaro/Deyvid: trocar 1 preço e 1 foto sozinho.
- [ ] Deploy de produção e domínio: **só com OK do Ícaro**. Atualizar `PROJETO.md`.
