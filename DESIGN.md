---
name: Royal Imports
description: Campanha clara de produto, catálogo legível e compra pelo WhatsApp.
colors:
  ink: "#1E2023"
  gold: "#A7834B"
  scooter: "#BE262E"
  paper: "#F8F8F6"
  paper-deep: "#EFEDE7"
  strip: "#FFFFFF"
  line: "#E4E2DC"
  muted: "#5C5E63"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  price:
    fontFamily: "Archivo, sans-serif"
    fontWeight: 600
    lineHeight: 1
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.75rem"
rounded:
  square: "0px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  blotter:
    backgroundColor: "{colors.strip}"
    textColor: "{colors.ink}"
  photo-frame:
    backgroundColor: "#F7F7F7"
---

# Royal Imports — campanha e catálogo

## Mobilidade sob consulta — 28/11/2026

A rota `/scooters` ganhou orientação por tipo, vitrine condicional, busca de modelo pelo WhatsApp, explicação da proposta e FAQ. A cena principal e a imagem do estado vazio são conceituais e identificadas. Como não há modelo Royal confirmado no seed, a página mostra “Modelos em curadoria”; fotos e dados da LUVVE/MotoChefe não foram incorporados. Detalhes e pendências em `docs/design/2026-11-28-mobilidade-referencias.md`.

Direção V2, 23/11/2026. Página pública em modo Persuade. Referências prioritárias MotoChefe, Atlântico Stor e, por orientação mais recente do Ícaro, The King of Parfums. Produto, preço e conversa no WhatsApp comandam a composição.

## Identidade

Base #F8F8F6, grafite #1E2023, dourado #A7834B pontual, vermelho #BE262E exclusivo de mobilidade. Superfície fotográfica #F6F6F6 e plano lateral greige #EBE7E3. Sem fundo escuro dominante, texto em imagem, Royal em embalagem de terceiros ou selo/review inventado.

Coroa, escudo e R em SVG autoral provisório, criado a pedido do Ícaro; não é o arquivo original da marca. Assinatura Royal (e só ela) em Gelasio, com as métricas da Georgia e servida pelo site, para não trocar de fonte no Android; Georgia fica como fallback. Archivo variável para leitura, títulos de traço firme e preços tabulares. Archivo também nos metadados, códigos e notas. Títulos peso400; preço600; leitura de corpo 15–17px.

## Abertura

Estado atual24/11: referência escolhida explicitamente pelo Ícaro (401f58ab). Uma composição contínua, scooter vermelha dominante e perfumes secundários, tons taupe/grafite naturais e ouro. A imagem recebe título serifado, links e assinatura em HTML. A marca Royal comanda a abertura; o hero não vende um SKU isolado. Gelasio no título da campanha e assinatura; Archivo no catálogo e controles. Título claro#FFF6E7 e ênfasechampagne#F1DEBB; botão dourado#D4AF6A sobre texto verde#082A22. Verde permanece na marca, navegação e áreas de catálogo/loja, sem recolorir toda a cena.

Desktop1672×941 e mobile941×1672 com art direction. Header fora da fotografia para não cobrir espelhos. Na versão mobile, apenas parede vazia superior é cortada; produtos e rodas permanecem inteiros. Imagens conceituais de IA identificadas, não fotografias comerciais de inventário. Fonte selecionada via picture; prioridade alta somente no LCP. Relatório e limites em docs/design/2026-11-24-campanha-referencia.md.

## Catálogo e descoberta

Categorias usam nome, formato e contagem, sem fotografia de um produto representativo. Seleção atualiza o catálogo, sem abrir detalhe; setas/Home/End funcionam por teclado, com orientação vertical e cima/baixo no mobile. Busca rotulada por nome/código/marca permitida/família, filtros por gênero/promoção e ordem de preço. Estado vazio limpa filtros e oferece atendimento. Sem faixa de fabricantes ou trilho separado interrompendo o catálogo.

Cards preservam nome, volume, preço e parcela. Foto contain4:5; fontes antigas permanecem enquadradas e provisórias. As 18 novas fotos de estúdio vindas da referência têm fundo uniforme, sem moldura interna. Não apresentar as imagens restantes como já padronizadas. Somente código/família na Brand Collection.

## Detalhe

