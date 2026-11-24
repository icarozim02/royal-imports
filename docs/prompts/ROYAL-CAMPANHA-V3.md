> DIREÇÃO MAIS RECENTE: ler primeiro docs/design/2026-11-24-correcao-direcao-hero.md. O hero em blocos e o estudo de showroom/Yara foram rejeitados. Este documento contém propostas anteriores que devem ser adaptadas à composição gráfica solicitada.

# Prompt de execução — Royal Imports: marca, campanha e navegação

## Missão

Reconstruir a apresentação da Royal Imports com uma identidade reconhecível, imagens fortes e uma navegação fácil de entender. A prioridade é a experiência visual no celular e no computador: composição, escala dos elementos, tipografia, contraste, movimento e ligação entre as páginas.

O cliente precisa reconhecer a Royal Imports, entender que ela trabalha com perfumes e mobilidade elétrica, escolher uma categoria e chegar ao WhatsApp com o produto identificado.

## Contexto e decisões mais recentes

Trabalhe no projeto existente, preservando catálogo, painel, integrações, segurança, compartilhamento e rastreamento já implementados. Leia PROJETO.md, PRODUCT.md, DESIGN.md, o surface brief e o plano docs/superpowers/plans/2026-11-24-royal-marca-campanha.md. Examine o código atual antes de propor arquivos novos: outras sessões também evoluíram o projeto.

O retorno mais recente do Ícaro substitui duas decisões anteriores: o verde passa a fazer parte da identidade do site, e scooters deixa de ser uma seção extensa no fim da home. A home apresenta as duas áreas no hero; o catálogo de perfumes continua abaixo; scooters ganha a rota /scooters, acessível pelo menu e pelo hero.

O hero atual, a frase “Perfumes árabes em Planaltina.”, o excesso de superfícies brancas e os três quadros de categoria foram rejeitados visualmente. A separação funcional entre categoria e produto continua válida: categoria troca a lista; produto abre detalhes.

## Direção visual

Use o brasão existente e a identidade verde/dourada como base. Proposta inicial: verde #082A22 em áreas de marca, off-white #F8F8F6, grafite #1E2023 e dourado #A7834B pontual. O vermelho #BE262E fica reservado à mobilidade. O verde deve organizar a composição: hero, detalhes de navegação e superfícies de transição. Preserve áreas claras para leitura e fotografia de produtos.

Crie contraste entre as seções com cor, imagem, escala e ritmo. Corrija espaços vazios sem função e margens desproporcionais. Evite repetir caixas retangulares em toda a página. Use tipografia com hierarquia clara; corpo de texto entre 16 e 18 px, títulos expressivos e informações auxiliares legíveis. Gelasio pode permanecer na assinatura Royal; a escolha tipográfica da interface deve ser conferida no navegador, inclusive no Android.

## Hero

Crie uma campanha da Royal Imports que apresente perfumes e uma scooter no mesmo conjunto visual. A marca precisa aparecer imediatamente. Use frascos reais do acervo, com proporções e inscrições preservadas. A scooter conceitual deve ser identificada como ilustração, sem sugerir modelo disponível.

Uma direção de copy para desenvolver: “Perfumes marcantes. Novos caminhos.” Texto de apoio: “Conheça os perfumes da Royal Imports e acompanhe as novidades em mobilidade elétrica.” Ações de navegação: “Explorar perfumes” e “Conhecer scooters”. Na oferta de perfume em destaque, mantenha nome, preço real e ação de compra pelo WhatsApp. Planaltina pode aparecer como informação de loja, fora do título principal.

A composição precisa funcionar com a primeira imagem estática e continuar interessante durante a rotação. Os perfumes podem alternar; a presença da mobilidade e da marca deve continuar clara. Preserve preço e compra disponíveis na primeira pintura.

O preview atual apresenta um único slide, Yara; sem mais de um slide a rotação não inicia. Revise a seleção de produtos antes de tratar isso como falha de animação. Proponha uma fila determinística com até três perfumes ativos com foto, priorizando os destaques do painel e completando com outros produtos elegíveis. Não altere marcações no banco para demonstrar o efeito. Quando houver apenas um elegível, ofereça uma campanha estática bem resolvida.

## Estrutura

Home: cabeçalho Royal → campanha perfumes/mobilidade → escolha de categoria → catálogo → ajuda no WhatsApp → loja/confiança → dúvidas, quando houver → rodapé.

