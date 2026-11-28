# Royal Imports — auditoria de segurança, privacidade e prontidão

Data: 28/11/2026. Escopo: código local da branch `feat/landing`, build com `data/seed.json`, perfil limpo de Chromium e testes automatizados. O anexo que originou a auditoria termina abruptamente em “Aval”, na seção 10.4. Não houve deploy, ataque ao projeto remoto, teste com conta administrativa real ou revisão jurídica final.

## Decisão

**Publicação ainda não liberada.** A vitrine local funciona, mas faltam validação do painel remoto com MFA, decisão documentada sobre analytics, política pública com dados reais do controlador, procedimento de backup e restauração, direitos das fotografias e desempenho da primeira dobra dentro da meta escolhida.

## Arquitetura e fronteiras

`Visitante → Next.js 16.4.6 (SSR, Proxy/CSP, imagens locais) → catálogo Supabase ou seed → link externo WhatsApp`. O mapa do Google só carrega após clique quando há endereço configurado. O Instagram abre após clique. Na administração: `gestor → Server Actions → Supabase Auth/Storage/Data API → RLS com tabela private.admins e aal2`. Não há checkout, formulário público de lead, service worker ou API própria de escrita pública. O projeto usa React 19.3, Tailwind 4.3, GSAP, Lenis, Supabase JS/SSR e Vercel Web Analytics opcional.

Pontos de entrada: rotas `/`, `/scooters`, `/p/[id]`, `/admin/**`; Server Actions de login, MFA, catálogo e configurações; upload administrativo de imagem; parâmetros da busca e identificador de produto; links externos. Fronteiras principais: navegador/Next, Next/Supabase, Next/Storage, visitante/WhatsApp, visitante/Google Maps e Vercel/analytics. Os dados de produto são públicos; identidade do gestor, sessão, MFA e auditoria são privados.

| Componente | Classificação nesta auditoria |
|---|---|
| Vitrine, filtros, páginas de produto, WhatsApp e SEO de preview | Existente e funcional no teste local |
| CSP, cabeçalhos, validação de imagem e RLS em migrações | Existente; proteção local testada, eficácia remota ainda não verificável |
| Auth administrativo, upload e cache Supabase | Existente e incompleto para operação: falta conta real e ensaio remoto |
| Google Maps e analytics opcionais | Existentes; carregamento público ajustado para depender de ação/configuração |
| Checkout, formulário de lead, CRM, pixel publicitário, service worker | Ausentes e não necessários ao fluxo atual |
| Política pública, backup/restauração, domínio/CDN | Ausentes ou não verificáveis; necessários antes de publicar |

## Achados e correções locais

| Prioridade | Situação e evidência | Ação |
|---|---|---|
| Alta, operação | Não há conta administrativa real testada. O fluxo local e os testes de RLS não provam Auth, Storage e Data API no projeto remoto. | Criar contas autorizadas, desativar cadastro público, testar usuário comum e admin com/sem MFA, leitura/escrita/upload/revogação. `supabase/README.md` registra os passos. |
| Alta, recuperação | Ainda não há rotina comprovada de backup de banco **e** objetos nem ensaio de restauração. | Definir retenção, responsável e RPO/RTO; restaurar em ambiente isolado e repetir testes de acesso antes da publicação. |
| Alta, conteúdo | Direitos de uso de fotos externas, preços/volumes e representação das scooters ainda dependem de confirmação. | Revisar `docs/design/2026-11-24-catalogo-completo.md` e confirmações do Deyvid; manter a cena conceitual identificada. |
| Média, privacidade | O Google Maps era incorporado automaticamente quando a seção entrava na tela. | **Corrigido:** `StoreMap` só cria o iframe após “Carregar mapa”; o link “Como chegar” continua disponível. |
| Média, privacidade | Analytics e evento de clique no WhatsApp eram ligados em qualquer deploy Vercel, sem decisão registrada sobre base legal, aviso e retenção. | **Corrigido:** `SITE_ANALYTICS_ENABLED` agora começa em `false`. Ativar apenas após a decisão do controlador e atualização do aviso. Não foi criado banner de cookies fictício. |
| Média, integridade | Se o banco recusasse salvar um produto após upload, a imagem ficava pública e sem referência. | **Corrigido:** a ação tenta excluir o objeto recém-enviado; se a exclusão falhar, informa a pendência ao administrador. Ainda falta ensaio remoto desse ramo. |
| Média, desempenho | Lighthouse mobile local: performance 94, acessibilidade 100, LCP 3.149 e 3.131 ms, CLS 0, TBT 38 e 34,5 ms. Meta interna de LCP ≤2.500 ms não atendida. | Investigar renderização inicial e CSS crítico sem retirar proteção ou prejudicar a campanha. Medir novamente em hospedagem real e com dados de campo. |
| Média, upload | A Server Action limita o corpo a 6 MB, enquanto a função de imagem anuncia aceitar até 12 MB. Um arquivo entre esses limites falha antes da validação com mensagem própria. | Alinhar limite e texto após decidir o tamanho operacional; não elevar o corpo público sem avaliar custo de abuso. |
| Baixa, qualidade | O lint falhava por `require()` em ferramenta CommonJS de recorte. | **Corrigido:** exceção localizada e explicada. |

