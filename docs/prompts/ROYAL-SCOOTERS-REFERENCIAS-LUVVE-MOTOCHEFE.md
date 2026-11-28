# Prompt de execução — Royal Imports | Mobilidade sob encomenda

## Objetivo

Evolua a página `/scooters` da Royal Imports para uma vitrine premium de mobilidade elétrica, pensada primeiro para celular. O cliente deve conseguir descobrir tipos e modelos, entender o que está realmente disponível, comparar dados confirmados e pedir pelo WhatsApp que a Royal procure um veículo específico no mercado. A Royal é a loja/intermediadora; não se apresente como fabricante nem como revendedora autorizada de marcas sem comprovação.

## Contexto obrigatório

Trabalhe no repositório existente. Leia `PRODUCT.md`, `DESIGN.md`, `PROJETO.md`, `site/AGENTS.md`, `docs/auditoria/2026-11-28-hardening-v2.md`, `site/app/scooters/page.tsx`, `site/components/sections/Scooters.tsx`, o esquema de produto e o painel admin. Preserve a home de perfumes, a identidade Royal, as integrações e os controles de segurança e privacidade. A compra continua no WhatsApp; não crie checkout, carrinho ou cadastro de cliente.

Hoje a página de mobilidade tem um hero, duas explicações de categoria, cards condicionais e estado vazio “Chegando em breve”. Os modelos, preços, fotos comerciais e especificações da Royal ainda precisam de confirmação. Não converta modelos de terceiros em estoque da Royal por inferência.

## Referências a estudar

1. LUVVE: https://luvve.com.br/ e https://luvve.com.br/produtos. Estude a entrada visual, agrupamento por categoria, navegação para modelos, uso de foto grande, galeria, especificações, diferenciais, preço e contato consultivo. A página consultada mostra filtros de categorias e fichas de produto com fotos e dados lado a lado.
2. MotoChefe: https://motochefebrasil.com.br/modelos/. Estude a hierarquia “Modelos”, a separação entre autopropelidos e ciclomotores e as subdivisões como scooters, bikes e triciclos. A página pode renderizar parte da vitrine via JavaScript; inspecione também no navegador em desktop e celular e registre capturas antes de decidir.

As duas referências orientam arquitetura de informação, proporção das fotos, ritmo de seções e clareza dos controles. Desenhe uma solução original da Royal. Não copie HTML, CSS, ícones autorais, textos, logotipos, identidade visual completa ou o arranjo pixel a pixel das referências.

## Imagens e direitos

Quero fotografias reais dos veículos, nítidas e em resolução adequada, com vista principal e, quando existirem, ângulos laterais e detalhes. Para cada modelo, procure primeiro material oficial do fabricante/importador ou kit de mídia do fornecedor. Confirme a autorização de uso comercial para a Royal antes de publicar ou incorporar a imagem ao catálogo final. Registre URL de origem, titular, licença/autorização, modelo/variante/cor, resolução nativa, data de consulta e hash no manifesto de imagens. Guarde o comprovante da autorização fora do repositório público, se necessário.

Pode baixar a maior versão disponível de imagens cuja reutilização esteja autorizada. Não remova marcas d'água, não use captura de tela como fotografia de produto, não amplie artificialmente arquivo pequeno, não altere inscrições nem troque a cor do veículo. Se não houver direito de uso ou correspondência exata com o modelo, mantenha a foto fora da versão publicável, sinalize a pendência e use um espaço editorial neutro ou uma imagem conceitual identificada como tal. Nunca apresente conceito de IA como produto real.

## Estratégia de conteúdo e estrutura

Crie uma proposta visual completa para `/scooters` e implemente-a localmente após inspecionar o estado atual. Planeje estes blocos, ajustando a ordem conforme a experiência real:

