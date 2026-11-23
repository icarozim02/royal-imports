# Imagens Royal Imports: revisão e padrão de produção

Revisão de 23/11/2026. Texto revisado com a skill humanizer. A prioridade é reconhecer o produto e perceber uma mesma loja ao percorrer a página.

Este documento registra o diagnóstico e o contrato de produção. O estado posterior está nos relatórios2026-11-23-lote1-imagens.md e2026-11-23-lote2-imagens.md:30 árabes com fonte curada,13 com imagem antiga e12 itens25ml aguardando foto física. The Kingdom masculino dourado foi localizado e integrado no lote2, resolvendo aquela divergência específica.

## O que foi examinado

Página inteira em 390 e 1440 px, imagens principais dos 55 produtos, imagem adicional da galeria, imagens editoriais, brasão e arquivos antigos ainda presentes em public. São 79 arquivos públicos: 57 com referência detectada e 22 sem referência atual no seed, galeria ou código estático. O ícone em app/icon.svg repete o brasão e foi conferido pelo arquivo-fonte.

Há 53 produtos com imagem e dois sem foto: Brand 267 e 427. Entre os 53, 19 usam fontes externas identificadas, 24 árabes ainda usam imagens do catálogo e dez usam artes das coleções de 25 ml. A origem dessas artes não comprova que o recipiente desenhado seja a embalagem física vendida.

O [inventário por produto e arquivo](2026-11-23-inventario-imagens.md) registra o destino de cada material. Capturas e pranchas ficam em para-o-gpt/retorno/revisao-imagens/. As capturas completas mostram a navegação inicial; as pranchas cobrem também os produtos ocultos por paginação e abas.

## Diagnóstico da página

| Parte | Problema observado | Tratamento previsto |
|---|---|---|
| Header e rodapé | Brasão coerente entre si, ainda provisório | Preservar o SVG; definir tamanhos mínimos e contraste. Não rasterizar a assinatura nem gerar letras por IA |
| Hero Yara | Foto reconhecível, mas fundo retangular e campos de cor competem com a cena; o título grande atrás do frasco exige cuidado | Usar fotografia fiel com recorte validado ou seu fundo original contínuo. Composição própria desktop/mobile, preço e texto em HTML |
| Coleções | Asad claro, Spectro marrom e Brand 329 azul parecem três campanhas de lojas diferentes | Mesmo cenário e escala óptica; representantes 25 ml só após confirmação física. Código tipográfico quando faltar foto confiável |
| Faixa de marcas | Texto vetorial, sem problema de fotografia | Manter em HTML; não buscar logos aleatórios com espessuras e fundos diferentes |
| Destaques horizontais | Yara recortado alto, Yara Moi pequeno dentro do quadrado, Raneen com cenário carregado | Uniformizar altura percebida e linha de apoio; selecionar apenas fontes aptas para destaque |
| Vitrine e filtros | Fotos com mão, fundos naturais, estúdio, folhagens, bordas e selos; produto ocupa áreas diferentes | Uma apresentação de catálogo. Remover a moldura dupla e levar acordes para fora da área da imagem |
| Detalhe e zoom | Resolução e enquadramento variam; só uma foto adicional curada | Preservar contain, proporção e navegação. Zoom só em fontes com detalhe suficiente; não fabricar verso ou ângulo |
| Yara Moi, nota por nota | Foto pequena dentro de área grande; fundo original aparece | Reenquadrar sem esticar; equilibrar foto e notas. Usar o mesmo arquivo mestre do produto |
| Scooters | Showroom gerado, escuro e quente, quebra o padrão claro; veículo ainda não confirmado | Reservar fotografia de modelo real em ambiente claro. Até existir, manter identificação de conceito e não apresentá-lo como estoque |
| Por que comprar | Ícones já seguem uma família; bloco escuro tem bastante peso | Manter vetores e coerência de traço; avaliar fundo claro na implementação. Não inventar selos de certificação |
| Loja | O antigo papel/limão ainda aparece como textura; não mostra a loja | Retirar a textura rejeitada. Usar bloco gráfico limpo até receber fachada/interior reais. Não gerar uma loja atribuída a Planaltina |
| FAQ | Não aparece com os dados atuais; não precisa de imagem decorativa | Manter texto acessível quando houver conteúdo. Nenhuma foto para preencher espaço |

Três fontes especialmente frágeis: Club de Nuit Imperiale 201×251, Attar We Sal 246×247 e Victoria 247×296. Não servem para hero ou zoom. Há 35 imagens principais com lado menor que 800 px; isso é uma triagem, não reprovação automática. O recorte de Yara tem 540×1060 e precisa ser avaliado pela área efetiva de exibição e densidade da tela.

Infinity Gold contém notas escritas no cenário; Attar We Sal tem marca d'água visível. Nos arquivos substituídos, Delilah traz selo e Yum Yum traz letreiro de cenário. Essas peças não devem voltar ao catálogo por fallback. Não apagar marcas d'água: obter outra fonte autorizada. Em A031, a caixa diz Brand Collection enquanto o frasco diz Arabic Collection; confirmar o produto antes de tratar a arte.

## Direção das imagens

