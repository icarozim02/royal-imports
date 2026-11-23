# Segundo lote de fotografias

Revisão de23/11/2026. Foram pesquisados os24 árabes que ainda usavam a imagem original do catálogo. Onze receberam uma fonte de estúdio correspondente; sete também receberam fotografia com caixa. Restam13 itens sem substituição segura. Com o lote anterior,30 dos43 árabes usam fontes curadas; as12 unidades25ml continuam aguardando foto física.

## Arquivos integrados

| Produto Royal | Fonte | Principal | Galeria com caixa |
|---|---|---|---|
| Fakhar Rose | [Lattafa, Fakhar Women](https://www.lattafa-usa.com/products/fakhar) |1500×1500 |1500×1500 |
| Victoria | [Lattafa](https://www.lattafa-usa.com/products/victoria) |1500×1500 |1500×1500 |
| Angham | [Lattafa](https://www.lattafa-usa.com/products/angham) |1500×1500 |1500×1500 |
| Tharwah Gold | [Lattafa](https://www.lattafa-usa.com/products/tharwah-gold) |1500×1500 |1500×1500 |
| Fakhar Black | [Lattafa](https://www.lattafa-usa.com/products/fakhar-men) |1500×1500 |1500×1500 |
| His Confession | [Lattafa](https://www.lattafa-usa.com/products/his-confession) |1500×1500 |1500×1500 |
| The Kingdom | [Lattafa, versão masculina](https://www.lattafa-usa.com/products/the-kingdom) |1500×1500 |1500×1500 |
| Attar We Sal | [King, Attar Al Wesal](https://www.thekingofparfums.com.br/produtos/al-wataniah-attar-al-wesal/) |1000×1000 |Não adicionada: segunda fonte repete enquadramento |
| Vulcan Feu | [King](https://www.thekingofparfums.com.br/produtos/french-avenue-vulcan-feu/) |1000×1000 |Não adicionada: segunda fonte repete enquadramento |
| Tiara | [King, Tiara Pink](https://www.thekingofparfums.com.br/produtos/al-wataniah-tiara-pink1/) |1000×1000 |Não adicionada: segunda fonte repete enquadramento em menor resolução |
| Bad Femme | [Oscar Fragrances](https://oscarfragrance.com/en/products/bad-femme/) |1600×1600 |Uma foto disponível |

Fakhar Rose corresponde ao frasco rosé denominado Fakhar Women na fonte. Attar We Sal foi encontrado pela grafia Attar Al Wesal; corpo preto, relevo frontal, placa e tampa correspondem à imagem Royal. O frasco rosa Tiara do catálogo corresponde visualmente à referência Tiara Pink, sem alteração do nome cadastrado. The Kingdom usa a versão masculina dourada, resolvendo a divergência anterior com a página feminina rosa. Vulcan Feu100ml foi confrontado também com a [página French Avenue](https://uk.shopfrenchavenue.com/products/vulcan-feu-edp-100ml); a referência King escreve1OO ML com letraO. Não foi aplicado um conversor geral de volumes por semelhança.

## Preservação e apresentação

São18 novos WebP em site/public/brand/products/:11 principais e7 fotos de caixa. PNG/JPEG foram convertidos sem perdas, sem recorte, redimensionamento, reconstrução ou geração. O pipeline comparou os pixels RGBA decodificados de cada entrada com os do WebP final e exigiu igualdade. Os três WebP da King foram copiados sem alteração de bytes. Hashes da entrada, saída e pixels estão em manifest.json. Essa conferência preserva a fonte; não certifica a autoria fotográfica nem a autenticidade de um item em estoque.

Os sete primários Lattafa usam escala óptica1,15 no layout para compensar o espaço vazio da foto de origem. A escala é uniforme nos dois eixos; não estica o frasco. Galeria usa contain, com a mesma compensação; fotos com caixa têm escala1. Hero permanece com escala1. A revisão independente mediu os limites dos objetos e não encontrou cortes em4:5,3:4 ou no visor5:4, incluindo hover1,025.

As fotos continuam limitadas ao preview local, com direitos de publicação comercial pendentes. O cenário gerado por IA não foi aplicado. Preços, notas, marcas, volumes, disponibilidade e configurações Royal foram preservados; os nomes de fonte ficam apenas no registro de curadoria.

## Pesquisa e pendências

Os13 itens restantes e os dados a conferir estão em [confirmacoes-deyvid-catalogo.md](confirmacoes-deyvid-catalogo.md). São11 conflitos de volume/marca, uma divergência de embalagem e uma fonte de imagem ainda indisponível. Não foram substituídos por decants, kits, versão feminina, Sugar Crown, Elixir ou outro perfume de nome semelhante.

Raneen80ml na Lattafa, Infinity Gold105ml na Armaf e Turathi Blue90ml na Afnan ampliaram a lista de conflitos. Não foram corrigidos automaticamente no cadastro. O HTML público de Ameerat na Lattafa retornou desafio de acesso; a API pública respondeu403 e outras fontes retornaram limitação429. Não foram feitas tentativas de contornar esses bloqueios.

Fontes/metadados brutos, imagens recebidas, três pranchas de confronto e resultado de curadoria ficam em para-o-gpt/retorno/revisao-imagens/lote2/. Scripts:

1. site/tests/search-studio-remainders.mjs consulta a busca pública da referência e guarda o resultado.
2. site/tests/collect-studio-candidates.mjs obtém candidatos em cache e gera pranchas; não altera o catálogo.
3. site/tests/prepare-studio-batch2.mjs aplica somente o conjunto revisado e exige igualdade dos pixels. O arquivo manual B.A.D Femme é a imagem pública registrada acima, mantida no acervo de pesquisa.

O script do lote1 foi corrigido para preservar metadados e aprovações de lotes posteriores. A reexecução comparou seed, escala de apresentação e second_batch antes/depois, sem alterações. O extrator foi executado novamente e produziu55 itens, mantendo os novos caminhos e as pendências25ml.

## Validação

41 testes unitários,41 e2e de borda e8 com o catálogo real passaram. Build e lint passaram. O build em preview continua avisando que metadataBase não foi definido para as imagens sociais; domínio final permanece pendente. Não é uma autorização de publicação.

A revisão independente do lote não encontrou achados relevantes. impeccable detect em site/components retornou lista vazia. O teste de masters falhou nos caminhos antigos e passou após integrar as fontes com dimensões nativas e hashes de pixels.

Capturas de produção e relatório de layout em para-o-gpt/telas/imagens-lote2/: cinco larguras360/390/768/1024/1440 sem rolagem lateral ou acordes sobre a fotografia,22 detalhes principais e14 com caixa em390/1440, além da home inteira. Galerias preservam contain; o script aguarda o fade terminar antes de capturar.

Lighthouse13.6 mobile padrão, simulação de rede/CPU, rodada isolada após as capturas: desempenho93, acessibilidade100, LCP3046,12ms, CLS0, TBT112,44ms. Arquivo lighthouse-mobile-isolado.json na pasta do lote. LCP continua acima da meta2500ms. A nota96 e LCP2513ms pertencem ao lote1; não são resultado desta composição. Uma rodada isolada não atribui a diferença a uma causa específica.
