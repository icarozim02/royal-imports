# Jornada de catálogo — validação de24/11/2026

## Estado desta etapa

Implementada a separação entre categoria e produto, sequência simplificada, assinatura maior no cabeçalho/loja e navegação mobile visível. Categorias compartilham rótulos com painel/WhatsApp; mudança de categoria limpa busca/gênero/promoção. Não houve migração ou mutation remota nesta etapa.

O retorno posterior do Ícaro rejeitou a apresentação visual das categorias e do hero e pediu um plano novo: verde na marca, campanha com perfume/scooter e página própria de mobilidade. Por isso, esta validação não aprova a direção visual como definitiva. Próximo contrato de execução: docs/superpowers/plans/2026-11-24-royal-marca-campanha.md; prompt docs/prompts/ROYAL-CAMPANHA-V3.md.

## Evidência executada

- npm test:58 testes em13 arquivos passaram.
- npm run test:e2e:53 testes passaram. Depois do ajuste de orientação ARIA, a rodada final também passou53/53 em porta3122, com a mesma fixture/configuração de dados. Porta3000 estava em uso por uma cópia de outro trabalho; processo externo preservado. Config temporária removida após a execução.
- npm run test:e2e:seed:8 testes passaram com o catálogo local real, antes do ajuste semântico final das setas. O comportamento mobile corrigido foi coberto na rodada final53/53.
- npm run lint: passou. Uma tentativa concorrente leu a configuração temporária depois de sua remoção e retornou ENOENT; nova execução após a limpeza passou.
- npm run build: passou após a alteração final, com .env.local normal, preservando serverActions6mb e remotePatterns existentes. Aviso metadataBase sem domínio configurado permanece no preview.
- Detector impeccable nos componentes alterados Header/CollectionSelector/PerfumeShowcase/Store:[] (exit0).
- CSS HMR: o teste tests/css-hmr.mjs reproduziu a falha no loader antigo e passou com PostCSS. globals.css chega ao navegador sem reiniciar o servidor.
- Revisão independente somente leitura:360/390/768/1024/1440 sem overflow/sobreposição do header, categoria não abre produto, busca limpa, Escape retorna foco, WhatsApp mantém código/categoria/volume/preço. P3 da orientação vertical corrigido com aria-orientation responsivo e Up/Down; teste final passou.

## Capturas

Produção local http://localhost:3111, build normal e catálogo vigente do painel, em para-o-gpt/telas/2026-11-24-jornada/: primeira dobra, página inteira e gaveta em390/1440px. Naquele momento, contagens43/11/68; não usar o antigo total55 do seed como descrição do banco atual. Capturas precedem apenas o ajuste semântico de teclado e ordem do rodapé, sem mudança de composição.

## Performance e limites

A medição após a última alteração estrutural não foi concluída: o Ícaro redirecionou o trabalho para o plano da campanha V3. A leitura anterior desta sessão, antes da jornada, foi performance86/a11y100, LCP3451,88ms e CLS0 em produção3111; não descreve a nova estrutura e não comprova cumprimento da metaLCP. Medir novamente após a reconstrução planejada. Não declarar a página visualmente aprovada, publicação autorizada ou segurança absoluta.

O último teste dirigido ao hero confirmou Yara antes/depois de7,2s, zero controles de slide e reducedMotion=false. HomePage fornece uma única opção nesse catálogo; HeroShowcase precisa de mais de uma para girar. A nova seleção de campanha está planejada, não implementada.
