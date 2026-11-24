> DIREÇÃO MAIS RECENTE: ler primeiro docs/design/2026-11-24-correcao-direcao-hero.md. O hero em blocos e o estudo de showroom/Yara foram rejeitados. Este documento contém propostas anteriores que devem ser adaptadas à composição gráfica solicitada.

# Royal Imports — marca verde, hero de campanha e página de scooters

> Execução futura: usar writing-plans/executing-plans, frontend-design, impeccable, emil-design-eng, animate e humanizer conforme o trabalho. Este documento planeja a reconstrução; não afirma que ela já foi aplicada.

**Objetivo:** transformar a home em apresentação visual da Royal Imports e caminho para perfumes/WhatsApp, com mobilidade apresentada no hero e aprofundada em página própria.

**Arquitetura:** preservar Next16/React19/Tailwind4/PostCSS e as integrações existentes. Home institucional com campanha, catálogo atual e loja. Nova rota /scooters reutiliza dados, componentes e regras comerciais existentes. Estados de animação ficam próximos do componente; dados e filtragem permanecem compartilhados.

**Fonte de requisitos:** retorno do Ícaro de24/11/2026. Prompt completo em docs/prompts/ROYAL-CAMPANHA-V3.md. A direção nova supera a paleta sem verde e o posicionamento de scooters no fim da home. Preserva a diferença entre categoria e produto.

## Diagnóstico confirmado

- Produção local3111: antes/depois de 7,2 s, o hero continuou Yara; zero botões de slide; reduced motion=false.
- HomePage escolhe destaques ativos com foto; se nenhum existir, cai para apenas um perfume. HeroShowcase só gira com mais de um slide. A evidência confirma uma única opção renderizada, sem concluir se a origem é marcação única ou ausência de destaques no banco.
- A implementação possui carrossel, estados de pausa e testes com múltiplos destaques. “Não gira” no preview não comprova que esse mecanismo esteja quebrado; revisar a seleção real.
- Categorias atuais têm boa separação funcional, mas os quadros/tipografia/composição foram rejeitados. Preservar comportamento, reconstruir apresentação.
- A rota /scooters ainda não existe. Atualmente a seção fica no final da home. Backend e painel já existem; não planejar recriá-los.

## Arquivos e responsabilidades

- Alterar components/HomePage.tsx: sequência da home, seleção da campanha e remoção da seção extensa de scooters.
- Criar lib/catalog/hero-slides.ts: fila pura/determinística, prioridade aos destaques e complemento de elegíveis até três, sem duplicatas e sem alteração de dados.
- Alterar components/sections/Hero.tsx e HeroShowcase.tsx: campanha conjunta, copy, transições, controles e compra contextual.
- Alterar components/sections/Header.tsx e Footer.tsx: hrefs entre páginas, navegação ativa e assinatura.
- Alterar components/sections/CollectionSelector.tsx e PerfumeShowcase.tsx: faixa de escolha sem quadros, estado verde e hierarquia do catálogo; preservar keyboard/hash/detail.
- Criar app/scooters/page.tsx; adaptar sections/Scooters.tsx para uso nessa página, com estado vazio/ativo e metadata própria.
- Alterar app/globals.css, DESIGN.md e .impeccable/design.json: tokens verdes, escala tipográfica, superfícies, breakpoints e curvas.
- Manter lib/catalog/collections.ts como fonte dos nomes e formatos do painel/vitrine/WhatsApp.
- Alterar site-origin/sitemap somente conforme a estrutura atual de app/sitemap.ts e as regras existentes de indexação.
- Atualizar testes em tests/unit e tests/e2e; assets e procedência em public/brand e ORIGEM.md.

Confirme caminhos/imports no início da execução; não sobrescreva trabalho simultâneo.

## Tarefa1 — contrato visual e material da campanha

1. Capturar estado atual em 390/1440; ler referências e os anexos originais. Não recomeçar o inventário de todas as fotos.
2. Atualizar contrato com verde#082A22 proposto, off-white/grafite/dourado existentes e vermelho de mobilidade. Conferir contraste no uso concreto.
3. Definir composição desktop com marca/copy, perfumes reais e menção visual à scooter; mobile com a mesma hierarquia sem comprimir o frasco ou esconder a categoria de negócio.
4. Se necessário, gerar só cenário. Integrar produtos reais por camadas com Next/Image; dimensionar sem deformação. Identificar scooter conceitual.
5. Salvar procedência e especificação das imagens. Conferir a composição em primeira dobra antes de expandir para as outras seções.

**Aceite:** Royal, perfume e mobilidade reconhecíveis; título compreensível e ações claras. Corpo 16–18 px, auxiliares normalmente ≥14 px. Nome/volume e preço verdadeiros; nenhuma inscrição de produto regenerada.

## Tarefa2 — seleção e interação do hero

