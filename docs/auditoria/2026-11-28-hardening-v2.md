# Royal Imports — hardening V2 e parecer de publicação

Data: 28/11/2026. Escopo: branch local `feat/landing`, Next.js 16.4.6, build de produção com seed de referência, Chromium local e migrações SQL executadas em PGlite. Complementa a [auditoria inicial](2026-11-28-prontidao-producao.md). **Parecer: NO-GO para produção.** Nenhum deploy, mudança remota ou teste destrutivo foi executado.

## Evolução do diagnóstico

A vitrine e o catálogo já funcionavam localmente. A primeira auditoria encontrou mapa carregado antes do clique, analytics ligado automaticamente, foto órfã após falha de gravação, limites de upload incoerentes e LCP acima da meta. Os três primeiros foram corrigidos antes desta etapa. Nesta V2, o painel deixou de inicializar movimento e analytics da vitrine; o upload foi limitado de ponta a ponta; a troca do WhatsApp exige confirmação e revisão atual; testes de RLS cobrem mais atores; há inventário de objetos e varredura de segredos sem exclusão/print de valores. A aprovação remota e empresarial continua pendente.

## Matriz de autorização e isolamento

`private.is_admin()` consulta `private.admins.enabled` e o nível `aal2`; `requireAdmin()` exige `getUser`, MFA e `catalog_admin_status()` antes das Server Actions. As migrações revogam acesso direto às tabelas privadas e aplicam RLS a produtos, configurações e objetos do bucket. **PGlite testa o SQL local; não atesta políticas implantadas, Auth nem Storage da instância Supabase.**

| Ator | Catálogo visível | Ocultos / escrita produto | Configuração pública / editar WhatsApp | RPC de admin / audit log / Storage |
|---|---|---|---|
| Anônimo | Permitido pela policy | Ocultos/escrita negados | Leitura permitida; escrita negada | RPC negada; privados negados; Storage a testar remotamente |
| Autenticado comum | Permitido | Ocultos/escrita negados no SQL | Leitura permitida; escrita negada no SQL | RPC `false`; privados negados; Storage remoto não verificado |
| Comum com MFA | Permitido | Escrita negada por ausência em `private.admins` | Escrita negada | RPC `false`; Storage remoto não verificado |
| Admin sem MFA | Permitido | Escrita negada por `aal1` | Escrita negada no SQL | RPC `false`; Storage remoto não verificado |
| Admin com MFA | Permitido | Escrita permitida no SQL | Escrita permitida; trigger de auditoria observado | RPC `true`; leitura de audit log continua privada; Storage remoto não verificado |
| Admin revogado, mesmo com JWT antigo `aal2` | Permitido | Escrita negada por `enabled=false` | Escrita negada | RPC `false`; revogação de sessão Auth remota não verificada |

Os testes de banco verificam negação de `UPDATE` e `DELETE`, troca permitida de configuração com evento de auditoria, isolamento de audit log e revogação após alteração de `enabled`. A Server Action de configuração compara a revisão atual e exige repetição do novo número; isso evita sobrescrever uma edição concorrente e erros acidentais, mas não impede um gestor legítimo ou comprometido de inserir um número malicioso. Verificação humana do número continua necessária.

### Auth e sessões — roteiro remoto obrigatório

Em ambiente de homologação com migrações conferidas: desligar cadastro público; criar contas distintas; testar os seis atores acima por HTTP/Data API, Server Actions conhecidas, RPC, Storage e painel; repetir após expirar sessão e após revogar admin mantendo JWT antigo; conferir cookies `Secure`, `HttpOnly` quando aplicável, `SameSite`, domínio e renovação; confirmar recuperação de MFA sem bypass no app; verificar alertas/limites de login do plano real. Registrar respostas, IDs de teste e timestamps sem guardar tokens. Procedimento de acesso e incidente: [operação V2](../security/2026-11-28-operacao-v2.md).

## Cache, SSR e privacidade do navegador

No build final local, `/`, `/scooters`, `/p/yara`, `/admin` e `/admin/entrar` responderam 200, sem `Set-Cookie`, com `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`. Teste E2E verificou que `/admin` não inicializa o script de movimento público; a home inicializa. O navegador limpo da auditoria inicial não gerou cookies, storage ou contato externo antes de interação. Mapa só carrega após clique e analytics permanece desligado por padrão. Isso não comprova cache de CDN, Flight com sessão real nem cookies do Supabase. No domínio final, repetir com dois perfis isolados e conferir HTML, RSC/Flight, `Vary`, `Set-Cookie`, cache HTTP/CDN e bundle solicitado em transições público → admin → público. Uma resposta privada jamais deve ser compartilhada por CDN.

