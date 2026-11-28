# Mobilidade Royal — execução local de 28/11/2026

## Direção aplicada

A página `/scooters` usa o hero conceitual já existente e acrescenta: apresentação consultiva, três tipos como orientação de pesquisa, vitrine de modelos cadastrados, pedido de busca livre pelo WhatsApp, etapas da proposta e perguntas frequentes. A LUVVE inspirou a fotografia protagonista e a leitura de produto com especificações/contato; a MotoChefe inspirou a separação clara dos tipos. Cores, tipografia, texto e componentes seguem a Royal.

As três categorias não são filtros nem afirmação de estoque. Cada uma abre uma consulta de WhatsApp identificando o tipo de interesse. O esquema atual de produto tem apenas `line=scooter`, uma foto, preço opcional e quatro campos de especificação. Até existir classificação por modelo, não atribuí produtos automaticamente às categorias. Todo card de scooter ativo aparece como `Sob consulta`; esgotado como `Indisponível`. A mensagem de WhatsApp pede confirmação de disponibilidade, prazo e valor final. O pedido livre solicita nome/link e cidade no próprio WhatsApp, sem formulário ou nova coleta no site.

## Inventário de mídia e conteúdo

| Item | Situação | Uso |
|---|---|---|
| Hero `hero-mobilidade-*` | Conceitual, origem já registrada em `site/public/brand/ORIGEM.md` | Abertura com legenda visível |
| `scooter-cidade-conceito-v1.webp` | Conceitual, origem já registrada | Estado vazio com legenda visível |
| Fotos LUVVE | Sem autorização comercial documentada | Pesquisa visual; não baixadas nem publicadas |
| Fotos MotoChefe | Sem autorização comercial documentada | Pesquisa visual; não baixadas nem publicadas |
| Modelos e preços Royal | Nenhum confirmado no seed atual | Estado “Modelos em curadoria” |

Não foram alterados banco, Storage, painel remoto ou deploy. Nenhum produto de terceiros foi apresentado como oferta Royal.

## Próxima evolução de dados

Quando a Royal confirmar fornecedores e modelos, cadastrar por veículo: fabricante, nome exato, variante/cor, classe documentada, status comercial, preço final aprovado, potência/bateria/autonomia com origem e condições de medição, documento/placa quando conferidos, fotos licenciadas com comprovação e resolução nativa. O esquema atual não comporta galeria nem estados `sob encomenda`/`em consulta` distintos; preparar migração e formulário móvel do painel antes de prometer esses recursos. Preservar `id`, RLS e rotinas de upload. Validar migração localmente e pedir autorização antes de aplicação remota.

## Critérios para publicar modelos

Confirmar oferta e condições com Deyvid; obter autorização comercial das fotos do fabricante/fornecedor; confrontar imagem com variante e cor; revisar ficha técnica e enquadramento regulatório do modelo; verificar preço, prazo, frete, garantia/assistência e disponibilidade. Registrar origem e hash no manifesto. Sem esses dados, manter o estado consultivo.

## Verificação local

Capturas: `2026-11-28-scooters-390.png` e `2026-11-28-scooters-1440.png` nesta pasta. A página respondeu 200 nas duas larguras, com três links de categoria e sem rolagem horizontal. Teste sem JavaScript confirmou título, WhatsApp e FAQ visíveis. `npm test`: 64/64; `npm run lint`: passou; `npm run test:e2e`: 59/59; `npm run test:e2e:seed`: 8/8; após o ajuste final das categorias, os cinco testes direcionados da página passaram e `npm run build` concluiu.

Lighthouse mobile local do build final em `http://localhost:3002/scooters`: performance 96, acessibilidade 100, LCP 2.749 ms, CLS 0, TBT 74 ms. É uma execução de laboratório, não dado de campo. A meta do projeto para LCP é ≤2.500 ms e continua pendente nesta página.