Dialog nativo: entrada inferior mobile e lateral desktop, foco protegido, Escape/backdrop/fechar, retorno ao acionador. Fotografia maior e ampliação1,6x somente nas fontes curadas com resolução suficiente; não inventar ângulos. Asad Bourbon tem a segunda foto conferida de frasco e embalagem; controles ficam acima do visor para não rolar a foto ao trocar. Link #produto-ID abre o mesmo detalhe e pode ser compartilhado; Voltar/Avançar fecham/restauram a seleção. Não é rota SEO individual. Preço e WhatsApp fixados no rodapé do painel.

## Movimento e controles

Entrada de produto no desktop: translação lateral650ms na curva existente cubic-bezier(.23,1,.32,1), sem desaparecer o conteúdo. Ações150–300ms; pressão120ms. Gaveta300ms entrada/220ms saída com cubic-bezier(.32,.72,0,1); reduced motion fade150ms. Categorias respondem sem animação de deslocamento; o carrossel do hero mantém pausa manual e não gira em reduced motion. Sem scroll-jacking.

Alvos≥44px, foco2px com offset3px, cor de papel em superfícies grafite. Hover de movimento apenas com mouse. Preço principal nunca rola; efeito antigo de dígitos abaixo da dobra permanece opt-in. Fontes e fotos são servidas localmente pelo Next.js.

## Origem e limites

Origem, dimensões, hashes e situação em site/public/brand/manifest.json e ORIGEM.md. King: preview local, autorização comercial pendente; não certificamos autoria fotográfica da fonte. Yara conserva fonte oficial. Estudos rejeitados e embalagens divergentes não foram publicados como novos assets aprovados. Scooter conceitual tem legenda visível e Chegando em breve.

Os módulos de banco/admin existentes foram preservados nesta etapa; políticas jurídicas definitivas ainda dependem dos dados reais de operação. Controles/testes locais e dependências de implantação estão em docs/security/2026-11-23-controles-e-operacao.md. Validação e capturas atuais em docs/design/2026-11-23-validacao-v2.md.

A fonte principal mantém Archivo com eixo de peso e carregamento antecipado; o eixo de largura foi removido para reduzir o arquivo crítico de aproximadamente90KB para35KB. Archivo também atende os rótulos e metadados; Courier foi retirada do carregamento em24/11.

Identidade de navegador: app/icon.svg usa a coroa/R; o favicon padrão Next foi retirado e preservado em retorno/. SEO local usa Store/Planaltina sem rua, horário ou review fictício. SITE_URL e SITE_INDEXABLE controlam canonical/sitemap/indexação; preview da Vercel continua noindex mesmo com variáveis de produção herdadas.

## Primeiro lote de imagens — 23/11/2026

Yara, Yara Moi, Asad Bourbon, Khamrah, Eclaire e Hawas Kobra usam arquivos mestres versionados em brand/products/. São cópias binárias das fontes curadas, sem regeneração ou ampliação. Hash da fonte e do mestre são iguais. O enquadramento ocorre no front-end, com metadados por arquivo: frasco vertical, frasco em foto quadrada ou conjunto com caixa. Hero e galeria preservam contain; os frascos isolados em quadro quadrado permitem recortar apenas o espaço vazio lateral. Conferir novas fontes antes de atribuir esse enquadramento.

Fotografia sem borda dupla; fundo claro próximo da fonte. Acordes ficam abaixo da área da foto e não se deslocam no hover. Aproximação de1,025 apenas com ponteiro fino; reduced motion mantém a foto estável. Zoom depende de resolução nativa registrada, não do prefixo do arquivo.

Khamrah representa a coleção árabe. As12 unidades25ml usam fallback por código até confirmar a embalagem física; as10 artes existentes permanecem no acervo e estão fora da vitrine. Nas duas entradas de coleção, quadro tipográfico25ml com Fotos em preparação. A textura de papel/limão foi removida da loja. Scooter conceitual continua provisória e identificada.

Metadados em site/data/photo-presentation.json; curadoria e fontes no manifesto/ORIGEM. Os direitos de publicação continuam pendentes. Próximo lote: fontes para os24 árabes com cenário de catálogo, priorizando os primeiros cards; fotos físicas dos25ml dependem do fornecedor.

