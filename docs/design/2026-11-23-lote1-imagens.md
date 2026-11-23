# Primeiro lote aplicado ao front-end

23/11/2026. Preview de produção em http://localhost:3100. Esta entrega conclui o primeiro lote de seis produtos; a substituição integral das imagens continua em andamento.

## O que mudou

Yara, Yara Moi, Asad Bourbon, Khamrah, Eclaire e Hawas Kobra usam mestres versionados em site/public/brand/products/. Os seis arquivos são idênticos às fontes locais, byte por byte. Não houve geração de produto, alteração de letras ou aumento artificial de resolução. O enquadramento foi ajustado no front-end por metadados de imagem, com separação entre foto de frasco, foto com caixa e recorte vertical.

Retiradas as bordas duplas das fotografias; acordes agora ficam abaixo da área de imagem e permanecem estáveis no hover. Hero e galeria usam contain. O zoom consulta a resolução nativa registrada. Khamrah representa a coleção árabe; a seção da loja perdeu a textura de papel/limão rejeitada.

As dez artes existentes de25ml ficaram fora da vitrine até confirmar a embalagem física. Os12 itens continuam listados por código, família, preço e WhatsApp; as duas entradas de coleção indicam Fotos em preparação. Os arquivos originais foram preservados, e a curadoria null impede sua restauração automática pelo extrator.

Não foi aplicado o cenário de IA ao produto: a foto ainda tem fundo original opaco, e uma montagem automática não garantiria a integridade do frasco. As fontes externas continuam provisórias para preview, com publicação comercial pendente. A revisão técnica está em aprovacao-imagens.json; ela não representa uma autorização de licença.

## Fontes consultadas

- [Yara, Lattafa](https://www.lattafa-usa.com/products/yara): a página inclui variantes; a fonte curada corresponde ao frasco100ml.
- [Yara Moi](https://www.thekingofparfums.com.br/produtos/lattafa-yara-moi/), [Asad Bourbon](https://www.thekingofparfums.com.br/produtos/lattafa-asad-bourbon/), [Khamrah](https://www.thekingofparfums.com.br/produtos/lattafa-khamrah/), [Eclaire](https://www.thekingofparfums.com.br/produtos/lattafa-eclaire-100ml-rosa/) e [Hawas Kobra](https://www.thekingofparfums.com.br/produtos/rasasi-hawas-kobra/): páginas da referência indicada pelo usuário; fontes de imagem e hashes no manifesto. Não foram copiados preços ou dados comerciais dessas páginas.

## Verificação

| Checagem | Resultado |
|---|---|
| npm test | 37 testes passaram |
| npm run test:e2e | 40 testes passaram |
| npm run test:e2e:seed | 8 testes passaram |
| npm run build | Passou |
| npm run lint | Passou sem avisos após corrigir variáveis do script |
| Cópia dos mestres | Hash igual ao da fonte; dimensões nativas preservadas |
| Extração do catálogo | 55 produtos; reaplica os seis caminhos e os12 null |
| Comparação com o seed original | Todos os campos comerciais e configurações preservados, excluindo apenas image_path |
| Layout em360/390/768/1024/1440px | Sem rolagem lateral; acordes fora da área da foto |
| Galeria de seis produtos em390/1440px |12 capturas; contain confirmado |
| impeccable detect em site/components | Nenhum achado automatizado |
| Revisão independente do lote | Sem achados relevantes; frascos atuais cabem no recorte de catálogo, hero/galeria usam contain |

A execução inicial do extrator não encontrou pymupdf no Python global. A validação foi concluída num ambiente isolado em retorno/revisao-imagens/python-env/, sem alterar o Python global. O extrator foi executado apenas como processamento do catálogo existente, sem edição generativa de imagens.

Lighthouse13.6 mobile padrão, simulação de rede/CPU, rodada isolada: desempenho96, acessibilidade100, LCP2513,14ms, CLS0 e TBT138ms. O LCP permanece ligeiramente acima da meta2500ms. O arquivo aceito é para-o-gpt/telas/imagens-lote1/lighthouse-mobile-isolado.json. A primeira rodada lighthouse-mobile.json coincidiu com capturas e não foi usada para aceitação. A nota automatizada de acessibilidade não comprova conformidade WCAG integral.

Revisão técnica com critérios impeccable, restrita ao lote: acessibilidade3/4, desempenho3/4, tema3/4, responsividade4/4 e consistência3/4, total16/20. Os limites são as fontes ainda heterogêneas fora do lote, o LCP acima da meta e as fotos físicas pendentes. O detect vazio não resolve essas pendências.

Capturas finais em para-o-gpt/telas/imagens-lote1/: home inteira em390/1440, cinco primeiras dobras, coleções,12 detalhes e verificacao-layout.json. O script aguarda o fade da gaveta antes de capturar. Capturas anteriores de diagnóstico permanecem em retorno/revisao-imagens/ e representam o estado anterior.

## Continuação

Curar fontes para os24 árabes que ainda usam cenários do catálogo, começando por Imperiale, Attar We Sal, Victoria, Raneen e os primeiros cards visíveis. Obter foto física e confirmar embalagem dos12 itens25ml. Continuar a composição de mobilidade e loja quando existirem fotos reais, resolver direitos das fontes e atingir a meta de LCP. O site ainda não recebeu todas as imagens finais.
