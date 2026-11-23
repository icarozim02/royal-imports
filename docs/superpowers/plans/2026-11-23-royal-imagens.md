# Royal Imports: plano de produção das imagens

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans para implementar este plano tarefa por tarefa na sessão atual.

**Goal:** Substituir a mistura de fotos e artes por imagens coerentes, com produto real preservado e apresentação adequada a cada seção.

**Architecture:** Separar fotografia de produto, cenário e conteúdo HTML. Manter originais e derivados rastreáveis; só ativar no catálogo uma imagem que tenha correspondência de produto e revisão visual registrada. Uma mesma foto mestre alimenta cards, coleções e detalhes sem duplicar tratamentos.

**Tech Stack:** Next.js 16, next/image, WebP, manifesto JSON, Playwright e imagegen integrado para cenários vazios.

**Spec:** docs/design/2026-11-23-direcao-imagens.md e docs/design/2026-11-23-inventario-imagens.md.

## Restrições globais

- Fundo #F8F8F6, grafite #1E2023, dourado #A7834B pontual; vermelho #BE262E só na interface de scooters.
- Preservar frasco, rótulo, fabricante, variante e volume; não gerar produto ou ângulo ausente.
- Sem texto promocional dentro da imagem. Preservar as inscrições reais da embalagem.
- WhatsApp é o único CTA de compra. Não alterar preços ou dados comerciais durante curadoria de imagens.
- Brand Collection sem nomes de grife; foto de 100 ml nunca representa 25 ml.
- Mobile primeiro; sem rolagem lateral de 360 a 1440 px. Respeitar prefers-reduced-motion.
- Lighthouse mobile ≥85, LCP ≤2,5 s, CLS ≤0,1. O LCP padrão anterior ainda excede a meta.
- Nenhuma criação de Supabase remoto ou publicação está autorizada por este plano.

## Pontos de revisão

- Frasco branco/transparente em fundo claro: preservar contorno sem halo ou perda do líquido.
- Frasco largo, tampa alta ou caixa: caber inteiro sem distorção e com peso óptico comparável aos vizinhos.
- Arquivo pequeno: impedir ampliação que esconda a insuficiência e limitar zoom.
- Fonte divergente: rejeitar variante/volume errado mesmo quando o nome for parecido.
- Mobile e gaveta: produto, legenda, controles e CTA devem permanecer acessíveis sem sobreposição.

## 1. Inventário e pilotos

- [x] Varrer os 55 produtos e os 79 arquivos de public com dimensões, hashes e referências.
- [x] Examinar a home completa em 390/1440 px e as pranchas de todos os produtos, editoriais e imagens substituídas.
- [x] Registrar problemas por seção, requisitos do frasco e padrão de composição.
- [x] Criar uma prancha de apresentação com seis fotografias preservadas e um cenário vazio de estudo.
- [x] Revisar a redação com humanizer.

Entregáveis: dois documentos de direção/inventário, script site/tests/image-review.mjs, arquivos de revisão em para-o-gpt/retorno/revisao-imagens/ e prompts em docs/prompts/ROYAL-IMAGENS.md. Lote1 posteriormente aplicado; relatório em docs/design/2026-11-23-lote1-imagens.md. A substituição integral continua pendente.

## 2. Fontes e confirmação física

- [ ] Conferir os 19 produtos com fonte externa: nome, embalagem, volume, qualidade no tamanho final e direito de publicação. Registrar aprovação por ID.
- [x] Pesquisar os24 árabes com imagem original:11 substituições seguras aplicadas no lote2;13 pendentes relacionados em docs/design/confirmacoes-deyvid-catalogo.md. Imperiale/Raneen têm conflito de dados; Attar/Victoria receberam fontes de estúdio.
- [x] Resolver The Kingdom: fonte masculina dourada localizada na Lattafa e confrontada com o catálogo, sem usar a versão feminina rosa.
- [ ] Resolver Musamam, volumes e fabricantes pelo relatório de confronto; não escolher automaticamente o primeiro resultado da busca.
- [ ] Obter confirmação física e foto dos 12 códigos de 25 ml; A031 tem divergência entre frasco e caixa. Manter fallback sem frasco quando não houver fonte confiável.
- [ ] Registrar decisão humana por item em docs/design/aprovacao-imagens.json, separado do inventário técnico gerado para que uma nova varredura não sobrescreva aprovações.

Conferência: comparar fonte e produto lado a lado, ler rótulo a 100% e registrar fonte/data/status. Não tratar uma arte fornecida como prova de embalagem real.

## 3. Produzir os arquivos de produto

