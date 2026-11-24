# PROJETO

Landing Royal Imports: perfumes em Planaltina-DF, compra no WhatsApp do Deyvid; scooters em breve. Next.js/Tailwind/GSAP/Lenis em site/. Branch feat/landing. Banco/admin remoto ainda não entregues.

## Estado — 23/11/2026
Tasks 0–6 prontas. Ícaro rejeitou o refino papel/limão como protagonista e pediu direção mais forte, margens menores, boas fotos, movimento e base de segurança/LGPD. Referências principais: MotoChefe e Atlântico Stor.

Prompt atual: docs/prompts/ROYAL-IMPORTS-PROMPT-MESTRE-V2.md.
Pesquisa com fontes: docs/design/2026-11-23-pesquisa-v2.md.
Plano: docs/superpowers/plans/2026-11-23-royal-reconstrucao-v2.md.

V2 local: hero39/61 com frasco dominante e preço estático; trilho de destaques, busca global pelo header/ordenação, detalhe compartilhável com Voltar/Avançar e zoom nas fontes curadas. The King of Parfums adicionada como referência:43 perfumes confrontados,18 fotos principais e1 foto de galeria integradas somente ao preview, sem alteração dos dados comerciais; Yara mantém fonte Lattafa. Relatório docs/design/2026-11-23-confronto-king-of-parfums.md.

CSP de scripts com nonce por resposta e teste de bloqueio/hidratação. Migração local e testes PostgreSQL de RLS/grants/MFA; processador raster testado. Nenhum projeto remoto/admin/Storage, política jurídica definitiva, backup/restauração ou deploy entregues. Requisitos e runbook em docs/security/2026-11-23-controles-e-operacao.md. Validação atual em docs/design/2026-11-23-validacao-v2.md; LCP padrão ainda acima da meta. Não declarar sistema completo ou adequação LGPD concluída.

## Regras
Paleta clara, grafite, dourado pontual, vermelho só scooters. Brand Collection sem grife. Não inventar produto, preço, spec ou depoimento. WhatsApp único CTA de compra. IA pode tratar assets fielmente; estudo de Yara foi rejeitado por alterar rótulo. Origem/manifesto em site/public/brand/. Anexos em para-o-gpt/retorno/ (fora do git).

## Continuidade
**Próxima sessão: colar docs/prompts/PROXIMA-SESSAO.md** (A link por perfume, B medição/LCP, C painel Supabase com OK, D publicação com OK).

Fechar materiais de campanha e LCP; depois continuar painel/integração e operação da etapa4. Supabase/projeto remoto e publicação continuam sujeitos a OK específico. Confirmar dados jurídicos, endereço/horário, políticas, domínio e scooters. Preview http://localhost:3100. Comandos em site/: npm test; npm run test:e2e; npm run build; npm run lint. Notas Lighthouse anteriores não valem como medição da nova composição.

SEO local factual/robots/sitemap condicionados a SITE_URL+SITE_INDEXABLE; previews seguem noindex. Ícone de navegador substituído pelo brasão. Últimos checks:34 unitários,39 e2e de borda e8 com catálogo real; build/lint passaram. Ver relatório para limites de desempenho e integração.

Preview atual: npm run start -- --port3100, build de produção com SSR e seed real. Para continuar editando, encerrar esse servidor e subir npm run dev -- --port3100; não presumir hot reload no processo atual.

Ícaro rejeitou o tríptico de ingredientes/papel: Collections agora usa Asad, SpectroA020 e BrandNº329 do acervo, título curto e disposição horizontal mobile. Revisão validada com40 e2e,34 unitários, lint/build e capturas390/1440; preview3100 reiniciado. Lighthouse anterior não refeito nesta troca.

Revisão integral de imagens:55 produtos,53 com imagem,2 sem foto;79 arquivos públicos inventariados. Novo contrato de imagem em docs/design/2026-11-23-direcao-imagens.md; plano em docs/superpowers/plans/2026-11-23-royal-imagens.md; prompts em docs/prompts/ROYAL-IMAGENS.md. Frascos e rótulos invariantes; confirmar embalagens físicas25ml antes de substituir as artes. Prancha com6 fotos preservadas e cenário vazio de IA em retorno/revisao-imagens/, ambos estudos, sem aplicação ao site. Página capturada integralmente em390/1440. Redação revisada com humanizer. Esta etapa não executou as trocas finais, build/testes ou nova medição Lighthouse.

