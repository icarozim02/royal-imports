# PROJETO

Landing Royal Imports: perfumes em Planaltina-DF, compra no WhatsApp do Deyvid; scooters em breve. Next.js/Tailwind/GSAP/Lenis em site/. Branch feat/landing. Banco/admin remoto ainda não entregues.

## Estado — 23/11/2026
Tasks 0–6 prontas. Ícaro rejeitou o refino papel/limão como protagonista e pediu direção mais forte, margens menores, boas fotos, movimento e base de segurança/LGPD. Referências principais: MotoChefe e Atlântico Stor.

Prompt atual: docs/prompts/ROYAL-IMPORTS-PROMPT-MESTRE-V2.md.
Pesquisa com fontes: docs/design/2026-11-23-pesquisa-v2.md.
Plano: docs/superpowers/plans/2026-11-23-royal-reconstrucao-v2.md.

V2 local: hero39/61 com frasco dominante e preço estático; trilho de destaques, busca global pelo header/ordenação, detalhe compartilhável com Voltar/Avançar e zoom nas fontes curadas. The King of Parfums adicionada como referência:43 perfumes confrontados,18 fotos principais e1 foto de galeria integradas somente ao preview, sem alteração dos dados comerciais; Yara mantém fonte Lattafa. Relatório docs/design/2026-11-23-confronto-king-of-parfums.md.

CSP de scripts com nonce por resposta e teste de bloqueio/hidratação. Migração local e testes PostgreSQL de RLS/grants/MFA; processador raster testado. Nenhum projeto remoto/admin/Storage, política jurídica definitiva, backup/restauração ou deploy entregues. Requisitos e runbook em docs/security/2026-11-23-controles-e-operacao.md. Validação atual em docs/design/2026-11-23-validacao-v2.md; LCP padrão ainda acima da meta. Não declarar sistema completo ou adequação LGPD concluída.

## Regras
Paleta clara, grafite, dourado pontual, vermelho só scooters. Brand Collection sem grife. Não inventar produto, preço, spec ou depoimento. WhatsApp único CTA de compra. IA pode tratar assets fielmente; estudo de Yara foi rejeitado por alterar rótulo. Origem/manifesto em site/public/brand/. Anexos em para-o-gpt/retorno/ (fora do git).

## Continuidade
**Próxima sessão: colar docs/prompts/PROXIMA-SESSAO.md** (A link por perfume, B medição/LCP, C painel Supabase com OK, D publicação com OK).

Fechar materiais de campanha e LCP; depois continuar painel/integração e operação da etapa4. Supabase/projeto remoto e publicação continuam sujeitos a OK específico. Confirmar dados jurídicos, endereço/horário, políticas, domínio e scooters. Preview http://localhost:3100. Comandos em site/: npm test; npm run test:e2e; npm run build; npm run lint. Notas Lighthouse anteriores não valem como medição da nova composição.

SEO local factual/robots/sitemap condicionados a SITE_URL+SITE_INDEXABLE; previews seguem noindex. Ícone de navegador substituído pelo brasão. Últimos checks:34 unitários,39 e2e de borda e8 com catálogo real; build/lint passaram. Ver relatório para limites de desempenho e integração.

Preview atual: npm run start -- --port3100, build de produção com SSR e seed real. Para continuar editando, encerrar esse servidor e subir npm run dev -- --port3100; não presumir hot reload no processo atual.

Ícaro rejeitou o tríptico de ingredientes/papel: Collections agora usa Asad, SpectroA020 e BrandNº329 do acervo, título curto e disposição horizontal mobile. Revisão validada com40 e2e,34 unitários, lint/build e capturas390/1440; preview3100 reiniciado. Lighthouse anterior não refeito nesta troca.

Revisão integral de imagens:55 produtos,53 com imagem,2 sem foto;79 arquivos públicos inventariados. Novo contrato de imagem em docs/design/2026-11-23-direcao-imagens.md; plano em docs/superpowers/plans/2026-11-23-royal-imagens.md; prompts em docs/prompts/ROYAL-IMAGENS.md. Frascos e rótulos invariantes; confirmar embalagens físicas25ml antes de substituir as artes. Prancha com6 fotos preservadas e cenário vazio de IA em retorno/revisao-imagens/, ambos estudos, sem aplicação ao site. Página capturada integralmente em390/1440. Redação revisada com humanizer. Esta etapa não executou as trocas finais, build/testes ou nova medição Lighthouse.

