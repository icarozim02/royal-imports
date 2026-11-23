# Auditoria completa: Landing Royal Imports (23/11/2026, 19:28–19:35)

Esta auditoria foi só de leitura, porque outra sessão continuava editando o projeto (arquivos salvos até 19:32). Os testes, o build, o Lighthouse e as capturas rodaram numa cópia do estado das 19:28, isolada da pasta do projeto. Nada foi alterado no código.

## Verificações executadas (cópia das 19:28)

| Verificação | Resultado |
|---|---|
| `vitest run` | 37/37 passaram |
| `playwright test` (seed de borda) | 40/40 passaram |
| `playwright test` (seed real) | 8/8 passaram |
| `eslint` | limpo |
| `tsc --noEmit` (após o build) | limpo |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| Lighthouse mobile 13.6 (build local, sem cache) | Desempenho 95 · Acessibilidade 100 · Boas práticas 100 · SEO 66\* |
| Métricas | LCP 2,6 s · FCP 0,9 s · CLS 0 · TBT 160 ms |
| `impeccable detect` | 4 achados (3 textos < 11 px; 1 contraste em texto decorativo `aria-hidden`, falso positivo) |
| Rolagem lateral em 375 e 1440 px | nenhuma |

\* O SEO 66 é esperado: o preview sai com `noindex` porque `SITE_INDEXABLE` não está ativo. Não é defeito.

Ficou de fora: celular físico, modo Supabase (o banco remoto não existe), ambiente da Vercel e leitor de tela real.

## Nota impeccable (audit técnico)

| # | Dimensão | Nota | Achado principal |
|---|---|---|---|
| 1 | Acessibilidade | 3 | Textos de 8–10 px no celular (rótulos do hero, "IMPORTS", "R$") |
| 2 | Desempenho | 3 | Home 100% dinâmica e sem cache (`no-store`); LCP de laboratório 2,6 s |
| 3 | Tokens/tema | 3 | Tokens em `@theme`; cerca de 10 cinzas e hovers fixos no código (`#33363a`, `#f6f6f6`, `#c9c0b8`) |
| 4 | Responsivo | 3 | Sem rolagem lateral e alvos de toque ≥ 44 px; o FAB cobre o controle do trilho em 375 px |
| 5 | Integridade | 2 | Duas de três coleções sem foto; os destaques repetem o produto do hero |
| | **Total** | **14/20** | **Bom**, com dois blocos fracos |

---

## Achados, do mais grave ao menor

### P0: risco de perder trabalho
**1. Quase nada do V2 está no git.** São 36 arquivos modificados e cerca de 75 novos fora de commit: CSP, migração Supabase, SEO, galeria, imagens, documentos e `DESIGN.md`. O último commit é das 16:22. Um `git checkout .`, um `git clean` ou uma pane no disco apaga o dia inteiro.
→ Commitar em blocos lógicos assim que a outra sessão parar. Não fazer isso com as duas sessões ativas ao mesmo tempo.

### P1: corrigir antes de publicar
**2. Sem prévia de link (Open Graph).** Não há nenhuma tag `og:` nem imagem de compartilhamento. O público chega pelo Instagram e compra pelo WhatsApp, então todo link colado no WhatsApp sai sem foto. O link de produto (`#produto-yara`) é um fragmento de URL que o servidor não vê, por isso a prévia sempre mostra a home, nunca o perfume.
→ Adicionar `openGraph` e `opengraph-image` no layout. Para produto, criar uma URL que o servidor enxergue (por exemplo `/p/[id]`, ou `?p=`) com `generateMetadata` e a foto do frasco.

**3. O mapa da loja vai ser bloqueado pela CSP.** Confirmado no navegador: um iframe do Google Maps gera a violação `frame-src https://www.google.com`. Hoje o mapa não aparece porque o endereço está vazio. No dia em que o Deyvid preencher o endereço, o mapa fica em branco. Local: `site/proxy.ts` e `site/components/sections/Store.tsx:54`.
→ Incluir `frame-src https://www.google.com` na CSP e criar um teste e2e com endereço preenchido.

**4. Home renderizada a cada visita, sem cache e sem plano B.** O nonce da CSP torna a página dinâmica (`Cache-Control: private, no-store`). Com Supabase ligado, cada visita vira uma consulta ao banco. Se o Supabase cair ou atrasar, `getCatalog` lança erro e o site sai do ar com a página de erro padrão do Next, em inglês (não existe `error.tsx`).
→ Escolher um caminho: (a) CSP por hash ou sem nonce, com página estática e `revalidatePath` quando o Deyvid salvar; ou (b) manter o nonce e cachear o catálogo (`unstable_cache`/tag) com o seed como reserva em caso de falha. Nos dois casos, criar `app/error.tsx` em português com o botão do WhatsApp.

