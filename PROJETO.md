# PROJETO (memória curta, ≤ 2 KB; atualizar ao fim de cada bloco)

**O que é:** landing page de venda da Royal Imports (perfumes árabes/Brand Collection + scooters elétricas com banco), loja física em Planaltina-DF. Toda venda termina no WhatsApp do Deyvid (dono). Ele precisa trocar preço/catálogo pelo celular.
**Stack (proposta, não aprovada):** Next.js App Router + Tailwind v4 + GSAP/Lenis · Supabase (banco, fotos, login do Deyvid) · Vercel.
**Comandos:** (ainda sem código)
**Estado (23/11/2026):** brainstorming. Material lido: kit do ChatGPT (`ROYAL_IMPORTS_LANDING_REFERENCIAS_V2.zip`), 41 artes de produto + 7 fotos limpas em `perfumes/`, Instagram @royal.perfumes.oficial, referência motochefebrasil.com.br. Catálogo PDF (52 MB) ainda não extraído.
**Decidido:** direção CLARA (off-white/grafite/dourado pontual); Brand Collection por código + família, sem nome de grife. Design doc: `docs/superpowers/specs/2026-11-23-royal-landing-design.md`.
**Pendências / próximo passo:** 1) Design doc APROVADO 23/11. Plano: `docs/superpowers/plans/2026-11-23-royal-landing.md` (Tasks 0-12), aguardando revisão + escolha de execução. 2) Task 7 (criar Supabase) e deploy precisam de OK. 3) Deyvid: scooters (modelos/preço/foto), endereço/horário, domínio.
**Regras do projeto:**
- Nunca inventar preço, specs de scooter, garantia ou estoque.
- Brand Collection: não citar o nome do perfume de grife "inspirado" (marca registrada).
- Preço é texto editável, nunca dentro da imagem (as 41 artes têm preço embutido; não servem como foto de card).
- Scooter = modelo com banco (citycoco), nunca patinete em pé.
**Como achar código:** grep; não ler pastas inteiras.

## Aprendido
- Kit do ChatGPT pede off-white minimalista, mas a marca real (Instagram/artes) é preto + dourado + verde-escuro. Decidir antes de desenhar.
