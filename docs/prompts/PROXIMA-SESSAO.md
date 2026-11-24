# Próxima sessão: Royal Imports

> Abrir uma sessão nova do Claude Code com a pasta `C:\Users\Icaro\Desktop\Projetos DEV\Landinpage Royal` e colar a seção "Prompt" abaixo.
> Preparado em 24/11/2026, depois da junção do trabalho do Codex com o polimento da vitrine. Último commit: `df35218` (branch `feat/landing`, sem remoto).

---

## Prompt

Vamos continuar a landing da Royal Imports. Leia primeiro, só isto:
1. `PROJETO.md` (estado e aprendizados; a seção "24/11 — categorias e novo retorno de direção" é a mais recente).
2. `docs/prompts/ROYAL-CAMPANHA-V3.md`: a direção nova pedida pelo Ícaro (verde, campanha perfume + scooter, página `/scooters`).
3. `docs/superpowers/plans/2026-11-24-royal-marca-campanha.md`: o plano dessa direção.

Não refaça auditoria, pesquisa de imagens nem o catálogo; está tudo registrado.

### 1. Primeiro: ver o que o Codex deixou
Em 24/11 o Codex começou a campanha V3 com tudo **fora do git**: `hero-slides.ts`, `app/scooters/`, `scooters.spec.ts`, mudanças em `globals.css`, Hero, HeroShowcase, Header, Footer, HomePage, testes etc.
- Rodar `git status`. Se o Codex ainda estiver mexendo (pergunte ao Ícaro), não tocar nesses arquivos.
- Se ele terminou: em `site/`, rodar `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run test:e2e` e `npm run test:e2e:seed`. Corrigir o que quebrar, olhar a página no celular (375) e no desktop (1440) e commitar em blocos.
- Conferir o diagnóstico dele de que "o topo só mostra a Yara". Com o catálogo real (seed) há 8 destaques e 8 pontos girando; o fixture do e2e tem só 1 destaque. Não mexer na seleção do topo por causa disso sem provar no seed.

### 2. Depois: revisar a V3 com `/impeccable critique`
Comparar o resultado com o pedido do Ícaro (hero com marca, perfume e scooter; menos branco; texto maior; movimento perceptível) e apontar o que ficou genérico antes de dar por pronto.

### 3. Publicação (Task 12), **só com OK explícito**
- Na Vercel, o `npm run build` roda `scripts/prune-public.mjs`, que tira de `public/` o que o catálogo não usa. Conferir no log: "N arquivo(s) fora do ar".
- `SITE_URL` + `SITE_INDEXABLE=true` só no domínio final.
- Medir o Lighthouse na Vercel. O LCP não foi medido de novo depois das mudanças de 24/11.

### Já feito (não refazer)
- **A.** Link próprio por perfume `/p/[id]`, com prévia no WhatsApp.
- **B.** Evento `whatsapp_click`, LCP mediano de 2,42 s (medição antiga).
- **C.** Painel Supabase criado com OK. Falta a conta do Deyvid: ver `supabase/README.md`.
- **Catálogo:** 122 produtos, todos com foto (`docs/design/2026-11-24-catalogo-completo.md`).
- **Fotos fracas:** 19 trocadas por estúdio da distribuidora Brand Collection.
- **Categorias:** abas dentro do catálogo (`CollectionSelector`), Tailwind via PostCSS, sem WhatsApp flutuante.

## Decisões pendentes (perguntar ao Ícaro, não decidir sozinho)
1. **Direitos das fotos** de fabricantes e lojas (ver `docs/design/2026-11-23-lotes3-4-imagens-oficiais.md`).
2. **OK para publicar** e **domínio**.
3. **Scooter da campanha:** a imagem atual é conceito gerado por IA e precisa aparecer como ilustração, nunca como modelo à venda.

## Pendências do Deyvid
- Foto física das 12 unidades de 25 ml.
- Ameerat Al Arab, Qaed Al Fursan e Musamam White Intense: foto própria ou confirmar a versão.
- Volumes divergentes (lista em `docs/design/confirmacoes-deyvid-catalogo.md`). Não alterar sem ele.
- Endereço e horário, arquivo do brasão original, modelos e preços das scooters, políticas e dados jurídicos.

## Regras que não mudam
- **Cores (atualizado em 24/11 pelo Ícaro):** verde de marca e dourado pontual, com áreas claras para leitura e foto. Vermelho só em scooter/mobilidade.
- Brand Collection sem nome de grife (há teste).
- O WhatsApp é o único CTA de compra.
- Não inventar preço, especificação, depoimento ou volume.
- **Imagens:** só fonte oficial, comparada frasco a frasco. Sem retoque, sem IA no frasco, sem texto ou preço dentro da imagem.
- **Supabase, deploy e domínio:** só com OK explícito do Ícaro.

## Como trabalhar
- **Validar:** comandos acima, em `site/`, npm com `dangerouslyDisableSandbox`. `PRUNE_PUBLIC=1 npm run test:e2e:seed` só numa **cópia** (apaga arquivos de `public/`).
- **`npx tsc`** depois de apagar `.next` acusa `PageProps`/`LayoutProps`: rodar `npm run build` antes.
- **Sessão paralela (Codex):** tocar só em arquivos que ele não está editando; build e testes numa cópia (`%TEMP%/royal-copia`) ou worktree. Arquivo editado pelos dois: commitar só o próprio trecho com `git hash-object -w` + `git update-index --cacheinfo`.
- **Commit:** cedo e em blocos.
- **Preview:** `royal-site` na porta 3100 (`npm run dev`).
- **Subagentes:** cada um custa uns 90 mil tokens só para abrir. Executar direto e fazer no máximo uma revisão independente no fim.