**5. Duas de três coleções estão sem nenhuma foto.** Os 12 produtos de 25 ml (9 Brand e 3 Arabic) não têm `image_path` no seed atual. O bloco "Explore as coleções" mostra "25 ml · Fotos em preparação" duas vezes, e as abas dessas linhas são só cartões tipográficos. Visto em 375 e 1440 px. É a impressão de site inacabado logo na segunda dobra.
→ Fotos do Deyvid seguindo o guia, ou fotos de embalagem aprovadas. Enquanto não chegam, avaliar esconder o bloco de coleção sem foto ou dar a ele um tratamento visual próprio, em vez do placeholder.

### P2: próxima passada
**6. Imagens órfãs publicadas.** `site/public/catalog/` tem 29 arquivos que o seed não usa mais, entre eles `brand-*.webp`. A Brand Nº 329, por exemplo, mostra um frasco que imita um perfume de grife. Mesmo sem link na página, tudo em `public/` vai para o ar e pode ser aberto pela URL.
→ Tirar de `public/` e guardar fora do deploy.

**7. Texto pequeno demais no celular.** `globals.css` define "IMPORTS" do cabeçalho com 8 px (linha 446), rótulos e notas do hero com 9–10 px (linhas 469–473) e "R$" com cerca de 10 px. As notas do hero são conteúdo de venda na primeira tela.
→ Piso de 11 px para rótulos e de 12–13 px para as notas.

**8. "De perto. Do seu jeito." repete o hero.** O trilho pega os 4 primeiros árabes com foto, e o primeiro é a Yara, o mesmo produto do hero. O trilho ainda aparece antes do título "Perfumes" (`PerfumeShowcase.tsx:119`).
→ Excluir o produto do hero do trilho e mover o trilho para depois do título.

**9. O FAB do WhatsApp cobre o botão "Próximos destaques" do trilho em 375 px.**
→ Recuar os controles do trilho ou esconder o FAB enquanto o trilho estiver na tela.

**10. Logo em Georgia.** A palavra "ROYAL" usa `font-family: Georgia, serif` (`globals.css:450`). O Android não tem Georgia, então a marca muda de fonte justamente no aparelho da maioria dos clientes.
→ Usar o wordmark como SVG junto com o brasão, ou uma fonte carregada pelo site.

**11. Pendências que só aparecem com o Supabase ligado.**
- `next.config.ts` não tem `images.remotePatterns`, e a CSP tem `img-src 'self'`. Foto enviada para o Storage vai quebrar.
- O Zod aceita `installments: 0`, mas o banco exige um valor entre 1 e 24.
- A política `aal2` exige que o Deyvid use um aplicativo autenticador (MFA). A segurança é a correta, mas precisa entrar no roteiro de onboarding dele.

**12. Fundos de foto misturados na vitrine** (branco, rosa, quarto, caixa escura). Já é conhecido. A vitrine ainda parece marketplace até chegarem as fotos padronizadas.

### P3
- Filtro "Promoções" e selo de promoção usam regras diferentes: o filtro usa `old_price != null` e o selo usa `old > price`. Hoje os dados estão coerentes, mas o banco não impõe a regra.
- Aviso do Vitest sobre ESM em `vitest.config.ts`. É cosmético.
- O LCP de laboratório (2,6 s) fica 0,1 s acima da meta. O elemento de LCP é o frasco do hero, com só 165×252 px no celular. Ele mede rápido, mas aparece pequeno.

---

## O que está bom e deve ser mantido
- **Testes amplos:** 85 automatizados no total (37 unitários, 40 e2e de borda e 8 com o catálogo real), incluindo guarda contra nome de grife, CSP e foco.
- **CSP com nonce funcionando**, com teste de bloqueio. `X-Frame-Options`, `nosniff`, `Referrer-Policy` e `Permissions-Policy` também estão configurados.
- **Migração Supabase bem desenhada:** admin em tabela privada (nunca em `user_metadata`), MFA, RLS que esconde produtos ocultos, regra que impede grife na Brand, auditoria com revisão e `search_path` travado.
- **Acessibilidade sólida:** gaveta em `<dialog>` com foco devolvido, abas com setas, nomes acessíveis distintos em "Quero este", link para pular ao conteúdo e Lighthouse 100.
- **Movimento responsável:** script de boot, desligamento de segurança em 4 s, `prefers-reduced-motion` respeitado e GSAP/Lenis carregados só no desktop.
- **Mensagem do WhatsApp com nome do produto, linha, tamanho e preço**, e nenhum dado inventado na página.