Lote1 aplicado: seis mestres em brand/products/, cópias binárias; apresentação por metadados, sem moldura dupla e com acordes fora da foto. Khamrah na coleção; papel/limão removidos da loja. As12 unidades25ml aguardam foto da embalagem real e usam fallback por código; as10 artes permanecem guardadas. Extrator reaplica caminhos e null.37 unitários,40 e2e,8 catálogo real, build e lint passaram; cinco larguras sem overflow. Lighthouse mobile padrão isolado96/100, LCP2,513s, CLS0: LCP ainda acima da meta. Relatório docs/design/2026-11-23-lote1-imagens.md. Preview de produção3100, sessão12798. Próximo lote:24 fontes árabes restantes e fotos físicas25ml; direitos comerciais pendentes.

Lote2 aplicado:11 fontes principais novas e7 fotos com caixa;30 dos43 árabes agora com fonte curada. WebP sem perdas, pixels RGBA iguais aos originais, sem redesenho/recorte/ampliação. Fontes Lattafa/King/Oscar, aliases e direitos no manifesto. Escala óptica1,15 dos novos primários Lattafa também na galeria contain; hero/caixa em1. Treze pendentes em docs/design/confirmacoes-deyvid-catalogo.md;12 unidades25ml ainda aguardam fotografia física. Dados comerciais/settings preservados; extrator e reexecução do script lote1 mantêm lote2.

Estado atual do lote2:41 unitários,41 e2e de borda,8 reais, build/lint passaram; revisão independente sem achados. Capturas e verificação em telas/imagens-lote2:5 larguras,22 detalhes e14 caixas. Lighthouse mobile padrão isolado93/100, LCP3,046s, CLS0; meta de LCP não atendida. Relatório docs/design/2026-11-23-lote2-imagens.md. Preview produção3100, sessão39337. Não anunciar catálogo visual completo nem usar nota96 do lote1 como medição atual. Cloud/deploy/direitos comerciais permanecem pendentes.

Auditoria + correções (Claude, 23/11 noite): relatório em docs/auditoria/2026-11-23-auditoria-completa.md. V2 commitado em 5 blocos (antes estava todo fora do git). Corrigidos: CSP liberando o mapa do Google, app/error.tsx em português com WhatsApp, Open Graph + opengraph-image (sem preço), piso de 11 px no celular, trilho sem repetir o hero, assinatura em Gelasio. `npm run build` chama scripts/prune-public.mjs: com VERCEL=1 (ou PRUNE_PUBLIC=1) tira de public/ tudo que o catálogo não usa (recortes antigos, artes 25 ml, manifesto, prompts) e para se faltar foto usada; local não apaga nada. Checks: 44 unitários, 43 e2e, 8 reais com prune; Lighthouse mobile 97/100/100, LCP 2,6 s (lab), CLS 0.
Pendente de decisão do Ícaro antes do deploy: direitos das fotos de fontes externas (Lattafa/King/Oscar); fotos físicas das 12 unidades 25 ml; URL própria por produto para prévia no WhatsApp; cache do catálogo quando o Supabase entrar.

Lotes 3 e 4 de imagens (Claude, docs/design/2026-11-23-lotes3-4-imagens-oficiais.md): lote 4 trocou 10 fotos da King of Parfums pela oficial (Lattafa USA, Armaf, Afnan). Lote 3: 10 recortes do PDF trocados por fotos oficiais de fabricante (Armaf UK, Lattafa USA, Afnan, Al Wataniah) com caixa na galeria; 40/43 árabes agora em estúdio claro. Marca de Imperiale/Maleka/Untold corrigida para Armaf (seed + BRAND_FIX no extrator). Ameerat, Qaed e Musamam seguem com foto antiga (sem fonte oficial acessível ou frasco divergente). Script: site/tests/prepare-studio-batch3.mjs; fontes em para-o-gpt/retorno/revisao-imagens/lote3.

Bloco A, link próprio por perfume (Claude, 23/11 noite): `/p/<id>` renderiza a home com título, descrição e cartão de prévia do frasco (`app/p/[id]/opengraph-image.tsx`, sem preço; Brand sem grife). No navegador o endereço vira `/#produto-<id>` e a gaveta abre; "Copiar link deste perfume" copia `/p/<id>`. Id oculto, scooter ou desconhecido mostra a home sem 404. O robô do WhatsApp recebe os metadados no `<head>` (lista htmlLimitedBots do Next). Checks: 48 unitários, 46 e2e, 8 reais, lint. Próximo: bloco B (evento de clique no WhatsApp e LCP).

