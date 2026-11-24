# Supabase da Royal Imports

Projeto remoto criado em 23/11/2026 com OK do Ícaro: `royal-imports` (ref `bxiohoxvmqotxvrctial`, sa-east-1, plano grátis, organização AURALEN).

Aplicado no remoto, nesta ordem:
1. `migrations/202611230001_catalog.sql`: catálogo, configurações, tabelas privadas, RLS com admin + MFA (aal2), auditoria.
2. `migrations/202611230002_storage.sql`: bucket público `products` (só WebP, até 5 MB); enviar/trocar/apagar exige admin com MFA.
3. `migrations/202611230003_admin_check.sql`: `public.catalog_admin_status()` para o painel saber se a sessão pode editar.
4. `seed/202611230001_seed_catalog.sql`: carga inicial (55 produtos + configurações) gerada de `site/data/seed.json`.

Conferido pela API pública: leitura de produtos funciona; `PATCH` com a chave pública dá `permission denied`; tabelas privadas não aparecem na API. Advisor de segurança só acusa "RLS sem policy" nas tabelas de `private`, que é proposital (ninguém de fora lê).

`site/.env.local` (fora do git) usa a URL e a chave publicável (`sb_publishable_…`). Nunca colocar a service role no site.

## Pendente (ação do Ícaro no painel do Supabase)
- **Authentication → Sign In / Providers:** desligar "Allow new users to sign up". Quem se cadastrar sozinho não edita nada (RLS), mas não precisa existir.
- **Authentication → Users → Add user:** criar a conta do Deyvid (e a sua, se quiser) com e-mail e senha. Depois rodar, trocando o e-mail:
  `insert into private.admins(user_id) select id from auth.users where email = 'EMAIL';`
- No primeiro acesso a `/admin`, o painel pede para cadastrar um aplicativo autenticador (Google ou Microsoft Authenticator). Sem ele não há edição (aal2).
- Backup/restauração: o plano grátis não tem PITR; definir rotina antes de publicar (ver `docs/security/2026-11-23-controles-e-operacao.md`).
