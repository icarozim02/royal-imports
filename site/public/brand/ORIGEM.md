# Origem dos materiais visuais

Recebidos do Ícaro em 23/11/2026. Os quatro PNGs em `para-o-gpt/retorno/` são **gerados por IA, provisórios e referências de direção**, não fotografias comerciais dos produtos ou da loja:

- referencia-showroom-scooter-perfumes.png — composição de showroom e mobilidade.
- referencia-colecao-perfumes.png — composição editorial de perfumaria.
- referencia-scooter-vermelha.png — mobilidade conceitual; modelo não confirmado.
- referencia-identidade-royal.png — moodboard de identidade; não é arquivo original do brasão.

O prompt mestre foi preservado em `para-o-gpt/retorno/prompt-mestre-royal-imports.txt`. Sua direção foi adaptada ao PRODUCT.md: paleta clara, perfume real no hero, scooters em breve, sem inventar produtos ou fachada.

As fotos em `/catalog/` são recortes do catálogo PDF e das artes fornecidas, produzidos por `tools/extract_catalog.py`; provisórias até as fotos padronizadas do Deyvid. Não foram regeneradas por IA nesta sessão.

## Assets integrados nesta sessão

| Arquivo em /brand/ | Origem | Uso | Status |
|---|---|---|---|
| papel-olfativo.webp | IA: `retorno/editorial-fitas-materias-primas.png`, gerado nesta sessão | Hero e textura institucional | Provisório |
| bergamota.webp | Recorte da mesma imagem gerada por IA | Coleções, universo cítrico | Provisório |
| baunilha.webp | Recorte da mesma imagem gerada por IA | Coleções, universo floral/gourmand | Provisório |
| madeiras.webp | Recorte da mesma imagem gerada por IA | Coleções, universo amadeirado | Provisório |
| scooter-conceito.webp | Recorte de `referencia-showroom-scooter-perfumes.png`, fornecida pelo Ícaro e gerada por IA | Scooters em breve; legenda conceitual visível | Provisório; não representa modelo à venda |
| royal-crest.svg | Vetor autoral recriado por Codex a pedido do Ícaro, a partir do moodboard (coroa, escudo e R) | Header e rodapé, sem aplicação nos produtos | Provisório para avaliação; não é o original |

Os estudos de frasco gerados por nós nesta sessão não foram integrados ao catálogo. As fotos externas não foram regeneradas nesta sessão; sua autoria e eventual uso de IA na origem não são certificados. As imagens de matérias-primas são editoriais: não indicam que todos os produtos de uma coleção tenham as mesmas notas. O manifesto `manifest.json` registra dimensões, destinos e textos alternativos. Prompt de geração em `prompt-editorial.txt`.

## Rodada V2 — fontes e estudos

- `yara-studio.webp`: recorte retangular otimizado da imagem de produto publicada em https://www.lattafa-usa.com/products/yara, arquivo de origem https://www.lattafa-usa.com/cdn/shop/files/1_7682153c-2dce-4b60-a9e6-20557f8502cf.png?v=1747500015&width=1946. Consulta em 23/11/2026; original 1500 × 1500 px, recorte 540 × 1060 px. Nenhum desenho de embalagem ou rótulo foi regenerado. Status: referência/fonte oficial para preview local, autorização de uso comercial a confirmar antes de publicação. Preço Royal preservado no seed. O extrator conserva essa curadoria quando o arquivo estiver presente.
- `para-o-gpt/retorno/yara-estudo-ia-nao-publicar.png`: estudo gerado por IA a partir da imagem antiga. **Rejeitado** para uso comercial por modificar inscrições e produzir bordas inadequadas. Não integrado ao site.
- `papel-olfativo.webp`: retirado do hero por orientação do Ícaro; permanece como apoio secundário. As referências principais da V2 são MotoChefe e Atlântico Stor. Pesquisa e prompt em docs/design/2026-11-23-pesquisa-v2.md e docs/prompts/ROYAL-IMPORTS-PROMPT-MESTRE-V2.md.

## The King of Parfums — curadoria de 23/11/2026