## Segundo lote de imagens

Mais11 árabes receberam fonte de estúdio e sete receberam fotografia com caixa. Agora30 dos43 árabes têm fonte curada;13 mantêm imagens antigas até resolver volume, marca, embalagem ou obter foto apropriada. As12 unidades25ml continuam sem foto física confirmada. Lista de pendências em docs/design/confirmacoes-deyvid-catalogo.md.

Os sete novos primários Lattafa usam escala óptica1,15 para compensar o espaço vazio da fonte quadrada; a mesma compensação vale no contain da galeria. Fotos com caixa usam escala1. O hero continua em escala1. Fotografias novas foram convertidas sem perdas e comparadas pelos pixels RGBA decodificados. Não houve composição com cenário de IA nem redesenho do frasco.

O resultado The Kingdom masculino dourado substitui a divergência anterior com a fonte feminina rosa. Tiara foi confrontado com o frasco Tiara Pink da referência; Attar We Sal com Attar Al Wesal. A nomenclatura do cadastro Royal não mudou. Direitos comerciais permanecem pendentes.


## Jornada de compra — 24/11/2026 (estado atual)

Esta revisão substitui as descrições anteriores de tríptico de coleções, trilho de destaques e faixa de marcas. A home reúne a escolha de perfumes numa única seção: hero → categorias/catálogo → ajuda no WhatsApp → confiança/loja/FAQ → scooters → rodapé. Os destaques selecionados no painel continuam no hero; notas e fotografias adicionais ficam no detalhe de cada produto.

Categoria é um controle com nome, formato e contagem real, sem preço ou foto de um SKU. A seleção troca o catálogo e limpa os filtros, sem abrir gaveta. Perfumes Árabes indica frascos originais (sem prometer100ml para toda a linha); Arabic Collection indica25ml; Brand Collection indica código/25ml. Nomes compartilhados com o painel e a mensagem WhatsApp em lib/catalog/collections.ts. IDs, banco, preços e volumes preservados. A busca informa quando pesquisa em todas as categorias.

Navegação Perfumes/Loja/Scooters visível no celular; cabeçalho fixo com brasão maior e WhatsApp acessível. Marca também na seção da loja e no rodapé. O botão flutuante foi retirado para não cobrir os produtos. Categoria ativa usa fundo claro, contorno grafite e filete dourado; roving focus e setas/Home/End. Sem novo movimento na seleção: a resposta deve ser imediata. Preservados os controles de pausa do hero, reduced motion e foco/fechamento da gaveta.

Hero sem nome atrás do frasco e sem faixa decorativa: nome lateral, fotografia fiel e preço pronto. Archivo nos rótulos; Gelasio apenas na assinatura Royal. Scooter conceitual nova, clara, sem marca/texto dentro da imagem, com legenda explícita de IA e modelos a confirmar. Origem em public/brand/ORIGEM.md.

Integração de CSS mudou do loader @tailwindcss/turbopack para @tailwindcss/postcss4.3.3: o loader anterior não atualizava a folha servida ao editar globals.css. O teste manual tests/css-hmr.mjs reproduziu a falha e confirmou a atualização após a troca. Preservadas configurações de segurança, upload e imagens remotas existentes.

Validação desta etapa em docs/design/2026-11-24-jornada-validacao.md. As descrições antigas de estado de banco/admin são históricas; a etapa atual preserva os módulos existentes e não faz mutações remotas nem deploy.


DIREÇÃO SEGUINTE SOLICITADA PELO ÍCARO EM24/11: verde na identidade, hero com perfumes e mobilidade, nova copy, categorias sem os quadros atuais, tipografia maior e página /scooters. A direção acima descreve a implementação presente, visualmente rejeitada nesse retorno. Nova proposta e critérios em docs/prompts/ROYAL-CAMPANHA-V3.md e docs/superpowers/plans/2026-11-24-royal-marca-campanha.md. Aguardar execução para registrar como design implementado.


A escolha visual mais recente foi aplicada conforme docs/design/2026-11-24-campanha-referencia.md. Descrições anteriores de hero em blocos/Yara/cenário verde são históricas. Critérios visuais revisados e testes locais passaram; LCP3,204s ainda acima da meta, sem aprovação de publicação.
