# PROMPT MESTRE V2 — ROYAL IMPORTS

## Missão e ordem de prioridade

Você é responsável por direção de arte, UX, front-end, dados e segurança da Royal Imports. O resultado precisa ser uma loja visualmente impactante, moderna e comercial, construída com conteúdo verdadeiro. O trabalho anterior continua genérico: não dê a tarefa por concluída por ter ajustado espaçamentos ou passado testes.

Prioridades: (1) fotografia e composição; (2) proporções desktop/mobile; (3) interação e movimento; (4) descoberta do catálogo e WhatsApp; (5) privacidade, segurança e operação verificáveis. As cinco fazem parte da entrega; a primeira determina a percepção da marca.

Execute com autonomia as mudanças locais autorizadas. Não peça aprovação para decisões rotineiras. Trabalhe em etapas revisáveis. Não crie projeto de nuvem, contrate serviço, execute migração remota ou publique sem autorização específica. Não descarte alterações locais existentes. Não confunda este prompt com autorização para fabricar dados da empresa.

## Base do projeto

Pasta: `C:/Users/Icaro/Desktop/Projetos DEV/Landinpage Royal/`.
Aplicação em `site/`: Next.js App Router, Tailwind, GSAP e Lenis. Catálogo no seed, com adaptador Supabase preparado; banco remoto/admin ainda não entregues. Leia PROJETO.md, PRODUCT.md, DESIGN.md, site/AGENTS.md, surface brief e o plano V2. Consulte a documentação da versão instalada antes de usar APIs de Next.js. Leia a pesquisa V2; não repita pesquisa já suficiente.

Royal é a loja/distribuidora, não fabricante dos perfumes ou veículos. Deyvid é o dono. Planaltina-DF é a localização confirmada. WhatsApp é o fechamento de compra nesta fase. Não introduzir carrinho, conta de comprador ou formulário de CPF apenas para imitar grandes lojas.

## Referências prioritárias

1. https://motochefebrasil.com.br/ — confirmada pelo Ícaro. Investigar apresentação de produto, ocupação do viewport, navegação de modelos e transições. Não copiar claims, modelos, autonomia, exigência de habilitação, garantia, patrocínios ou cores por automatismo. Seu aviso de vendas somente pela rede física não define a operação da Royal.
2. https://atlanticostor.com.br/ — referência registrada no projeto. Aproveitar descoberta de catálogo, fotografia limpa, densidade comercial, filtros e leitura de preço. Não copiar identidade, promoções ou checkout.
3. https://www.sephora.com.br/ — benchmark de busca, categorias e atendimento.
4. https://www.apple.com/br/iphone/ — benchmark de escala de produto e organização de famílias; não clonar o layout.
5. https://www.dior.com/pt_br/beauty — benchmark editorial de perfumaria; a leitura textual foi possível, mas a captura do navegador ficou indisponível. Não afirmar inspeção visual de uma captura bloqueada.

Não chame uma referência de “maior site” sem definir e comprovar o critério. Os dois sites aprovados pelo contratante comandam a direção; os demais resolvem problemas específicos.

## Direção de arte: presença de produto

A abertura deve parecer uma campanha real de perfumaria dentro de uma loja contemporânea. Frasco grande, nítido e reconhecível, composição firme, contraste de escala e marca legível. Evitar scrapbook, foto inclinada dentro de uma polaroid, longos vazios de texto e blocos de papel/limão como imagem principal. Matérias-primas podem aparecer em detalhe, nunca competir com o produto.

