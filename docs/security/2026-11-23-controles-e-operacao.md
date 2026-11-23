# Royal Imports — controles locais e preparação da operação

Estado em 23/11/2026. Este documento separa controle executado de requisito ainda não implantado.

## Fluxo atual

Navegador → Next.js → seed local validado. Imagens servidas pelo próprio Next.js. Compra → link externo WhatsApp. Sem conta de comprador, checkout, CPF, formulário de lead ou cópia de conversa. Nenhum serviço de analytics foi instalado. O adaptador público Supabase existe, mas não há projeto remoto configurado nesta entrega.

O servidor projeta explicitamente os campos públicos de produto/configuração, com limite de 500 produtos. Rascunhos são excluídos na seleção pública. O banco preparado contém uma segunda proteção por grants/RLS; não depende somente do filtro da interface.

## Executado e testado

- Cabeçalhos: nosniff, DENY, no-referrer e restrição de câmera/microfone/geolocalização.
- CSP de scripts com nonce criptográfico novo por resposta, strict-dynamic, sem unsafe-inline/unsafe-eval em scripts de produção. Nonce entregue também ao renderizador Next.js e ao boot de movimento. Renderização passa a ser dinâmica; preço continua no HTML inicial.
- Estilos inline continuam permitidos para React/GSAP. Não anunciar CSP estrita de estilos. Desenvolvimento permite unsafe-eval e WebSocket; produção não.
- Teste de navegador injeta script sem nonce no HTML recebido: execução negada, busca hidratada continua funcionando. Avaliação via DevTools não representa a mesma fronteira e não foi usada como prova final.
- Migração `supabase/migrations/202611230001_catalog.sql`: catálogo/configuração públicos, custos/fornecedores/origem/auditoria privados. Admin aprovado em tabela protegida e com aal2; user_metadata não concede acesso. Revogar admin tem efeito nas consultas seguintes, mesmo com JWT anterior.
- PostgreSQL local via PGlite executa a migração e cinco testes negativos/positivos. Helpers de JWT/Auth são simulados nos testes; não foi testado o serviço Supabase Auth, a Data API remota ou Storage.
- Processador de imagens server-only: até 12 MB/24 MP; assinatura raster antes do decoder; JPG/PNG/WebP, sem SVG/HTML; recodificação WebP, orientação e remoção de EXIF, sem ampliação. Testes cobrem executável, arquivo forjado, tamanho, proporção e metadados.
- Não existe endpoint de upload exposto; o processador será ligado a uma operação autenticada/autorizada. Não confundir função testada com upload administrativo entregue.

## Implantação ainda necessária

Projeto remoto requer autorização do Ícaro. Depois: migração revisada, convidar Deyvid sem cadastro público, configurar MFA/recuperação, autorização em cada mutation, refresh de sessão SSR, limites de autenticação e teste real com anon/usuário comum/admin. Painel administrativo e persistência remota ainda não estão entregues.

Storage: separar originais privados de arquivos aprovados para publicação. Escrita pelo servidor após validar sessão, autorização e conteúdo; não permitir que upload direto contorne o processador. Nome UUID e WebP, sem importação de URL arbitrária. Documentar origem/direitos antes de promover arquivo ao bucket público. Testar anon e usuário comum tentando ler/escrever/apagar em ambos os buckets.

Segredos: nenhuma chave privilegiada em NEXT_PUBLIC_, bundle, query string ou logs. Service role apenas em módulo server-only e somente onde a operação exige privilégio. Ambientes separados. CORS não substitui RLS. Server Actions devem validar entradas e autorização em toda chamada; verificar Origin/CSRF no fluxo final.

## Inventário de privacidade a finalizar

| Fluxo | Dados mínimos | Destino | Situação |
|---|---|---|---|
| Visualizar catálogo | Requisição HTTP; IP pode existir nos logs da hospedagem | Hospedagem a contratar/configurar | Retenção e operadores pendentes |
| Chamar WhatsApp | Produto/linha selecionado no texto do link; dados que a pessoa enviar no serviço | WhatsApp/Meta e atendimento Royal | Sem copiar conversa para banco |
| Administração futura | Identidade do gestor, sessão, MFA e autoria de alterações | Auth/banco privados | Ainda não implantado |
| Analytics | Nenhum fornecedor instalado | — | Decidir necessidade/base antes de adicionar |

Inventariar cookies/localStorage/scripts efetivamente carregados após a hospedagem e após integrar Auth. Não criar banner de aceite decorativo. Se houver rastreamento opcional baseado em consentimento, bloquear antes da escolha, dar rejeição equivalente e revogação. Não copiar o aceite implícito de navegação da referência comercial.

Antes de publicar política definitiva: nome empresarial/inscrição aplicável, endereço, contato de privacidade, finalidades/bases, operadores e transferências, retenção por finalidade, exclusão, direitos e procedimento proporcional de identificação. Confirmar entrega, encargos, disponibilidade, troca/arrependimento e atendimento com Deyvid. Não inventar identidade jurídica, endereço ou prazo único de retenção.

## Backup e restauração

Proposta a aprovar com o responsável: backup diário criptografado do banco, cópia versionada dos objetos e manifesto de hashes; acesso restrito e cópia em conta separada. Definir custo, retenção, RPO/RTO e responsável antes de ativar. Backup de banco não deve ser descrito como cópia automática de todo Storage.

Ensaio antes da publicação: restaurar banco em ambiente isolado; restaurar objetos em bucket privado; comparar contagem/hash de amostra e relações; testar grants/RLS novamente; validar catálogo e login de teste; registrar data, duração e falhas; revogar acessos temporários. Não restaurar por cima de produção como teste. Nenhuma restauração remota foi realizada nesta sessão.

## Incidente

1. Registrar horário, identificador e responsável; restringir acesso às evidências. Não colar tokens ou conversas em tickets.
2. Conter acesso comprometido, revogar sessões/credenciais e isolar o componente afetado sem destruir evidências.
3. Determinar dados/pessoas/operadores afetados e avaliar risco ou dano relevante.
4. Corrigir e validar a fronteira explorada; restaurar somente de fonte verificada e monitorar recorrência.
5. Avaliar comunicação à ANPD e titulares conforme LGPD/Resolução 15/2024, prazo aplicável e eventual enquadramento de pequeno porte. O responsável jurídico deve validar o caso; não aplicar um prazo universal a qualquer falha técnica.
6. Registrar causa, controles corretivos e teste que impede recorrência.

Fontes: [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), [Decreto 7.962/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm), [ANPD incidentes](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Storage](https://supabase.com/docs/guides/storage/security/access-control), [Sharp](https://sharp.pixelplumbing.com/api-output/), [PGlite](https://pglite.dev/docs/).