- [x] Começar por Yara, Yara Moi, Asad Bourbon, Khamrah, Eclaire e Hawas Kobra, os seis estudos da prancha. Escolher um só padrão de fundo após comparar o conjunto.
- [x] Lote1 usa o fundo original contínuo, sem novo recorte, geração ou modificação do produto. O cenário de IA permanece fora do site.
- [x] Exportar seis mestres sem ampliação artificial para site/public/brand/products/{id}-studio-v1.webp. Manter os originais fora de public em retorno/revisao-imagens/originais/.
- [ ] Expandir para os demais 49 produtos somente após o lote inicial passar. Itens sem fonte apta continuam identificados como pendentes, sem foto inventada.
- [x] Para os seis mestres, registrar source, hashes, dimensões nativas, autorização pendente, status, enquadramento e inspeção em manifest.json/ORIGEM.md e aprovacao-imagens.json.

Conferência: produto inteiro e proporção correta; nenhuma letra modificada; sem mão, selo ou letreiro de terceiro; sem halo; cor consistente com a fonte. Não apagar marcas d'água. A inspeção é visual e documental; um hash não comprova fidelidade de uma imagem editada.

## 4. Integrar ao front-end por seção

Ler site/AGENTS.md e a documentação Next instalada antes de alterar os componentes.

- [x] Em site/components/ui/product-bits.tsx e site/app/globals.css, unificar o quadro de foto, escala óptica e fundo, removendo tratamentos que dependem do prefixo king- e molduras duplas. Usar metadados de apresentação por arquivo, sem deformar a imagem.
- [ ] Em Hero.tsx, compor fotografia e fundo em camadas independentes. Não esconder o rótulo com texto; manter preço na primeira pintura, uma única prioridade LCP e sizes correto. Testar 390 e 1440 px antes de expandir a composição.
- [x] Em Collections.tsx, usar Khamrah confirmado no lote1; para as duas coleções25ml pendentes, fallback sem foto de produto semelhante. As três fotografias finais dependem das fontes físicas25ml.
- [x] Em ProductHighlights.tsx, ProductCard.tsx e FeaturedPerfume.tsx, alinhar a apresentação do lote1; levar acordes para fora da área de fotografia. Não animar entrada a partir de opacity:0 no LCP.
- [x] Em ProductGallery.tsx e ProductSheet.tsx, reutilizar mestres e fotos adicionais reais, preservar contain, quadro 5:4 e controles acessíveis. Habilitar zoom por resolução efetiva, não por nome de arquivo.
- [x] Em Store.tsx, retirar o papel/limão rejeitado; usar composição limpa até receber foto real da loja.
- [ ] Em Scooters.tsx, definir novo recorte sem cortar roda/espelho; manter legenda de conceito enquanto não houver modelo confirmado.
- [x] Atualizar seed.json, catalog-curation.json e tools/extract_catalog.py de forma coerente para que nova extração não restaure as artes rejeitadas. Nunca alterar preço, notas, marca ou volume como efeito da troca de imagem.
- [x] Corrigir uso no manifesto: papel, baunilha, bergamota e madeiras sem uso atual; referências preservadas, sem excluir o catálogo original.

Conferência: comparar o JSON comercial antes/depois ignorando apenas image_path; verificar erro de carregamento e fallback. Capturar todas as abas, paginação completa, produto com galeria e produto sem foto.

## 5. Movimento e validação

- [x] Aplicar hover discreto de até1,025 no quadro, apenas em ponteiro fino; acordes estáveis. Galeria mantém fade180ms; reduced motion preservado. Conferir novos recortes ao expandir o lote.
- [x] Rodar npm test, npm run test:e2e, npm run test:e2e:seed, npm run build e npm run lint em site/. Resultado do lote1:37 unitários,40 e2e e8 reais passaram; build/lint passaram.
- [x] Capturar360/390/768/1024/1440px, conferir imagens, margens, gaveta, foco e ausência de rolagem lateral.
- [x] Medir Lighthouse mobile no build de produção, modo padrão isolado:96/100, LCP2,513s, CLS0. Meta de LCP ainda pendente; relatório bruto guardado.
- [x] Revisar impeccable audit/detect, DESIGN.md, surface brief, ORIGEM.md e documentação de continuidade com o resultado real.

Entrega final: imagens aprovadas por ID, fontes rastreáveis, capturas atuais e pendências explícitas. Se faltar foto física, direito de uso ou dado do fornecedor, concluir os lotes independentes e manter esse item pendente sem inventar uma solução visual.

## Continuação: lote2

Onze primárias e sete fotos com caixa integradas;30/43 árabes com fontes curadas. Preservação de pixels por WebP sem perdas, fontes/hashes individuais no manifesto, dados comerciais inalterados.13 casos sem substituição segura e12 itens25ml dependem de confirmação/foto física. O cenário de IA permanece fora do produto.

41 unitários,41 e2e de borda,8 com seed real, lint/build passaram. Cinco larguras,22 detalhes principais e14 de caixa conferidos. Revisão independente sem achados; detect vazio. Lighthouse padrão isolado93/100, LCP3,046s, CLS0: LCP ainda fora da meta. Relatório docs/design/2026-11-23-lote2-imagens.md. A produção integral e os direitos comerciais continuam pendentes.