## Correções aplicadas (19:36–19:45, em paralelo com a sessão de imagens)
Só entraram arquivos que a outra sessão não estava editando. Os builds e testes rodaram na cópia, porque um build na pasta do projeto sobrescreveria o preview da porta 3100.

- **Mapa (P1 3):** `proxy.ts` ganhou `frame-src https://www.google.com`. `frame-ancestors 'none'` continua valendo.
- **Página de erro (parte do P1 4):** `app/error.tsx` em português, com "Tentar de novo" e WhatsApp. O número fica em `lib/contact.ts`, e um teste o amarra ao do seed. A decisão sobre cache/estático continua em aberto para a etapa do Supabase.
- **Prévia de link (parte do P1 2):** foram incluídos `openGraph` e `twitter` no `layout.tsx` e o arquivo `app/opengraph-image.tsx` (1200×630, gerado no build). O cartão traz brasão, título e o frasco do produto em destaque, sem preço. A URL própria por produto continua pendente, porque mexe na vitrine.
- **Testes novos:** `tests/unit/resilience.test.ts` (3) e `tests/e2e/share.spec.ts` (1).
- **Verificação:** 40 unitários, 41 e2e e 8 com o seed real passaram; lint e tipagem limpos. A imagem de prévia foi conferida visualmente.

## Segunda rodada (20:37–21:30, com a sessão de imagens já parada)
| Achado | Situação |
|---|---|
| P0 V2 fora do git | **Resolvido.** 5 commits (`806d395`..`b906162`), feitos depois de a suíte completa passar no estado final. |
| P1 mapa bloqueado | **Resolvido** (`806d395`). |
| P1 prévia de link | **Parcial.** Cartão da home pronto; falta a URL por produto. |
| P1 sem cache e sem plano B | **Parcial.** Página de erro pronta; o cache entra junto com o Supabase. |
| P1 25 ml sem foto | **Aberto.** Depende das fotos físicas. |
| P2 imagens publicadas sem uso | **Resolvido no deploy** (`ed05883`): `prune-public` tira de `public/` 54 arquivos sem uso, incluindo manifesto e prompts. O acervo continua no git para o extrator e os testes. Correção à primeira rodada: eram 54 arquivos, não 29, e parte deles é matéria-prima do pipeline; por isso a limpeza só acontece no build da publicação. |
| P2 texto pequeno | **Resolvido** (`7434469`), com teste e2e de piso de 11 px. |
| P2 trilho repete o hero | **Resolvido** (`7434469`). A ordem das seções foi mantida (decisão de composição do V2). |
| P2 FAB sobre a seta do trilho | **Mantido.** É passageiro (some ao rolar), e as setas no celular são comportamento testado pelo V2. |
| P2 logo em Georgia | **Resolvido** com Gelasio (`7434469`); DESIGN.md atualizado. |
| Fotos pesadas (até 1,2 MB) | **Não é problema.** O `next/image` entrega versões redimensionadas; o original sem perdas fica só como fonte. |

Medição final (build de publicação com limpeza, seed real): Lighthouse mobile 97 · 100 · 100, LCP 2,6 s (laboratório), CLS 0. O detector acusa só o nome decorativo `aria-hidden` do hero, que é falso positivo. A nota impeccable sobe de 14 para cerca de 16/20; o que ainda pesa é a integridade (25 ml sem foto e fundos de foto mistos).

## Ordem sugerida
1. Commitar o V2 (P0), quando a outra sessão parar.
2. Corrigir a CSP do mapa, criar `error.tsx` e decidir cache/estático (P1 3–4). São mudanças pequenas e testáveis.
3. Open Graph e URL de produto (P1 2).
4. Fotos dos 25 ml ou decisão sobre o bloco de coleções (P1 5). Depende do Deyvid.
5. Limpar `public/catalog`, texto mínimo, trilho de destaques, FAB e logo (P2 6–10): `/impeccable harden`, `/impeccable typeset`, `/impeccable layout` e, por último, `/impeccable polish`.