Manter a base clara (#F8F8F6), grafite (#1E2023), dourado pontual (#A7834B), vermelho reservado à mobilidade (#BE262E). Agressividade vem de enquadramento, escala, tipografia, ritmo e fotografia; não significa tornar tudo preto e dourado. Preservar a assinatura coroa + R, refinando o vetor quando necessário. Não espalhar brasões pela página e jamais colocá-los em produto de terceiros.

O contrato antigo “fita de prova” não obriga a manter uma execução rejeitada. Usar fitas apenas quando esclarecem notas; não fazer delas o espetáculo. Atualizar o Direction contract e DESIGN.md quando a composição mudar.

## Composição e margens

- Hero de campanha com imagem dominante, ocupando aproximadamente 55–65% da composição no desktop. Título curto visualmente, apoio contido, nome, tamanho, preço real e WhatsApp contextual próximos.
- Gutter de 24–40 px em desktop comum; em 1440 px não deve restar uma coluna estreita cercada por margens gigantes. Limite de conteúdo próximo de 1600 px em telas grandes, com fotografia podendo sangrar. Blocos de leitura mantêm medida confortável.
- Nunca calcular padding interno pelo viewport sem considerar o max-width do pai. Verificar especialmente 1440 e 1920 px.
- Mobile com direção própria: produto, identificação, preço e ação visíveis rapidamente; não simplesmente empilhar uma composição desktop enorme. Verificar alturas de 740 e 844 px e banners reais de aviso quando houver.
- Imagens com dimensões intrínsecas corretas, proporção preservada e object-fit apropriado. Não esticar imagem para encaixar caixa. Zoom deve ampliar detalhe disponível, não pixelizar uma miniatura.
- Fotografar produtos sobre fundo consistente. Enquanto faltarem fotos, manter contain e moldura discreta; não fingir que toda imagem antiga tem qualidade suficiente para um hero.

## Imagens e fidelidade

Inventariar imagem, resolução, fonte, produto/variante, destino, status e direitos de uso. Prioridade: fotografia original em alta resolução; material oficial verificado com uso autorizado; edição fiel; IA para cenários e composição. O fato de um arquivo estar publicamente acessível não equivale a licença irrestrita.

É permitido tratar/criar assets com base no catálogo, preservando o produto. IA não autoriza trocar embalagem, rótulo, tampa, inscrições, cor, volume ou modelo. Comparar resultado com referência em zoom. Se recriar letras, geometria ou detalhe não verificável, marcar como estudo e não usar como imagem comercial aprovada. Não aumentar 480 px e alegar recuperação factual de detalhe inexistente.

Gerar fundo e produto em camadas quando isso permitir preservar a foto original. Sem texto de campanha, botão ou preço dentro da imagem. Marcas naturais na embalagem permanecem. Salvar originais, WebP/AVIF, prompts e ORIGEM.md/manifesto. Configurar sizes/srcset por composição; priorizar somente o LCP. Assets fora da primeira dobra lazy. Dimensões explícitas para evitar CLS.

O estudo `yara-estudo-ia-nao-publicar.png` foi rejeitado por alteração de detalhes. A foto Yara de fonte Lattafa foi registrada separadamente e recortada sem redesenhar o frasco; uso comercial deve ser confirmado antes de publicar. Nenhum preço da fonte externa substitui o preço Royal.

## Estrutura da experiência

Header com marca, Perfumes, Mobilidade, Loja e WhatsApp. Busca visível quando implementada, com nome/código/marca permitida e estados vazio/erro. Sem ícones de carrinho/conta que não funcionam.

Hero com perfume confirmado e preço em texto desde o servidor. Depois, acesso visual às três linhas: Árabes 100 ml, Arabic Collection 25 ml e Brand Collection 25 ml. Brand Collection usa somente código e família confirmada; nunca os nomes proibidos na fixture.

Catálogo com filtros, disponibilidade, preço e parcela coerentes, foto legível e ação contextual. Produto abre galeria/detalhes com notas, acordes, volume e informação real. Preparar URL compartilhável de produto sem duplicação de metadados quando essa rota for implementada. Não inserir avaliações, urgência, estoque numérico ou selos sem evidência.

Mobilidade com linguagem visual forte própria. Enquanto modelos, preços e fotos comerciais não forem confirmados, manter “Chegando em breve”, indicar imagem conceitual e oferecer conversa no WhatsApp. Não reutilizar dados de MotoChefe como se fossem Royal.

Loja, atendimento, perguntas reais e rodapé com identificação e políticas. Endereço completo, CNPJ/nome empresarial, horário, domínio e regras de entrega/troca dependem de dados do responsável; não preencher com ficção. Informar como pedir ajuda mesmo sem mapa.

## Movimento que sustenta a direção

Desenhar uma coreografia reconhecível, não animar cada parágrafo igual. Produto pode entrar lateralmente e estabilizar; destaque pode deslizar por controles; gaveta abre/fecha com continuidade. Conteúdo essencial, preço, CTA e foco não esperam animação.

Especificar gatilho, intenção, duração, curva, interrupção, saída, versão touch e reduced motion. Usar ferramentas já instaladas. Transições de UI em torno de 150–300 ms; campanha pode ser mais lenta quando justificado. Transform/opacity como base; não mover layout a cada frame.

Carrossel, se necessário, com setas visíveis, indicadores compreensíveis, toque e teclado. Sem autoplay como única forma de descoberta; se houver avanço automático, disponibilizar pausa e parar sob interação. Não prender rolagem vertical nem usar scroll-jacking. Em reduced motion, manter estado e navegação sem deslocamentos extensos. Não construir falso 3D com fotos que não mostram os ângulos reais.

## Dados e administração

Banco deve guardar o que a operação precisa, não “tudo” indiscriminadamente. Primeira fase: produtos/variantes, preços em centavos, coleções, notas, assets com origem/dimensões, configurações públicas, administradores autorizados e trilha administrativa privada.

Separar catálogo público de dados internos. Rascunhos/ocultos nunca podem ser obtidos pela API pública. Usar projeção explícita de campos públicos; custos, fornecedores, tokens, contato privado e logs não pertencem ao payload público. Modelar versões e autoria de mudanças importantes; não duplicar dados pessoais em logs.

Supabase: RLS em tabelas expostas, grants mínimos e política default deny. Anon só lê itens públicos. Estar autenticado não basta para ser administrador. Autorizar por identidade aprovada no servidor/banco, não por user_metadata editável ou botão escondido. service_role/secret exclusivamente no servidor. Nenhuma chave privilegiada em NEXT_PUBLIC_, bundle, URL ou repositório. Testes locais negativos devem provar leitura/alteração negadas a anon e usuário não administrador.

Admin por convite, sem cadastro público de gestores, MFA, recuperação segura e proteção contra brute force. Validar sessão e autorização em cada operação. Dados de login não são proteção suficiente para uma rota de mutação desprotegida.

Uploads: autenticação, autorização, limite de bytes/dimensões/pixels, verificação de conteúdo/assinatura, decodificação/reencodificação e remoção de EXIF. Aceitar formatos raster aprovados; não aceitar HTML/SVG executável de usuário. Nomear por identificador seguro. Bucket público apenas para fotos publicáveis; material privado com acesso restrito e URLs temporárias. Não implementar importador de URL arbitrária sem mitigação de SSRF.

Clientes, pedidos, carrinho e pagamento só entram com finalidade definida. Se o checkout vier a existir, usar provedor especializado e não armazenar dados de cartão. Não copiar conversas do WhatsApp para o banco sem necessidade, transparência e base legal.

## Segurança e prevenção de vazamentos

Segurança é um conjunto verificável de controles, não promessa de risco zero. Mapear fluxos entre navegador, Next.js, banco/storage, admin, hospedagem, analytics e WhatsApp. Identificar entradas não confiáveis e fronteiras de autorização.

Validar entradas no servidor (Zod), impor limites de requisição/paginação e usar queries parametrizadas. Escapar conteúdo; não permitir HTML arbitrário. Proteção de CSRF/Origin nas operações autenticadas com cookies; cookies com atributos adequados ao fluxo. CORS restritivo quando necessário não substitui autenticação/RLS.

Implementar HTTPS na hospedagem, cabeçalhos seguros, proteção contra framing, nosniff e política de referer. CSP precisa ser compatível com Next.js, scripts inline e terceiros reais: avaliar hashes para conteúdo estático ou nonces únicos por resposta com renderização dinâmica. Não fixar nonce, não declarar unsafe-inline como CSP estrita e não inventar um CSP que quebre hidratação. O baseline inicial não continha script-src; a execução local o substituiu por CSP de scripts com nonce por resposta. Verificar os controles/testes atuais, sem alegar eliminação de todo XSS.

Erros públicos genéricos com identificador, detalhes sanitizados no servidor. Nunca registrar senha, JWT, cookie, chave, CPF ou mensagem de cliente em analytics. Monitorar abuso, falhas e dependências sem capturar dados desnecessários. Segredos separados por ambiente; rotação e acesso mínimo de equipe/CI.

Backups de banco e de arquivos devem ser planejados separadamente. Definir retenção, frequência e responsável; testar restauração isolada. Não afirmar que backup do banco inclui automaticamente todos os objetos de storage. Runbook: detectar, conter, preservar evidências, avaliar pessoas afetadas, corrigir, comunicar quando aplicável e rever controles. Usar OWASP ASVS como roteiro de requisitos e testes, sem alegar certificação.

## LGPD, cookies e comércio eletrônico

Aplicar transparência, necessidade, segurança e bases legais adequadas às finalidades reais. Fazer inventário de dados, destinatários/operadores, retenção, exclusão e eventuais transferências internacionais. Consentimento não é a única base nem um aceite genérico autoriza tudo.

Redigir política de privacidade fiel ao funcionamento implantado, com controlador/contato reais, categorias de dados, finalidades, compartilhamento, retenção, direitos e como exercê-los. Não chamar dados com IP/identificador de “anônimos” sem comprovar anonimização. O WhatsApp é serviço externo e seu fluxo deve ser explicado.

Inventariar cookies, localStorage e scripts de terceiros de fato. Não adicionar banner teatral onde não há rastreamento opcional. Se usar consentimento para publicidade/analytics não essencial, bloquear antes da escolha, oferecer aceitar/rejeitar com clareza equivalente, granularidade e revogação. Navegar, rolar ou fechar banner não equivale a consentir. Registrar consentimento sem criar coleta excessiva.

Definir canal de direitos e fluxo para responder pedidos, com verificação proporcional de identidade. Prazos e retenção devem refletir a obrigação aplicável; não inventar um prazo único para todos os dados. Incidentes com risco/dano relevante devem ser avaliados à luz da LGPD e Resolução ANPD 15/2024; conferir o prazo aplicável, inclusive regras específicas e eventual enquadramento de pequeno porte.

Verificar também o Decreto 7.962/2013: identificação do fornecedor, contato/endereço, características, condições/preço e encargos, disponibilidade, atendimento e meios de arrependimento. Fechar pelo WhatsApp não torna a oferta online dispensada dessas informações. Políticas comerciais precisam refletir a operação validada pelo responsável, sem copiar restrições de outras lojas.

## SEO, medição e qualidade

SEO local com fatos confirmados; metadados, canonicals e sitemap coerentes com o domínio real. Dados estruturados sem avaliação/estoque/endereço inventados. Admin e ambientes privados fora de indexação; robots.txt não é controle de acesso.

Medição mínima de clique no WhatsApp com produto/linha, sem telefone de cliente ou texto da conversa. Só carregar fornecedor de analytics após decidir necessidade, base legal e configuração de privacidade.

Verificar 360/390/768/1024/1440/1920 px, zoom, texto longo, sem imagem, sem notas, esgotado, filtro vazio, sem JS, touch, teclado e reduced motion. Comparar capturas e proporções das imagens. Testar gaveta, galeria e URLs compartilhadas.

Rodar npm test, npm run test:e2e, npm run build e lint em site/. Segurança exige testes negativos reais para APIs e RLS quando o backend existir. Medir Lighthouse mobile ≥85, LCP ≤2,5 s, CLS ≤0,1, registrando método e falhas. Não escolher só a medição favorável: a rodada anterior teve 95/2,07 s em DevTools e 91/3,46 s na simulação padrão.

## Entrega e fechamento

Entregar o site local revisável, capturas antes/depois, assets com origem/status, DESIGN.md e brief atualizados, testes com resultados e checklist de publicação. Distinguir claramente: implementado, planejado e dependente de dados/contas. Não chamar uma estrutura sem banco/admin de “sistema completo”. Não prometer LGPD resolvida só por publicar uma política ou adicionar cabeçalhos.

Ordem prática: corrigir enquadramentos e largura; aprovar tecnicamente as imagens pelo confronto com o produto; reconstruir hero e catálogo; implementar movimento; integrar backend/admin com testes de permissão; fechar privacidade/operação; validar visual/desempenho; publicar apenas quando autorizado.

## Fontes de validação obrigatórias

- Pesquisa e evidências do projeto: `docs/design/2026-11-23-pesquisa-v2.md`.
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Comércio eletrônico: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm
- ANPD — cookies: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais
- ANPD — incidentes: https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis
- OWASP ASVS: https://asvs.owasp.org/
- Supabase RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Storage: https://supabase.com/docs/guides/storage/security/access-control

Consulta-base em 23/11/2026; revalidar mudanças normativas/técnicas antes de implantação ou resposta a incidente. A fonte informa o requisito; a implementação e o teste demonstram se foi atendido.


## Estado da execução local — 23/11/2026

Consultar docs/design/2026-11-23-validacao-v2.md e docs/design/2026-11-23-confronto-king-of-parfums.md antes de repetir trabalho. Hero, busca global/header, trilho, detalhe compartilhável, zoom e galeria conferida foram implementados. The King of Parfums virou a terceira referência prioritária;18 fotos principais e1 foto de galeria integradas ao preview, com direitos comerciais pendentes. Catálogo55 itens preservado. Migração/testes locais e CSP preparados; admin/Auth/Storage remotos não foram entregues. SEO factual e bloqueio de indexação de preview implementados; analytics pendente. LCP padrão ainda falha na meta; não considerar a missão inteira concluída.
