# Royal Imports

Site da Royal Imports: catálogo de perfumes e página de mobilidade elétrica, com atendimento pelo WhatsApp. O projeto usa Next.js 16, React 19, Tailwind CSS, Supabase e Vercel.

## Desenvolvimento local

1. Instale Node.js compatível com o `package-lock.json`.
2. Entre em `site/` e execute `npm ci`.
3. Copie `site/.env.example` para `site/.env.local` e configure apenas as variáveis necessárias. Sem credenciais do Supabase, o site usa `site/data/seed.json` para preview local.
4. Execute `npm run dev` e abra `http://localhost:3000`.

Verificações em `site/`: `npm test`, `npm run lint`, `npm run build`, `npm run test:e2e` e `npm run test:e2e:seed`. O Playwright usa Chromium; instale-o com `npx playwright install chromium` se necessário.

## Estrutura

- `site/`: aplicação, catálogo, painel e testes.
- `supabase/`: migrações, seed SQL e documentação do banco.
- `docs/`: decisões de design, auditorias, operação e pendências.
- `tools/`: scanner de segredos e inventário de Storage.

Leia `PRODUCT.md`, `DESIGN.md`, `site/AGENTS.md` e `docs/auditoria/2026-11-28-hardening-v2.md` antes de alterar a experiência ou publicar. O projeto ainda tem pendências de validação comercial, direitos das fotos, segurança remota, privacidade, backup e LCP. O preview local não representa aprovação para produção.

## Segurança no compartilhamento

`site/.env.local`, chaves privadas, tokens, dumps de banco e dados de clientes não entram no Git. Passe acessos ao outro dev por convite do GitHub e canais seguros. Não envie credenciais pelo repositório ou por issues.