1. Testar o helper antes de implementar: sem elegíveis; um; um destaque mais outros ativos; múltiplos destaques; oculto/esgotado/sem foto; duplicidade; ordenação estável.
2. Priorizar destaques; completar até três com perfumes ativos com foto. Não consultar/mutar o banco diretamente só para habilitar o efeito.
3. Reconstruir hero com copy “Perfumes marcantes. Novos caminhos.” como ponto de partida. Comparar a leitura real e ajustar a redação ao conjunto, sem aumentar o texto.
4. Manter preço de um perfume real e WhatsApp correspondente desde o HTML inicial. Deixar “Explorar perfumes” e “Conhecer scooters” como navegação.
5. Implementar anterior/próximo, seleção, pausa, trocas de 200–350 ms e temporização inicial de 6 s. Pausar com foco/hover, aba escondida e hero fora da tela; movimento reduzido permite troca manual.
6. Carregar a primeira imagem com prioridade; baixar a próxima sem disputar os recursos críticos. Reservar proporções para evitar CLS.

**Aceite:** uma seleção nunca mistura preço de um produto com foto/WhatsApp de outro. Quando existem vários elegíveis, a produção demonstra a troca. Com um, a campanha continua completa. Preço, texto e ação nunca aguardam animação.

## Tarefa3 — página de mobilidade e links

1. Escrever testes de navegação home→/scooters e retorno a /#perfumes e /#loja, além de metadata/estado ativo.
2. Criar a rota usando getCatalog e regras existentes. Mostrar imagem conceitual/status de espera com zero scooters ativas; com cadastro válido, mostrar produtos reais e dados disponíveis.
3. Remover a seção extensa de mobilidade da home; manter sua entrada visual no hero e link no menu/rodapé.
4. Adicionar /scooters ao sitemap apenas quando o site puder ser indexado; preservar preview noindex e canonical condicionado ao domínio configurado.
5. Preservar segurança, dados do painel e WhatsApp. Não derivar alegações legais da referência MotoChefe.

**Aceite:** nenhum link aponta para #scooters inexistente. Cabeçalho funciona nas duas páginas e a nova rota responde diretamente. “Chegando em breve” não apresenta especificação inventada.

## Tarefa4 — categorias, leitura e superfícies

1. Preservar testes de categoria sem modal, limpeza de filtros, busca global, teclado e retorno de foco do produto.
2. Substituir os quadros por uma faixa compartilhada de escolha: títulos destacados, indicador verde animado discretamente, formatos claros e resumo da opção ativa. Sem preço/foto de SKU no seletor.
3. Desktop: opções alinhadas num único conjunto, sem grandes cartões vazios. Mobile: nomes completos legíveis, alvos≥44px e interação sem produzir rolagem lateral da página. Orientação ARIA acompanha a disposição.
4. Aproximar resultado e seleção; reduzir a distância entre navegação e primeira linha de perfumes. Busca/ordem/filtros continuam reconhecíveis.
5. Revisar a página inteira: hierarquia dos preços, textos auxiliares, margens, áreas tonais verdes/neutras e transições. Preservar dados comerciais atuais.
6. Manter CTA de ajuda próximo do catálogo e WhatsApp fixo acessível, sem cobrir produtos.

**Aceite:** categoria difere visual e funcionalmente de produto; seleção é imediata; texto essencial legível em 360 px; cores criam ritmo e presença de marca sem tingir a fotografia.

## Tarefa5 — movimento e validação final

1. Revisar abertura/fechamento da gaveta, troca de categoria, feedback dos botões e entrada das seções. Preferir opacity/transform; sem rolagem presa, longas cenas obrigatórias ou animação em toda linha de texto.
2. Garantir conteúdo visível sem JS e reduced motion; movimento não pode bloquear o LCP, foco ou compra. Validar toque/teclado e interrupção rápida.
3. Rodar npm test, npm run test:e2e, npm run test:e2e:seed, npm run lint e npm run build. Não compartilhar a porta 3000 ou sobrescrever build de outra sessão; configurar porta exclusiva quando necessário.
4. Capturar home e /scooters em 360/390/768/1024/1440. Conferir dobra, catálogo selecionado, produto aberto, estado vazio e página de scooters.
5. Medir Lighthouse mobile sobre next start, com dados identificados e sem outros testes de navegador concorrentes. Registrar rodadas e mediana; meta≥85, LCP≤2,5 s, CLS≤0,1. Não usar resultados antigos como atuais.
6. Fazer critique/audit/detect do resultado, corrigir achados relevantes e atualizar DESIGN.md, surface brief, ORIGEM e progresso. Aplicar humanizer à copy final.

**Entrega:** links locais funcionais das duas páginas, capturas e relatório verificável. Sem deploy, criação de serviço remoto ou alteração de preço nesta execução.

## Copy e limites da pesquisa

As frases propostas são redação original para esta direção; não são promessa testada de conversão. MotoChefe contribui com a separação de mobilidade/modelos; Atlântico com grupos de catálogo; Lattafa com coleções e ações distintas de ver/comprar. O leitor textual não comprova a qualidade visual de animações dessas referências: na execução, inspecionar telas antes de afirmar semelhança. Endereços e fontes estão no prompt. Não importar estatísticas, slogans, alegações técnicas ou preços de concorrentes.
