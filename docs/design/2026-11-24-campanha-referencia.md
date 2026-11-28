# Royal Imports — referência escolhida e campanha aplicada

## Direção atual

A referência principal é a imagem401f58ab enviada e destacada pelo Ícaro como uma das favoritas: cena contínua de tons taupe/grafite, scooter vermelha dominante à direita, perfumes como apoio à esquerda, assinatura Royal, título serifado claro e dourado e ações sobre a imagem. Essa escolha posterior supera os estudos anteriores de hero em blocos, o Yara como protagonista e a interpretação de fundo completamente verde. As outras sete imagens servem de referência secundária; não autorizam frascos próprios Royal ou logotipos em produtos de terceiros.

Foram criadas duas adaptações da imagem escolhida: desktop1672×941 e mobile941×1672. A edição retirou interface, logo, headline e botão da imagem; a versão vertical reorganizou os elementos para abrir área de texto. Arquivos conceituais de IA, provisórios. Não são fotografias comerciais verificadas de modelos em estoque ou de uma loja real. As fotos do catálogo não foram substituídas por estes estudos.

## Implementação

Hero usa picture/getImageProps com fontes diferentes por viewport. A primeira imagem tem fetchPriority high e loading eager no HTML; só a variante adequada baixa. Textos, logo, foco e links são elementos reais. O enquadramento desktop preserva a imagem inteira; no celular recorta-se somente a área vazia superior, mantendo frascos, rodas e espelhos dentro do quadro. Header fica fora da fotografia para não esconder retrovisores nos tamanhos intermediários.

Título padrão: Mobilidade e estilo premium. Ações Ver perfumes para #perfumes e Ver scooters para /scooters. Não há preço de um perfume atribuído à cena conceitual nem produtoYara no hero. Preços e WhatsApp permanecem nos produtos do catálogo. A campanha institucional substitui a apresentação de um SKU e seu carrossel no topo. O componente experimental de rotação e o helper continuam no código como material da etapa anterior, sem renderização nesta composição.

Categorias usam faixa verde suave com títulos maiores, formatos/contagens reais e indicador de seleção; sem cartões com foto de SKU. Categoria altera a lista; produto abre a gaveta. Página /scooters usa dados ativos do catálogo, ou estado Chegando em breve com imagem explicitamente conceitual e WhatsApp contextual. Navegação, sitemap e canonical respeitam a nova rota e as regras existentes de preview/noindex.

## Validação

-61 testes unitários em14 arquivos passaram.
-55 testes e2e passaram, incluindo escolha da imagem por viewport sem baixar a variante errada, campanha em reduced motion, categorias/detalhe/WhatsApp, compartilhamento, admin, segurança e acesso à mobilidade.
-8 testes com seed local real passaram após os ajustes de navegação.
-Lint e build normal passaram. O build mantém aviso metadataBase no preview sem domínio definido; não foi inventado um domínio para eliminá-lo.
-Detector impeccable nos componentes relevantes:[] (exit0).
-Revisão independente:360/390/768/1024/1440, home e /scooters sem overflow/corte de frascos/rodas/espelhos, sem controles sobre os objetos, foco visível e navegação funcional. Identificou contraste de premium em2,6–2,7:1; texto alterado para champagne#F1DEBB. Lighthouse posterior: acessibilidade100, sem achado de contraste.
-Lighthouse13.6 em produção local3111, build com .env.local/catalogo vigente: performance93, acessibilidade100, LCP3204,01ms, CLS0, TBT52ms. Uma rodada; não é mediana nem dado de campo. Performance atende≥85; LCP ainda não atende≤2,5s. Recurso LCP é a imagem da campanha, discoverable/high/eager. Não apresentar a metaLCP como concluída.

Capturas de produção em para-o-gpt/telas/2026-11-24-referencia-escolhida/producao; relatório Lighthouse em lighthouse-1.json na pasta acima. Sem deploy ou alteração remota nesta etapa. Preview de desenvolvimento3100 e produção local3111 disponíveis.

## Material recebido depois

O novo Prompt Mestre fornecido para avaliação em24/11 é um bom brief visual, mas não foi tratado como ordem de gerar12 imagens. Ajustes recomendados: tornar a referência escolhida a prioridade; Yara fora do hero; esclarecer falta de foto comercial de scooter/logo original; manter public/brand e manifesto existentes; só gerar assets ligados a componentes; preservar WhatsApp e /scooters; acrescentar critérios executáveis de movimento, responsividade e validação.


## Seleção posterior de orientações pelo Ícaro

Aceitos os ajustes2,3,4 e6: Yara fora do hero; procedência correta de logo/fotos de scooters; geração por necessidade sem quota; movimento e validação especificados. Rejeitado o ajuste5: não acrescentar a obrigação de preservar pastas/componentes ou fixar o formato atual da navegação como regra do novo prompt. A estrutura pode evoluir conforme o design. O prompt recebido foi adaptado em docs/prompts/ROYAL-PROMPT-MESTRE-ADAPTADO.md; o original anexado permanece intacto. Essa seleção não foi usada para deduzir implementação imediata de novos fluxos comerciais.