Menu: Perfumes, Scooters e Loja. Na home, Perfumes e Loja são âncoras; Scooters abre /scooters. Na página de scooters, os links para perfumaria e loja voltam às âncoras corretas da home. Destaque a página ativa.

Categorias: Perfumes Árabes, Arabic Collection e Brand Collection. Explique a diferença em linguagem curta: frascos originais; coleção árabe 25 ml; perfumes por código 25 ml. Não atribua 100 ml a todos os produtos da primeira categoria. Preserve os nomes comerciais e os IDs do cadastro.

Redesenhe a escolha como uma faixa de navegação integrada ao catálogo, com títulos maiores, descrição da seleção e estado ativo verde. Retire as caixas atuais. Não use um único frasco com preço como se fosse a categoria inteira. Fotos de produtos aparecem na vitrine. A busca deve esclarecer quando pesquisa em todas as categorias; filtros precisam indicar seu efeito e permitir recuperação de um resultado vazio.

Na página /scooters, apresente mobilidade com imagem de destaque, status real e WhatsApp contextual. Enquanto não houver modelos ativos cadastrados, exiba “Chegando em breve” e permita pedir informações. Quando houver produtos, use os dados reais do painel. Não invente preço, autonomia, potência, velocidade, garantia ou exigência de habilitação.

## Imagens

Pode criar cenários e fundos com IA para fortalecer a campanha. Faça a montagem dos frascos reais no front-end, preservando os arquivos de produto. Não regenere embalagens, rótulos ou logotipos de terceiros. Não inclua texto dentro das imagens. Não aplique Royal em perfumes de outras marcas.

A imagem atual de scooter pode ser reaproveitada se funcionar na composição. Registre qualquer geração nova em site/public/brand/ORIGEM.md e no manifesto, com fonte, condição provisória e uso. Prepare versões e enquadramentos para mobile/desktop; não estique arquivos pequenos nem carregue todos os slides com prioridade alta.

## Movimento e interação

Defina movimento para cada função: entrada curta da campanha, troca de perfume, seleção de categoria, abertura/fechamento de detalhes, hover/press e revelação moderada das seções. Use transform/opacity e curvas consistentes. Preserve foco, conteúdo legível e continuidade quando a pessoa interromper uma transição.

Carrossel: avançar/voltar, seleção direta, pausa, gesto de toque quando apropriado e pausa fora da aba/viewport. Troque imagem, nome, preço e WhatsApp juntos. Sem autoplay com prefers-reduced-motion. A rolagem deve responder normalmente; não prender seções nem esconder conteúdo esperando uma animação.

## Limites e entrega

WhatsApp continua sendo o canal de compra. Preserve proteção de dados, validação do painel, CSP, autenticação, restrições de uploads e ausência de segredos no cliente. Não crie rastreamento nem coleta de dados novos nesta revisão visual. Não prometa ausência absoluta de vazamentos.

Execute localmente sem pedir confirmação de decisões rotineiras. Não faça deploy nem crie/migre serviços remotos nesta etapa. Consulte os dados e arquivos existentes antes de pedir informação ao Ícaro.

Antes de concluir, rode npm test, npm run test:e2e, npm run test:e2e:seed, npm run lint e npm run build em site/. Isole portas e builds quando houver outra sessão. Confira home e /scooters em 360/390/768/1024/1440 px, com teclado, toque, sem JavaScript e movimento reduzido. Verifique ausência de rolagem lateral e frascos cortados/deformados. Meça Lighthouse mobile em produção: performance≥85, LCP≤2,5 s e CLS≤0,1. Registre os números reais e qualquer meta pendente.

Apresente capturas completas e recortes da primeira dobra, categorias e página de scooters. Atualize DESIGN.md, surface brief e o histórico do projeto. Use humanizer na copy; retire frases genéricas, repetições e linguagem artificial.

## Referências consultadas em 24/11/2026

- MotoChefe: https://motochefebrasil.com.br/ — separação dos tipos de veículo e chamada para conhecer modelos. Não transportar especificações ou alegações para a Royal.
- Atlântico Stor: https://atlanticostor.com.br/ — títulos de categoria e produto/preço dentro de seu grupo. Não reproduzir checkout; Royal vende pelo WhatsApp.
- Lattafa: https://lattafa.com/ — apresentação de coleções e distinção entre ver produto e ação de compra. A copy proposta acima é original para a Royal.
- King of Parfums: referência de fotografia e catálogo já arquivada no projeto. A URL com mpage8 não abriu no leitor desta consulta; não afirmar que foi novamente inspecionada.