18 arquivos `king-*.webp` incorporados somente ao preview local, a pedido do Ícaro. Fontes de página/CDN, dimensões e SHA-256 no manifesto. Originais guardados em `para-o-gpt/retorno/king-of-parfums/`; comparação visual em quatro pranchas. Arquivos copiados sem redesenho, regeneração, remoção de marca ou alteração de proporção. Autoria/uso de IA na fonte não confirmados; não declarar fotografias originais licenciadas. **Direitos de publicação comercial pendentes.** Preços, notas, fabricantes e volumes Royal não foram substituídos pelos dados da referência.

Yara mantém a fonte oficial Lattafa. The Kingdom e Musamam White Intense não foram trocados por divergência visual de embalagem. Volumes/marcas conflitantes e produtos sem correspondência seguem no relatório de confronto. Não aplicar fotos de 100 ml à Brand/Arabic Collection de 25 ml.

Galeria adicional: `king-asad-bourbon-package.webp` (1000×1000), fonte de página/CDN e hash no manifesto. Mostra frasco e embalagem do Asad Bourbon 100ml, conferidos contra a foto principal. Uso provisório local, direitos pendentes. Doze outras imagens secundárias consultadas não foram integradas por repetirem o enquadramento ou terem resolução menor. Não foram criados ângulos artificiais.

`site/app/icon.svg`: cópia do brasão vetorial autoral provisório para o ícone do navegador. O favicon padrão Next foi arquivado em retorno/favicon-next-original.ico.

## Coleções — revisão após retorno visual

As imagens baunilha/madeiras/bergamota foram retiradas da seção Collections por rejeição do Ícaro. A seção reutiliza `king-asad.webp` (origem/direitos acima), `/catalog/arabic-a020.webp` e `/catalog/brand-329.webp` (artes fornecidas no catálogo, provisórias). Não foram gerados frascos, alteradas etiquetas ou atribuídas embalagens100ml às linhas25ml. O enquadramento usa contain.

## Revisão integral das imagens — 23/11/2026

O uso de uma arte fornecida no catálogo não confirma a embalagem física. As dez artes disponíveis das linhas25ml precisam dessa confirmação; Brand267 e427 estão sem foto. A031 apresenta divergência entre o nome da coleção na caixa e no frasco. Não usar foto100ml como substituição. Inventário de55 produtos e79 arquivos públicos em docs/design/2026-11-23-inventario-imagens.md; direção e plano em docs/design/2026-11-23-direcao-imagens.md e docs/superpowers/plans/2026-11-23-royal-imagens.md.

`para-o-gpt/retorno/revisao-imagens/estudo-fundo-estudio-v1.png`: cenário vazio gerado por IA com imagegen integrada nesta revisão, provisório, sem frasco, letras ou logotipo. Original em C:/Users/Icaro/.codex/generated_images/01a209e1-949e-7bc0-ac43-710ccebadb6e/exec-abcfeba9-d747-41c0-9e92-cdb2420efa94.png. Prompt exato em docs/prompts/ROYAL-IMAGENS.md. Não integrado ao site.

`prancha-padrao.png`, na mesma pasta de revisão: captura de composição HTML com seis fotos existentes preservadas, sem edição generativa do produto. Estudo de apresentação, sem autorização comercial adicional sobre as fontes. Nenhum frasco novo foi gerado nesta revisão.

## Primeiro lote aplicado ao preview

`products/yara-studio-v1.webp`, `products/yara-moi-studio-v1.webp`, `products/asad-bourbon-studio-v1.webp`, `products/khamrah-studio-v1.webp`, `products/eclaire-studio-v1.webp` e `products/hawas-kobra-studio-v1.webp` são cópias binárias das fontes locais curadas já documentadas. Não houve recorte novo, reamostragem, geração ou alteração do frasco. Manifesto registra source_file/source_sha256/sha256 e dimensões nativas. Originais duplicados para consulta em retorno/revisao-imagens/originais/. A fonte Yara tem540×1060; as outras cinco1000×1000. Não foram ampliadas para1600px.

O cenário de IA continua como estudo separado e não foi composto com os frascos. Não gerar sombras ou transparência por mistura de cores sobre os rótulos. A apresentação foi ajustada no CSS, mantendo proporções e contain em hero/galeria.

