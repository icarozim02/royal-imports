# Próxima sessão: Royal Imports

> Abrir uma sessão nova do Claude Code com a pasta `C:\Users\Icaro\Desktop\Projetos DEV\Landinpage Royal` e colar a seção "Prompt" abaixo.
> Preparado em 23/11/2026, depois da auditoria e dos lotes 3 e 4 de imagens. Último commit: `fa48395` (branch `feat/landing`, sem remoto).

---

## Prompt

Vamos continuar a landing da Royal Imports. Leia primeiro, só isto:
1. `PROJETO.md` (estado e aprendizados).
2. `docs/auditoria/2026-11-23-auditoria-completa.md`: achados, o que já foi corrigido e o que está aberto.
3. `docs/design/confirmacoes-deyvid-catalogo.md`: o que só o Deyvid responde.

Não refaça a auditoria nem a pesquisa de imagens; está tudo registrado. Comece pelo **bloco A** e só passe ao próximo com ele verde.

### A. Link próprio por perfume (prévia no WhatsApp): FEITO em 23/11 (`/p/[id]`)
Hoje o link de um perfume é `/#produto-<id>`. O servidor não vê o `#`, então a prévia no WhatsApp sempre mostra a home.
- Criar uma URL que o servidor veja: `/p/[id]`, ou `/?p=<id>` com `generateMetadata`.
- Gerar a prévia com o frasco e o nome. Reaproveitar `app/opengraph-image.tsx`, sem preço na imagem.
- A gaveta continua igual e o botão "Copiar link deste perfume" passa a copiar a URL nova.
- Voltar/Avançar seguem funcionando: o teste `tests/e2e/discovery.spec.ts` cobre isso.
- Testes: e2e de `og:image` por produto, e link antigo `#produto-x` continua abrindo a gaveta.

### B. Medição e SEO (Task 11 do plano): FEITO em 23/11 (evento whatsapp_click; LCP mediano 2,42 s)
- **Clique no WhatsApp:** evento com produto e seção. Usar só o que funcionar sem cookie de terceiros; a CSP precisa liberar o destino.
- **LCP:** está em 2,6 s no laboratório e a meta é ≤ 2,5 s. O elemento de LCP é o frasco do hero, com 165×252 px no celular. Medir de novo e otimizar a cadeia crítica, sem tirar o preço da primeira pintura.

### C. Painel do Deyvid (Tasks 7–10): FEITO em 23/11 (Supabase criado com OK; falta conta do Deyvid, ver supabase/README.md)
- **Projeto Supabase:** criar só com o OK. A migração local já existe (`supabase/migrations/202611230001_catalog.sql`: RLS, MFA aal2, auditoria).
- **Junto com o painel:**
  - cache do catálogo com revalidação ao salvar (`revalidateTag`/`revalidatePath`);
  - `images.remotePatterns` e `img-src` na CSP para o Storage;
  - o Zod aceita `installments: 0`, mas o banco exige de 1 a 24.
- **Onboarding do Deyvid:** ele vai precisar de um aplicativo autenticador por causa do MFA.

### D. Publicação (Task 12), **só com OK explícito**
- Na Vercel, o `npm run build` roda `scripts/prune-public.mjs`, que tira de `public/` o que o catálogo não usa. Conferir no log: "N arquivo(s) fora do ar".
- `SITE_URL` + `SITE_INDEXABLE=true` só no domínio final.
- Medir o Lighthouse na Vercel.

### Catálogo completo: FEITO em 24/11
122 produtos, todos com foto. Ler `docs/design/2026-11-24-catalogo-completo.md` (lista do que o Deyvid confirma: preços divergentes, Nina Ricci, notas faltando).

## Decisões pendentes (perguntar ao Ícaro, não decidir sozinho)
1. **Direitos das fotos.**
   - 27 fotos vêm de fabricantes (Lattafa USA, Armaf UK, Afnan, Al Wataniah); é a prática comum de revenda, mas não há autorização formal.
   - 13 vêm de lojas (The King of Parfums; a do Bad Femme vem da Oscar). Ver `docs/design/2026-11-23-lotes3-4-imagens-oficiais.md`.
2. **OK para criar o projeto Supabase** e para publicar.
3. **Domínio.**

## Pendências do Deyvid
- **Foto física das 12 unidades de 25 ml** (9 Brand e 3 Arabic). Hoje elas aparecem como cartão por código, e "Explore as coleções" mostra "Fotos em preparação" duas vezes.
- **Ameerat Al Arab, Qaed Al Fursan e Musamam White Intense:** foto própria, ou confirmar a versão. O Musamam oficial tem outro adorno.
- **Volumes:** o cadastro diz 100 ml, mas os fabricantes vendem 105, 90, 85 ou 80 ml em vários itens (lista em `confirmacoes-deyvid-catalogo.md`). Não alterar sem ele.
- **Dados da loja e da marca:** endereço e horário, arquivo do brasão original, modelos e preços das scooters, políticas e dados jurídicos.

## Regras que não mudam
- Paleta clara (off-white, grafite), dourado pontual, vermelho só em scooter.
- Brand Collection sem nome de grife (há teste).
- O WhatsApp é o único CTA de compra.
- Não inventar preço, especificação, depoimento ou volume.
- **Imagens:** só fonte oficial do fabricante, comparada frasco a frasco. Sem retoque, sem IA no frasco, sem texto ou preço dentro da imagem.
- **Pipeline de imagem:** `site/tests/prepare-studio-batch*.mjs`, com registro em `public/brand/manifest.json`, `catalog-curation.json` e `data/photo-presentation.json`. Fontes baixadas ficam em `para-o-gpt/retorno/revisao-imagens/` (fora do git).
- **Supabase, deploy e domínio:** só com OK explícito do Ícaro.

## Como trabalhar (lições desta sessão)
- **Validar:** em `site/`, rodar `npm test`, `npm run lint`, `npm run test:e2e` e `npm run test:e2e:seed` (npm com `dangerouslyDisableSandbox`). Para simular a publicação: `PRUNE_PUBLIC=1 npm run test:e2e:seed`, que roda numa **cópia** porque apaga arquivos de `public/`.
- **Sessão paralela** (Codex): tocar só em arquivos que ela não está editando e fazer o build numa cópia; o build na pasta sobrescreve o preview da outra.
- **Commit:** fazer cedo e em blocos. O V2 passou o dia inteiro fora do git.
- **Teste de JSON de `public/`:** ler o arquivo com `readFileSync`, nunca com `import`, senão o build da Vercel quebra depois da limpeza de `public/`.
- **Preview:** `royal-site` na porta 3100 (`npm run dev`).
- **Subagentes:** cada um custa uns 90 mil tokens só para abrir. Executar direto e usar no máximo uma revisão independente no fim.
