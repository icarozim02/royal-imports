---
version: 1
slug: "site-app-page-tsx"
primary_target: "site/app/page.tsx"
related_targets: ["site/components/HomePage.tsx", "site/components/sections"]
---

# Home — Persuade

## Direction contract

THESIS: presença de produto; uma campanha de perfume real dentro de uma loja contemporânea, com fotografia reconhecível, escala forte e preço pronto.

OWN-WORLD: base clara #F8F8F6, grafite #1E2023, dourado pontual #A7834B, vermelho somente mobilidade. Archivo com peso variável, números tabulares, coroa/R provisórios e Gelasio restrita à assinatura.

STORY: reconhecer o frasco, ler o preço, explorar as três linhas, conferir notas/foto e chamar no WhatsApp com o perfume identificado.

FIRST VIEWPORT: grid desktop39/61, limite1600px e gutter32px; fotografia vertical dominante sobre campo claro, nome ampliado ao lado, notas na base. Mobile tem palco330px próprio e decisão compacta. Preço no HTML, independente de JavaScript/movimento.

SIGNATURE: apresentação lateral do frasco no desktop; categorias tipográficas reunidas ao catálogo; detalhe com abertura/fechamento contínuos, foco nativo e ampliação real. Sem autoplay no trilho ou bloqueio da rolagem.

FORM: direção pinada pelo Prompt Mestre V2 e referências aprovadas pelo Ícaro; seed:54680479e63e0ced consultado, sem substituir a decisão explícita do usuário por uma direção aleatória. A fita antiga foi rebaixada a notação de acordes; papel/limão não são imagem principal.

PROOF: fotos/dados do catálogo, comparação de embalagem e volume na referência King, preço e WhatsApp contextuais. Sem depoimentos/specs inventados. Novas fotos de fonte externa são provisórias para preview, direitos pendentes; divergências não substituem automaticamente o catálogo.

QUALITY: 360/390/768/1024/1440/1920px, primeira dobra740/844px, foco, sem JS, reduced motion, busca vazia, produto sem foto/notas e esgotado. Ver docs/design/2026-11-23-validacao-v2.md para resultados, inclusive falhas.

REVISÃO COLEÇÕES: Ícaro rejeitou o tríptico de matéria-prima. A navegação agora apresenta frascos identificados do catálogo, com quadros de produto no desktop e composição horizontal no celular. Nenhuma imagem botânica representa uma coleção inteira.

LOTE1 IMAGENS: seis mestres copiados sem alterar bytes, enquadramento controlado por metadados, fundo claro e acordes fora da fotografia. Khamrah na coleção árabe; duas entradas25ml com indicação Fotos em preparação até confirmar embalagem real. As12 unidades25ml usam fallback e as artes originais ficam guardadas. Papel/limão retirados também da loja. Direitos de publicação e24 fontes árabes restantes pendentes. Medição isolada padrão mobile: performance96/a11y100, LCP2,513s, CLS0; LCP ainda ligeiramente acima da meta, sem declarar aprovação.

LOTE2 IMAGENS:11 novas principais e7 fotos com caixa, fontes Lattafa/King/Oscar; pixels da fonte preservados em WebP sem perdas.30 dos43 árabes curados;13 fontes antigas continuam pendentes, além dos12 itens25ml sem fotografia física. Escala óptica1,15 nos novos sete primários Lattafa e no contain da galeria; caixa/hero em1. Relatório docs/design/2026-11-23-lote2-imagens.md. Medição padrão isolada atual93/100, LCP3,046s e CLS0; não usar a nota anterior como atual. Direitos comerciais e informações conflitantes continuam pendentes.


JORNADA24/11 (substitui a revisão de coleções acima): categorias deixam de usar frasco representativo. Nome/formato/contagem selecionam a lista, produto abre detalhe, WhatsApp leva o item identificado. Hero → catálogo/categorias → ajuda WhatsApp → confiança/loja/FAQ → scooters. Sem faixa de fabricantes, trilho separado ou nota por nota redundante. Brasão reforçado no header e loja; navegação mobile visível, sem FAB cobrindo cards. Metadados compartilhados com painel, sem mudança de enum ou banco. Capturas atuais para-o-gpt/telas/2026-11-24-jornada; validação docs/design/2026-11-24-jornada-validacao.md.


DIREÇÃO SEGUINTE SOLICITADA PELO ÍCARO EM24/11: verde na identidade, hero com perfumes e mobilidade, nova copy, categorias sem os quadros atuais, tipografia maior e página /scooters. A direção acima descreve a implementação presente, visualmente rejeitada nesse retorno. Nova proposta e critérios em docs/prompts/ROYAL-CAMPANHA-V3.md e docs/superpowers/plans/2026-11-24-royal-marca-campanha.md. Aguardar execução para registrar como design implementado.