Bloco B, medição (Claude, 23/11 noite): evento `whatsapp_click` no Vercel Web Analytics (sem cookie), com `section` e `product` vindos de `data-wa-section`/`data-wa-product` em todos os links wa.me (teste garante que nenhum fica sem seção). O script `<Analytics />` só entra com `VERCEL=1`; conferir no deploy se o plano da Vercel registra eventos personalizados. LCP: frasco do hero passou de `preload` para `fetchPriority="high"` + `eager` (o Next 16 não aceita os dois juntos). Lighthouse mobile local, seed real: LCP mediano 2,42 s em 3 rodadas com cache (meta ≤ 2,5 s); a 1ª rodada a frio dá 3,3 s porque o otimizador de imagem ainda gera a versão. O que pesa no LCP simulado são as 26 requisições (417 KB: JS do Next, 4 fontes e imagens lazy próximas da dobra) que saem antes da 1ª pintura. Checks: 48 unitários, 50 e2e, 8 reais, lint. Blocos C e D seguem só com OK.

Bloco C + catálogo completo (Claude, 23–24/11 madrugada): Supabase `royal-imports` criado (OK do Ícaro, org AURALEN, grátis, sa-east-1), migrações + carga aplicadas, painel /admin com e-mail+senha+MFA, lista, edição com foto e configurações (commit ebcb2d0; fluxo logado não testado: falta conta). Pendências do Ícaro em supabase/README.md (desligar cadastro público, criar conta do Deyvid, inserir em private.admins). Depois, a pedido do Ícaro, catálogo completo: 122 produtos, todos com foto (docs/design/2026-11-24-catalogo-completo.md, lista do que o Deyvid confirma). Checks: 57 unitários, 51 e2e, 8 reais, lint/tsc. Bloco D (publicação) segue só com OK.

Vitrine viva (Claude, 24/11): `tools/vitrine_ranking.py` define o ranking (critério no próprio arquivo, sem dado de venda ainda). Os 8 primeiros são Destaque e giram no topo a cada 6 s (HeroShowcase; pausa e pontos; parado com movimento reduzido); cada linha segue o ranking e fotos com cenário ficam no fim. Brand usa o frasco sozinho como foto principal. Deyvid ajusta pelo painel (Destaque e Ordem). Commit 4e094ae; 57 unitários, 53 e2e, 8 reais. Fotos ainda fracas (fim da fila): Durrat, Ameerat, Qaed, Musamam e ~20 Brand de revenda/PDF; precisam de foto do Deyvid ou fonte oficial.

Fotos de estúdio (Claude, 24/11): 19 fotos fracas trocadas por estúdio da distribuidora oficial (brandcollectionatacado.com.br) e da loja Brand Collection (Ameerat, Durrat), conferidas com o catálogo Royal (`tools/apply_store_photos.py`; ordem dos scripts no docstring). Ainda fracas, no fim da fila: Brand 356, 340, 267, 070 100 ml, 014; Arabic A038; árabes Qaed Al Fursan e Musamam (só existem variantes diferentes nas lojas).

## Aprendido
- Duas sessões no mesmo projeto: a segunda só edita arquivos que a primeira não tocou e builda numa cópia (build na pasta sobrescreve o preview da outra). Commitar cedo; o V2 passou o dia inteiro fora do git.
- Next 16 faz streaming dos metadados para navegador comum; robôs da lista htmlLimitedBots (WhatsApp, facebookexternalhit) recebem no `<head>`. Teste de prévia deve mandar o user-agent do WhatsApp.
- Lighthouse local: descartar a 1ª rodada (otimizador de imagem frio) e usar a mediana das seguintes; script em scratchpad não persiste, comando: `npx --no-install lighthouse http://localhost:3200/ --only-categories=performance --chrome-flags="--headless=new"` sobre `next start` com seed real.
- Catálogo no Supabase fica em cache 1 h: mudança feita direto no banco (SQL) só aparece depois disso ou reiniciando o servidor; pelo painel aparece na hora. Os e2e forçam Supabase vazio para não usar o banco real do .env.local.
- Com outra sessão editando o mesmo arquivo, commitar só o próprio trecho: montar o arquivo a partir do HEAD e gravar com `git hash-object -w` + `git update-index --cacheinfo`. Testar em cópia (`%TEMP%/royal-copia`, node_modules copiado; junção não serve para o Turbopack).
- Limpeza de public/ no deploy tem de ser testada de ponta a ponta: um import de JSON de public/ num teste quebrou a checagem de tipos do build.