## Modelo de ameaças proporcional

| Cenário | Ativo / condição | Impacto e chance | Prevenir / detectar / recuperar | Residual |
|---|---|---|---|---|
| Conta de gestor roubada tenta alterar preço | Sessão válida; sem MFA, ou MFA também comprometido | Alto / médio | `getUser`, aal2, RLS e `private.admins`; audit log; revogar sessões e acesso, restaurar valores verificados | Médio até teste remoto e plano de resposta |
| Usuário comum envia Server Action de edição | ID da ação conhecido | Alto / médio | `requireAdmin` em cada mutação, RLS e grants; teste negativo remoto; revisão de log | Baixo após ensaio remoto |
| Foto maliciosa no painel | Gestor envia arquivo forjado ou grande | Médio / médio | Normalização raster, limites de tamanho e WebP, bucket restrito; logs de erro; remover objeto | Baixo a médio; falta teste remoto |
| Conteúdo ou script injetado em catálogo | Campo editado ou dependência comprometida | Alto / baixo a médio | React escapa texto, JSON-LD escapa `<`, CSP com nonce; teste de bloqueio; restaurar registro/versão | Médio devido a dependências e administração |
| Rastreamento inesperado por terceiro | Mapa/analytics carregados antes de decisão | Médio / médio | Mapa após clique; analytics opt-in de configuração; inventário de rede; desligar flag e investigar fornecedor | Baixo no build local; hospedagem não verificada |
| Supabase indisponível | Falha de rede durante revalidação ou cache frio | Médio / médio | Cache de 1 h, página de erro com WhatsApp; monitorar erro; restaurar serviço/backup | Médio sem ensaio de contingência |

STRIDE cobre identidade, alteração, repúdio, exposição, indisponibilidade e privilégios nesses cenários. LINDDUN é pertinente ao mapa, analytics, logs e WhatsApp: endereço IP, navegação e escolha de produto podem ser correlacionados por fornecedores. O catálogo não coleta nome, CPF ou endereço do comprador.

## Checagem de controles da aplicação

React renderiza campos comerciais como texto; o JSON-LD serializado escapa `<`. A busca não constrói SQL; consultas usam o cliente Supabase. Não foram encontrados `eval`, `new Function`, HTML dinâmico de produto, comandos de shell derivados de entrada de usuário ou URL arbitrária enviada ao servidor. O script inline de movimento é constante e protegido por nonce. O `dangerouslySetInnerHTML` usado para JSON-LD tem escape contextual. Esses fatos reduzem as superfícies de XSS e injeção SQL, sem provar ausência de falhas em dependências ou no serviço remoto.

Cada mutação de catálogo chama `requireAdmin`; o banco repete autorização por grants/RLS e exige `aal2` em `private.is_admin`. A migração protege tabelas privadas e não concede `service_role` ao navegador. O Next 16 compara `Origin` e `Host` nas Server Actions e limita o corpo; essa proteção do framework foi conferida na documentação local. Ainda faltam testes de revogação, sessão e Storage no remoto. O login devolve erro genérico; limites de tentativa e detecção dependem da configuração de Auth a validar.

A CSP local aplica nonce de script por resposta, `strict-dynamic`, `object-src 'none'`, `frame-ancestors 'none'` e `form-action 'self'`. Estilos inline permanecem liberados por necessidade atual de React/GSAP. `frame-src` permite Google Maps, mas o componente só o solicita após clique. O servidor local retorna `nosniff`, `DENY`, `no-referrer` e permissões sensíveis desabilitadas. HSTS e cabeçalhos de CDN exigem verificação no HTTPS final; não ativar `includeSubDomains`/preload sem conhecer os subdomínios.

## Dados e mecanismos observados