Lote1 aplicado: seis mestres em brand/products/, cópias binárias; apresentação por metadados, sem moldura dupla e com acordes fora da foto. Khamrah na coleção; papel/limão removidos da loja. As12 unidades25ml aguardam foto da embalagem real e usam fallback por código; as10 artes permanecem guardadas. Extrator reaplica caminhos e null.37 unitários,40 e2e,8 catálogo real, build e lint passaram; cinco larguras sem overflow. Lighthouse mobile padrão isolado96/100, LCP2,513s, CLS0: LCP ainda acima da meta. Relatório docs/design/2026-11-23-lote1-imagens.md. Preview de produção3100, sessão12798. Próximo lote:24 fontes árabes restantes e fotos físicas25ml; direitos comerciais pendentes.

Lote2 aplicado:11 fontes principais novas e7 fotos com caixa;30 dos43 árabes agora com fonte curada. WebP sem perdas, pixels RGBA iguais aos originais, sem redesenho/recorte/ampliação. Fontes Lattafa/King/Oscar, aliases e direitos no manifesto. Escala óptica1,15 dos novos primários Lattafa também na galeria contain; hero/caixa em1. Treze pendentes em docs/design/confirmacoes-deyvid-catalogo.md;12 unidades25ml ainda aguardam fotografia física. Dados comerciais/settings preservados; extrator e reexecução do script lote1 mantêm lote2.

Estado atual do lote2:41 unitários,41 e2e de borda,8 reais, build/lint passaram; revisão independente sem achados. Capturas e verificação em telas/imagens-lote2:5 larguras,22 detalhes e14 caixas. Lighthouse mobile padrão isolado93/100, LCP3,046s, CLS0; meta de LCP não atendida. Relatório docs/design/2026-11-23-lote2-imagens.md. Preview produção3100, sessão39337. Não anunciar catálogo visual completo nem usar nota96 do lote1 como medição atual. Cloud/deploy/direitos comerciais permanecem pendentes.

Auditoria + correções (Claude, 23/11 noite): relatório em docs/auditoria/2026-11-23-auditoria-completa.md. V2 commitado em 5 blocos (antes estava todo fora do git). Corrigidos: CSP liberando o mapa do Google, app/error.tsx em português com WhatsApp, Open Graph + opengraph-image (sem preço), piso de 11 px no celular, trilho sem repetir o hero, assinatura em Gelasio. `npm run build` chama scripts/prune-public.mjs: com VERCEL=1 (ou PRUNE_PUBLIC=1) tira de public/ tudo que o catálogo não usa (recortes antigos, artes 25 ml, manifesto, prompts) e para se faltar foto usada; local não apaga nada. Checks: 44 unitários, 43 e2e, 8 reais com prune; Lighthouse mobile 97/100/100, LCP 2,6 s (lab), CLS 0.
Pendente de decisão do Ícaro antes do deploy: direitos das fotos de fontes externas (Lattafa/King/Oscar); fotos físicas das 12 unidades 25 ml; URL própria por produto para prévia no WhatsApp; cache do catálogo quando o Supabase entrar.

Lotes 3 e 4 de imagens (Claude, docs/design/2026-11-23-lotes3-4-imagens-oficiais.md): lote 4 trocou 10 fotos da King of Parfums pela oficial (Lattafa USA, Armaf, Afnan). Lote 3: 10 recortes do PDF trocados por fotos oficiais de fabricante (Armaf UK, Lattafa USA, Afnan, Al Wataniah) com caixa na galeria; 40/43 árabes agora em estúdio claro. Marca de Imperiale/Maleka/Untold corrigida para Armaf (seed + BRAND_FIX no extrator). Ameerat, Qaed e Musamam seguem com foto antiga (sem fonte oficial acessível ou frasco divergente). Script: site/tests/prepare-studio-batch3.mjs; fontes em para-o-gpt/retorno/revisao-imagens/lote3.

Bloco A, link próprio por perfume (Claude, 23/11 noite): `/p/<id>` renderiza a home com título, descrição e cartão de prévia do frasco (`app/p/[id]/opengraph-image.tsx`, sem preço; Brand sem grife). No navegador o endereço vira `/#produto-<id>` e a gaveta abre; "Copiar link deste perfume" copia `/p/<id>`. Id oculto, scooter ou desconhecido mostra a home sem 404. O robô do WhatsApp recebe os metadados no `<head>` (lista htmlLimitedBots do Next). Checks: 48 unitários, 46 e2e, 8 reais, lint. Próximo: bloco B (evento de clique no WhatsApp e LCP).

## Aprendido
- Duas sessões no mesmo projeto: a segunda só edita arquivos que a primeira não tocou e builda numa cópia (build na pasta sobrescreve o preview da outra). Commitar cedo; o V2 passou o dia inteiro fora do git.
- Next 16 faz streaming dos metadados para navegador comum; robôs da lista htmlLimitedBots (WhatsApp, facebookexternalhit) recebem no `<head>`. Teste de prévia deve mandar o user-agent do WhatsApp.
- Limpeza de public/ no deploy tem de ser testada de ponta a ponta: um import de JSON de public/ num teste quebrou a checagem de tipos do build.
