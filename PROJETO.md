# PROJETO (memória curta, ≤ 2 KB; atualizar ao fim de cada bloco)

**O que é:** landing de venda da Royal Imports (perfumes árabes + Arabic/Brand Collection 25 ml + scooters em breve), loja em Planaltina-DF. Toda venda fecha no WhatsApp do Deyvid (dono), que vai editar o catálogo pelo celular.
**Stack:** Next.js 16 + Tailwind v4 + GSAP/Lenis em `site/` · Supabase (ainda não criado) · Vercel. Branch `feat/landing`.
**Comandos (em `site/`, npm com dangerouslyDisableSandbox):** `npm test` · `npm run test:e2e` · `npm run build` · preview `royal-site` na porta 3100.
**Estado (23/11/2026):** Tasks 0-6 prontas e revisadas (design, esqueleto, domínio, catálogo de 55 produtos do PDF, fonte de dados, página pública, animações). Ícaro achou o visual GENÉRICO, e a próxima sessão é de refino.
**Próximo passo:** 1) Ícaro roda `para-o-gpt/PROMPT-CHATGPT.md` no ChatGPT e salva o retorno/imagens em `para-o-gpt/retorno/`. 2) Sessão nova com `docs/prompts/PROXIMA-SESSAO-REFINO.md`. 3) Depois: T11 (SEO); T7-10 (Supabase/painel) precisam de OK.
**Regras do projeto:**
- Paleta clara pinada; direção "fita de prova" (`.impeccable/surfaces/site-app-page-tsx.md`).
- Nunca inventar preço/spec/depoimento; nunca nome de grife na Brand Collection (teste em `site/tests/fixtures/forbidden-names.ts`); nunca frasco gerado por IA.
- Preço é texto (nunca na imagem); preço do hero aparece na 1ª pintura.
- Plano: `docs/superpowers/plans/2026-11-23-royal-landing.md`; ledger: `.superpowers/sdd/2026-11-23-royal-landing/progress.md`.

## Aprendido
- Kit do ChatGPT pedia off-white; a marca real é preto/dourado. O dono escolheu claro.
- As 41 artes do Instagram têm preço embutido: servem só como fonte de dados. As fotos do PDF têm ~480 px, então as fotos novas do Deyvid são o maior ganho visual.
- O launch.json do preview vive em `Documents\skill claude\.claude\launch.json`, não na pasta do projeto.