Estúdio claro com produto dominante. Fundo próximo de #F8F8F6, tipografia grafite #1E2023 no front-end e dourado #A7834B restrito à assinatura ou a um pequeno detalhe de cenário. A cor do vidro, líquido, tampa e embalagem permanece a do fabricante. Vermelho de interface continua reservado à mobilidade.

O catálogo usa fundo contínuo e sombra de apoio discreta. Campanhas podem usar um único plano arquitetônico claro, sem acrescentar flores, cítricos, madeira, fumaça ou tecido. O impacto vem da escala do frasco, do contraste com o espaço e da composição da página. Não repetir um pedestal em cada card.

| Uso | Formato do arquivo/apresentação | Composição |
|---|---|---|
| Catálogo | Mestre quadrado até 1600×1600; área de exibição 4:5 | Objeto inteiro, eixo vertical preservado, base próxima de 85% da altura. Altura óptica alvo 68–76%, ajustada para frascos largos |
| Coleção | Quadrado; mesma fonte do produto quando aprovada | Um frasco representativo por coleção, mesma luz, base e escala. Caixa apenas quando necessária à identificação |
| Hero | Fundo desktop 3:2 e composição mobile própria | Produto inteiro dominante, sem deformar para preencher. Nome, marca, preço e CTA em HTML |
| Destaque editorial | 4:5 com respiro de 8% | Mesmo frasco e cor do catálogo, recorte compatível com mobile |
| Galeria | Foto inteira em contain; quadro atual 5:4 | Frasco, frasco com caixa e detalhes somente quando existirem fotos reais correspondentes |
| Loja/mobilidade | Foto horizontal com recorte mobile definido por ponto focal | Preservar veículo, fachada e pessoas reais. Conceitos recebem legenda explícita fora da imagem |

Esses valores são metas de produção, ainda não aplicadas ao site. Não ampliar um arquivo pequeno para declarar que ganhou resolução. Guardar o original, sua dimensão e a dimensão exportada.

## Frasco e texto são invariantes

Conferir nome, fabricante, variante, concentração e volume antes de usar uma fonte. Preservar silhueta, proporção entre tampa e corpo, cor, transparência, líquido, relevos e todas as inscrições originais. O pedido de “só marca e nome” vale para textos acrescentados à composição: não autoriza apagar volume, árabe ou informações naturais da embalagem.

Não colocar Royal em perfume de terceiro. Não acrescentar slogans, ofertas, descritores, pseudoárabe ou letras decorativas à imagem. Brand Collection usa código e família no HTML, sem nomes de grifes proibidos. Não aplicar foto de 100 ml ao item de 25 ml.

IA pode criar um cenário vazio. A foto do produto permanece separada e precisa de recorte fiel antes da composição. Nunca pedir “recrie este perfume em alta qualidade”. Se a ferramenta alterar uma letra ou parte do frasco, rejeitar o resultado. O estudo anterior de Yara alterou o rótulo e continua rejeitado.

## Material criado nesta revisão

1. `prancha-padrao.html` e `prancha-padrao.png`: estudo de front-end com seis fotos existentes, carregadas sem edição, preços ou frases promocionais. Marca e nome ficam fora da foto. A prancha ainda mostra diferenças de fundo, nitidez e escala que precisam de trabalho na produção final.
2. `estudo-fundo-estudio-v1.png`: cenário vazio gerado com a ferramenta integrada imagegen. Não contém perfume, texto ou logotipo. É provisório e não foi aplicado ao site. O plano elevado só deve ser usado quando uma foto permitir integração fiel; não colocar um retângulo opaco sobre ele.
3. Inventários JSON/CSV, cinco pranchas de produtos, duas de arquivos substituídos, uma editorial e capturas atuais da home.

Os pilotos não equivalem a 55 imagens finais. O site permanece com os materiais anteriores enquanto este plano organiza a substituição por lotes.

A varredura de renderização abriu as três abas e toda a paginação em 390 e 1440 px: 43 imagens na aba Árabe, três na Arabic Collection e sete na Brand Collection, além dos dois fallbacks sem foto. Nenhuma dessas 53 imagens falhou no carregamento e não houve rolagem lateral nas seis combinações verificadas. Isso confirma o carregamento, não a qualidade ou a autenticidade das fotografias. O script de revisão passou no ESLint; não houve alteração nos componentes da página nesta etapa.

## Fontes e pendências

As fotos externas da Lattafa e The King of Parfums continuam com origem registrada; publicação comercial exige resolver os direitos de uso. A revisão não certifica autoria ou ausência de geração na fonte. Consultar docs/design/2026-11-23-confronto-king-of-parfums.md antes de buscar substituições: The Kingdom e Musamam apresentam divergências visuais; Durrat Al Aroos, Qaed Al Fursan e Club de Nuit têm conflitos de volume ou fabricante.

Para as 12 unidades de 25 ml, obter foto frontal da embalagem física de cada código, incluindo 267 e 427. Fotografar também a caixa, se fizer parte da venda. Pedir os originais, fundo liso, luz difusa, sem filtro, sem perspectiva extrema e com pelo menos 1600 px de altura útil do produto. Uma foto de confirmação simples pode resolver identidade antes da sessão fotográfica final.

Texto da direção e do plano passou pela humanizer: termos vagos, promessas de resultado e frases de efeito foram substituídos por instruções verificáveis. Não foram alterados preços, fatos comerciais ou nomes do catálogo.