| Fluxo | Dados e destino | Estado local / base a decidir | Retenção e responsável |
|---|---|---|---|
| Visita pública | IP, user-agent e URL podem constar em logs da hospedagem | No Chromium limpo, a home fez requisições só a `localhost`, sem cookie, localStorage, sessionStorage ou service worker. Base de logs operacionais a validar. | Hospedagem, prazo e controlador pendentes |
| WhatsApp | Linha/produto no texto de `wa.me`; mensagens fornecidas pelo visitante vão à Meta e ao atendimento Royal | Envio após clique; atendimento solicitado pode ter base própria, a validar juridicamente. | Processo e retenção do atendimento pendentes |
| Google Maps | Endereço da loja e dados de conexão do visitante vão ao Google **somente após clique** | Sem cookie observado antes do clique no build testado; política pública deve explicar o carregamento externo. | Práticas do Google e transferência a revisar |
| Administração | E-mail, sessão, MFA, autoria e alterações em Supabase | Necessário para gestão; cookies Auth ainda não inventariados em conta real. | Política de retenção e acesso pendente |
| Vercel Web Analytics | Navegação e evento com seção/código do produto, quando habilitado | Desligado por padrão. O evento não envia telefone ou conversa; base legal e aviso pendentes. | Fornecedor, retenção e transferência a confirmar antes de ativar |

**Inventário de cookies no perfil público local:** nenhum. A ausência local não comprova o comportamento de Vercel, Supabase Auth ou Google Maps após interação. Não há justificativa para instalar uma CMP agora com analytics desabilitado e mapa sob ação explícita. Se forem adicionados rastreadores opcionais, será necessário bloquear o carregamento antes da escolha e oferecer rejeição e revogação equivalentes.

## Verificações executadas

- `npm audit` e `npm audit --omit=dev`: 0 alertas conhecidos no momento da execução.
- `npm run lint`: passou.
- `npm test`: 59 testes passaram, incluindo a ausência de URL do mapa no HTML inicial.
- `npm run test:e2e`: 58 passaram com seed de borda; cobre CSP, navegação, compartilhamento, responsividade e eventos de analytics no modo de teste.
- `npm run build` com seed real e analytics desligado: passou. Aviso `metadataBase` é esperado sem `SITE_URL` definitivo.
- Chromium limpo na home local: HTTP 200; somente origem local; nenhum cookie, localStorage, sessionStorage ou service worker; CSP com nonce, `nosniff`, `DENY`, `no-referrer` e restrição de câmera/microfone/geolocalização presentes. HSTS não aparece em HTTP local e precisa ser verificado no domínio HTTPS.
- Consulta pública de leitura ao Supabase configurado falhou antes de chegar ao serviço (`ENOTFOUND` na resolução DNS deste ambiente). Nenhuma conclusão sobre o estado remoto foi tirada desse erro; repetir a verificação em rede funcional e consultar logs/advisors do projeto.
- Lighthouse 13.6, mobile simulado, produção local, duas rodadas: performance 94 nas duas, acessibilidade 100 na primeira, LCP 3.149/3.131 ms, CLS 0 nas duas, TBT 38/34,5 ms. A imagem LCP tem 26 KB, prioridade alta e está no HTML inicial; o relatório aponta CSS de 11 KB bloqueando a renderização por cerca de 160 ms. São medidas de laboratório, não dados de campo.
- Busca textual em arquivos rastreados sensíveis e varredura do diff histórico (`git log --all -p`) por quatro assinaturas de chave privada/API: nenhuma correspondência. Não foi feita varredura forense de todos os blobs Git nem dos bundles de hospedagem.

## Portões antes de publicar

1. Confirmar domínio HTTPS, `SITE_URL`, indexação, cabeçalhos reais de CDN e previews fechados a buscadores.
2. Testar no Supabase remoto cadastro público desligado, MFA, RLS, Storage, revogação e cookies do gestor. Não usar dados pessoais reais em testes.
3. Definir e executar backup separado de banco e objetos; ensaiar restauração isolada.
4. Confirmar controlador, contato de privacidade, finalidades, bases, operadores, transferências, retenções e direitos dos titulares. Só então publicar política e decidir `SITE_ANALYTICS_ENABLED`.
5. Confirmar fotos, preços, variantes, direitos comerciais e disponibilidade de scooters com a Royal.
6. Repetir Lighthouse e revisão visual na build final; medir LCP na hospedagem, inclusive com cache frio e dados reais.
7. Fazer revisão de segredos no histórico e nos artefatos de deploy. Caso se encontre credencial exposta, revogar e rotacionar antes da publicação.

Referências oficiais consultadas: [OWASP ASVS 5.0](https://asvs.owasp.org/), [ANPD — guia de cookies](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf), [ANPD — incidentes](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis), [ANPD — transferências internacionais](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados), documentação local do Next.js 16.4.6 em `site/node_modules/next/dist/docs/` e [Supabase SSR](https://supabase.com/docs/guides/auth/server-side).