1. **Cabeçalho Royal:** marca visível; links Perfumes, Scooters e Loja; estado ativo; ação “Falar no WhatsApp”. Menu móvel simples, acessível e sem cobrir a vitrine.
2. **Abertura de mobilidade:** fotografia ou composição licenciada com o veículo inteiro, texto curto e duas ações: “Explorar modelos” e “Pedir um modelo”. Diga claramente que a Royal pode buscar opções sob consulta. Não prometa importação, prazo ou disponibilidade universal.
3. **Exploração por tipo:** mostrar somente categorias pertinentes à operação confirmada da Royal. Considerar “Scooters com banco”, “Autopropelidos” e “Ciclomotores” quando houver produtos reais dessas classes. Não criar categorias vazias só porque aparecem nas referências. Usar títulos e descrições que ajudem a pessoa a escolher, com contagem correta e estados de foco/seleção.
4. **Vitrine de modelos:** cards com foto limpa e grande, modelo, marca/fabricante quando confirmado, classe, estado comercial, preço Royal quando confirmado e CTA contextual. Estados separados: disponível, sob encomenda, em consulta e indisponível. Não chamar um item de “disponível” apenas porque há foto no site de terceiros.
5. **Detalhe do modelo:** galeria com miniaturas e navegação, ampliação limitada pela resolução real, especificações verificadas e fonte/observação para autonomia e demais números. Mostrar preço e condições apenas quando a Royal os aprovou. CTA “Consultar este modelo” envia ao WhatsApp nome, variante e origem do interesse. A pessoa deve voltar à mesma posição do catálogo.
6. **Pedido de busca:** bloco para quem viu um veículo em outro lugar. Ação “Quero encontrar outro modelo” abre WhatsApp com mensagem pronta pedindo nome ou link do modelo, cidade e preferência; sem coletar esses dados no site. Explique em duas frases o processo: a Royal verifica fornecedor, configuração, preço final, prazo, entrega e documentação antes de oferecer. Não prometa que qualquer veículo pode ser obtido.
7. **Orientação de compra:** explicar diferenças práticas entre tipos de veículo em linguagem simples. Toda afirmação sobre habilitação, placa, potência, velocidade e circulação deve ser revisada contra norma vigente e ficha do modelo específico antes da publicação. Não usar uma regra genérica para classificar automaticamente todos os produtos.
8. **Confiança e perguntas frequentes:** apenas compromissos reais e verificáveis sobre atendimento, entrega, garantia e assistência. Perguntas de disponibilidade, prazo, preço final, documentação e pós-venda devem apontar para confirmação individual quando necessário.
9. **Fecho:** CTA de atendimento com WhatsApp contextual e retorno para perfumes.

## Direção visual detalhada

Mantenha a identidade Royal: verde escuro `#082A22`, papel claro `#F8F8F6`, grafite `#1E2023`, dourado pontual `#A7834B`; vermelho `#BE262E` apenas como acento de mobilidade. Use tipografia do projeto, hierarquia forte e copy direta. Defina tokens de espaçamento consistentes: margem móvel de 16–20 px, desktop de 32–48 px, largura máxima de leitura e grades que evitem cartões apertados. Corpo em torno de 16–18 px; texto auxiliar legível; títulos responsivos sem quebrar palavras de forma estranha; botões com alvo mínimo de 44 px.

Fotografia com protagonismo: proporção estável por contexto, `object-fit: contain` para veículo inteiro nos cards e detalhes, fundos discretos que valorizem a silhueta, sem cortar rodas, banco ou guidão. O hero pode usar enquadramento editorial próprio com versões desktop/mobile, mas a foto de catálogo deve permanecer fiel ao produto. Dê respiro entre foto, nome, dados e ação. Ícones devem ter função clara: bateria, autonomia, potência, velocidade, localização, consulta e WhatsApp, com rótulo textual sempre que o significado não for óbvio. Use ícones coerentes com o sistema visual e com licença adequada.

Microinterações: resposta imediata de filtro, feedback de toque e hover discreto, transição curta na galeria, entrada leve de seção e estados de carregamento/erro. Respeite `prefers-reduced-motion`, teclado, leitor de tela e gestos de toque. Evite autoplay agressivo, paralaxe pesada e scroll preso. Priorize conteúdo e ação no 4G.

## Dados, painel e operação

Antes de alterar o banco, compare o esquema atual com os campos necessários: tipo/classe, marca, modelo, variante, cor, galeria, especificações, estado comercial, preço confirmado, observações e procedência da foto. Proponha a menor evolução compatível com o painel do Deyvid no celular. Mantenha IDs e produtos existentes. Não crie dados falsos para preencher a vitrine. Qualquer migração remota, publicação ou alteração em Supabase/Vercel precisa de autorização explícita; prepare scripts e evidências localmente para revisão.

Se ainda não houver modelos aprovados, entregue uma página visualmente resolvida com explicação da curadoria sob consulta, pedido de busca e conteúdo editorial correto. Modelos de LUVVE/MotoChefe podem aparecer num inventário privado de pesquisa, nunca como produtos Royal sem confirmação de fornecimento, licença da imagem, ficha técnica e condições comerciais.

## Entregáveis e verificação

- Mapa da página e justificativa curta das decisões extraídas de cada referência.
- Inventário de modelos e mídia com situação: aprovado, pendente de autorização, pendente de ficha, descartado.
- Layout implementado para desktop e celular; capturas da primeira dobra, categorias, card, detalhe e estado vazio.
- Fluxos de WhatsApp por modelo e por busca livre, com mensagens testadas.
- Atualização do manifesto/origem das imagens e do `DESIGN.md`.
- Testes relevantes, lint, build e inspeção nas larguras 360, 390, 768, 1024 e 1440 px; teclado, foco, movimento reduzido, carregamento lento e ausência de rolagem horizontal.
- Medição de performance mobile e relato dos números reais; observar a pendência anterior de LCP acima de 2,5 s. Não declarar a página pronta para produção se a meta e os direitos de mídia permanecerem pendentes.

Trabalhe no preview local. Ao concluir, liste o que foi implementado, o que depende do Deyvid/fornecedores e quais imagens ainda não podem ser publicadas. Não faça deploy nesta etapa.