As dez artes disponíveis de25ml foram retiradas da vitrine por falta de confirmação da embalagem física, preservadas em public/catalog/ e relacionadas em docs/design/aprovacao-imagens.json. As12 unidades25ml continuam disponíveis por código, família e WhatsApp, com foto pendente. O extrator reaplica image_path:null explicitamente para impedir a volta automática dessas artes. A revisão técnica local não concede licença comercial às fontes externas.

## Segundo lote aplicado ao preview

Onze principais em products/{id}-studio-v1.webp: Fakhar Rose, Victoria, Angham, Tharwah Gold, Fakhar Black, His Confession, The Kingdom, Attar We Sal, Vulcan Feu, Tiara e Bad Femme. Sete fotos adicionais products/{id}-package-v1.webp correspondem aos primeiros sete itens dessa lista, de fonte Lattafa. Páginas, URLs das imagens, dimensões, bytes e hashes individuais no manifesto; confronto em docs/design/2026-11-23-lote2-imagens.md.

PNG/JPEG convertidos para WebP sem perdas, sem mudar recorte, dimensão, cor, luz ou inscrições. A igualdade dos pixels RGBA decodificados foi exigida pelo pipeline; hashes source_pixel_sha256/pixel_sha256 documentam o resultado. Os três primários King já em WebP foram copiados byte por byte. Nenhuma imagem de produto foi gerada por IA nesta etapa. A autoria e o uso de IA na própria fonte externa não são certificados por essa conferência.

Lattafa: sete primários e sete conjuntos com caixa, todos1500×1500. King: Attar Al Wesal, Vulcan Feu e Tiara Pink,1000×1000. Oscar Fragrances: B.A.D Femme,1600×1600. Aliases de nome e correspondência física conferidos nas pranchas; nomes e dados Royal preservados. Uso provisório no preview, autorização comercial pendente.

Restam13 árabes com imagens antigas, detalhados em docs/design/confirmacoes-deyvid-catalogo.md. As fontes de80/85/90/105ml ou de outra marca/variante não foram atribuídas automaticamente ao cadastro100ml Royal.


## Mobilidade — 24/11/2026

scooter-cidade-conceito-v1.webp: imagem gerada por IA com imagegen integrada, provisória. Original1536×1024 em para-o-gpt/retorno/scooter-cidade-conceito-v1.png. Exportação1200×800 WebP(q85), sem recorte, via tests/prepare-mobility-image.mjs. Scooter vermelha sem marca em pátio claro, sem texto, sem perfume e sem alegação de modelo em estoque ou lugar real. Legenda visível: Imagem conceitual gerada por IA. Modelos a confirmar. Substitui scooter-conceito na seção de mobilidade; o arquivo antigo fica no acervo. Prompt em docs/prompts/ROYAL-IMAGENS.md.

A revisão de categorias retirou fotos de produtos dos controles de categoria. Não gerou nem alterou frascos. Catálogo de produção pode ter atualizações do painel posteriores aos lotes locais; os números históricos dos relatórios não substituem o conteúdo atual do banco.


## Campanha escolhida pelo Ícaro —24/11/2026

hero-royal-desktop-v1.webp(1672×941,122874bytes) e hero-royal-mobile-v1.webp(941×1672,86100bytes): adaptações por IA da imagem401f58ab escolhida explicitamente pelo usuário. Originais e referência em para-o-gpt/retorno/campanha-referencia-escolhida/. Geração com ferramenta imagegen integrada, sem API/CLI externo. Exportação WebPq85 sem ampliação pelo script tests/prepare-campaign.mjs; hashes no manifesto.

Desktop: preservar composição taupe/grafite, scooter vermelha completa, trio de perfumes secundário e luz; remover toda interface/logo/título/botão, reconstruindo parede vazia. Mobile: mesma campanha em9:16, parte superior vazia para HTML, scooter e perfumes completos na parte inferior. Não acrescentarYara, marcaRoyal nos produtos ou especificações. Prompts associados no relatório docs/design/2026-11-24-campanha-referencia.md e histórico da ferramenta.

Status: cena conceitual de IA provisória, não prova embalagem original, fabricante, modelo, estoque ou loja real. A identificação visível da composição permanece no hero. Não reutilizar como fotografia de um SKU. Fotos reais do catálogo mantidas. Estudos anteriores Yara/showroom não foram integrados.