O catálogo Supabase usa `unstable_cache` por até 3600 s e invalidação por tag ao salvar. Em falha com cache frio, lança erro; o seed não substitui dados comerciais remotos. Falta ensaiar indisponibilidade, invalidação entre instâncias e preços após publicação.

## Storage e integridade comercial

O cliente aceita foto original até 12 MB/24 MP, reduz para até 1600 px e exige arquivo enviado até 3 MB. A Server Action tem corpo de 4 MB; o servidor valida magic bytes JPG/PNG/WebP, dimensão até 24 MP, quadros únicos, normaliza em WebP e descarta EXIF/GPS. O limite protege a margem sob o payload padrão de 4,5 MB da Vercel, mas o deploy real ainda precisa de teste. O resultado WebP é limitado a 5 MB. Depois de falha ao gravar o produto, a ação tenta remover o objeto recém-enviado e informa se a limpeza também falhar. O número de WhatsApp tem confirmação e revisão concorrente.

`python tools/storage_inventory.py --catalog products.json --objects objects.json` compara exportações atuais, incluindo produtos ocultos, e lista referências ausentes/candidatos órfãos. Não apaga nada. Falta exportação real, teste de overwrite/concorrência/upload com Auth e conferência manual de galeria, fotos de campanhas e objetos em backup antes de excluir qualquer candidato. O fluxo de fotos deve ser ensaiado com falha de banco e de Storage no remoto.

## Segredos, dependências e CI

`python tools/scan_secrets.py` examinou 225 arquivos rastreados/não rastreados de texto, `.env.local`, bundles JS locais e `git log --all -p`: zero padrões de alta confiança. O scanner não cobre todos os blobs Git, credenciais nos painéis, logs da hospedagem ou outros padrões; qualquer achado futuro exige revogação e rotação. `npm audit --omit=dev --audit-level=low`: zero vulnerabilidades conhecidas nesta execução. A workflow `.github/workflows/verify.yml` roda lint, unitários, auditoria de dependências, scanner e os dois conjuntos de Playwright sem segredos; ainda **não foi executada no GitHub**, pois não há remote Git configurado. Antes de exigir o gate no merge, verificar o primeiro run e proteger a branch.

## Performance mobile — cinco execuções comparáveis

Ambiente: `next start` local do build final, Lighthouse mobile em Chromium headless, em `http://localhost:3100/`, throttling simulado; JSON em `%TEMP%\royal-v2-final-lh\run-1.json` até `run-5.json`. Valores são laboratório local, não Core Web Vitals de campo.

| Execução | Performance | Acessibilidade | LCP ms | CLS | TBT ms |
|---|---:|---:|---:|---:|---:|
| 1 | 96 | 100 | 2839,19 | 0 | 42,00 |
| 2 | 93 | 100 | 3175,27 | 0 | 38,00 |
| 3 | 93 | 100 | 3173,62 | 0 | 58,46 |
| 4 | 94 | 100 | 3150,16 | 0 | 41,00 |
| 5 | 94 | 100 | 3127,38 | 0 | 29,50 |

Mediana **3150,16 ms**, amplitude **336,08 ms**; meta ≤2500 ms **FAIL**. Na rodada anterior desta V2, mediana 3138,26 ms, amplitude 74,26 ms; a variação de 11,90 ms não demonstra mudança causal. A imagem LCP mobile tem ~26 KB, `fetchpriority=high`, é descobrível no HTML e carrega cedo. O relatório de trace apontou CSS bloqueante ~11 KB e atraso de renderização do elemento; a hipótese `decoding="sync"` foi ensaiada em cinco rodadas, teve mediana 3126,58 ms e TBT pior/instável, então foi revertida. Próximo trabalho deve usar trace no dispositivo/hospedagem alvo e testar alterações de CSS/primeira dobra uma por vez, sem quebrar identidade visual, CSP ou layout. Validar dados de campo antes da aprovação.

## Privacidade, recuperação, custos e infraestrutura

A [matriz LGPD](../security/2026-11-28-matriz-lgpd-v2.md) separa observado, informado, proposto e pendente; a [minuta de política](../security/2026-11-28-politica-privacidade-minuta.md) fica privada e marcada `[CONFIRMAR]`. Não há rota pública de política pronta. Confirmar controlador, canal, bases legais, retenção, operadores, transferência, atendimento WhatsApp e direitos antes de publicar o texto. Analytics permanece desligado; uma decisão futura de ativar exige revisão do aviso e da rede real.

O [runbook de operação](../security/2026-11-28-operacao-v2.md) define proposta de RPO 24 h/RTO 4 h/retensão 30 dias, backup separado de banco e bytes do Storage, ensaio isolado de restauração, resposta a incidentes e métricas de abuso/custo. Valores são **propostos**, sem backup existente ou restauração comprovada. Confirmar plano Supabase/Vercel, destinatários de alertas e orçamentos, proteção de previews, HTTPS/HSTS, domínio, `SITE_URL`, cabeçalhos CDN e variáveis de ambiente no deploy. Não há acesso confiável ao projeto Supabase remoto: o host configurado falhou em DNS (`ENOTFOUND`) neste ambiente. Nenhum estado remoto foi inferido desse erro.

## Resultados de testes e portões

| Verificação | Resultado em 28/11/2026 |
|---|---|
| `npm run lint` | PASS |
| `npm test` | PASS: 61 testes, 14 arquivos |
| `python -m unittest discover -s tools/tests -v` | PASS: 4 testes |
| `npm run test:e2e` | PASS: 59 testes Chromium com fixture |
| `npm run test:e2e:seed` | PASS: 8 testes Chromium com seed de referência |
| `npm run build` com analytics e Supabase vazios | PASS: TypeScript/build |
| `npm audit --omit=dev --audit-level=low` | PASS: zero alertas conhecidos |
| Scanner de segredos local | PASS dentro do escopo descrito |
| `git diff --check` | PASS; avisos de normalização CRLF apenas |
| CI hospedada | NOT VERIFIED |

| Gate | Estado | Razão objetiva para liberar |
|---|---|---|
| 1. Segurança administrativa | **BLOCKED** | Auth/MFA, RLS implantada, Storage, sessão e revogação precisam de ensaio remoto. |
| 2. Privacidade | **PENDING APPROVAL** | Controlador/contato, bases, operadores, retenção e política pública aguardam dados e revisão jurídica. |
| 3. Recuperação | **BLOCKED** | Não há backup separado de banco+objetos nem restauração ensaiada. |
| 4. Performance | **FAIL** | LCP mediano 3,15 s > 2,5 s; cache/CDN e campo não verificados. |
| 5. Infraestrutura | **NOT VERIFIED** | Domínio, HTTPS, headers/CDN, preview protection, env e limites financeiros não verificados. |
| 6. Operação comercial | **PENDING APPROVAL** | Direitos de fotos, preços, volumes/variantes, disponibilidade e número final dependem da Royal. |
| 7. Qualidade de software | **PENDING APPROVAL** | Checks locais passam; primeiro CI, rollback em hospedagem e riscos remotos faltam. |

### Ordem de fechamento

1. Royal confirma conteúdo comercial, número e dados da empresa; jurídico revisa matriz/minuta e decide analytics.
2. Administrador fornece **acesso de projeto por canal seguro**, sem colar senha/token no chat, para ensaiar Supabase Auth/MFA/RLS/Storage e Vercel em homologação; confirmar migrações, planos e configuração.
3. Operador implanta backup de banco e objetos, restaura em ambiente isolado e registra tempos/hashes.
4. Equipe mede e corrige LCP no ambiente alvo, valida mobile/visual e CDN, executa primeiro CI, configura proteção de previews, domínio e rollback.
5. Reexecutar todos os gates com evidências. Só então reavaliar NO-GO/CONDITIONAL GO/GO e autorizar publicação.

Riscos residuais: conta administrativa comprometida apesar de MFA, preços/WhatsApp adulterados por gestor autorizado, foto órfã se compensação falhar, cache remoto desatualizado, perda de objetos sem cópia, custo por abuso e rastreamento de fornecedor após interação. O runbook descreve contenção e recuperação; sua eficácia depende de ensaio real.
