# Próxima sessão: refino de front-end da Royal Imports

> Cole isto numa sessão nova do Claude Code com a pasta `C:\Users\Icaro\Desktop\Projetos DEV\Landinpage Royal` aberta.

---

Vamos refinar o front-end da landing da Royal Imports. **O site está genérico demais e tem que melhorar bastante.** Esta sessão é de design de verdade, não de polimento tímido.

## 0. Antes de tudo (contexto, sem reler o que não precisa)
1. Ler `PROJETO.md`, `PRODUCT.md` e o surface brief `.impeccable/surfaces/site-app-page-tsx.md` (Direction contract "Fita de prova").
2. Ler o retorno do ChatGPT em `para-o-gpt/retorno/`: crítica, referências, proposta de página e as **imagens geradas**. Se a pasta estiver vazia, perguntar ao Ícaro antes de seguir.
3. Estado do código: branch `feat/landing`. Tasks 0-6 do plano (`docs/superpowers/plans/2026-11-23-royal-landing.md`) prontas e revisadas. Ledger em `.superpowers/sdd/2026-11-23-royal-landing/progress.md`, com as pendências "minor (deferred)".
4. Preview: subir com o preview `royal-site` (porta 3100), já configurado.

## 1. Skills, nesta ordem
1. **`/impeccable critique`** na home: nota de base, com captura em 390 e 1440 px.
2. **`/impeccable`** para a nova direção: o contrato "fita de prova" é bom no conceito e fraco na execução. Usar `bolder` e, onde couber, `overdrive`, mais `typeset`, `layout` e `colorize` (sem fugir da paleta clara pinada). Atualizar o Direction contract no surface brief se a execução mudar.
3. **`/frontend-design`**: reconstruir as seções com composição forte (não é para ajustar margem).
4. **`/emil-design-eng`**: acabamento de interação: hover, press, gaveta, tempos, curvas, detalhes invisíveis.
5. **`animate`**: revisar o movimento depois da nova composição.
6. **`/impeccable audit`** + `impeccable detect` no fim, depois o documenter escreve o `DESIGN.md` (exigência do contrato: sem DESIGN.md o trabalho não terminou).

## 2. Diagnóstico do genérico (ponto de partida; confirmar na critique)
1. A primeira tela parece página de produto: foto pequena, muito vazio, nenhuma atmosfera.
2. As fotos do PDF (~480 px) têm fundos diferentes, e a vitrine parece marketplace.
3. Seções só de texto: coleções, scooters, "por que comprar", loja.
4. Sem identidade: logo só em texto; o brasão real (coroa + R, verde e dourado) não aparece; sem gente, loja ou Planaltina.
5. A fita de prova está tímida: três caixinhas brancas em vez de um gesto visual forte.

## 3. O que entra nesta sessão
- Integrar as imagens do ChatGPT (`para-o-gpt/retorno/` → `site/public/brand/`, em WebP, com `sizes` e `priority` só no LCP). Registrar a origem de cada imagem (gerada por IA, provisória ou definitiva) em `site/public/brand/ORIGEM.md`.
- Hero com atmosfera: imagem de fundo (fitas/matéria-prima) + frasco real + preço monumental. No celular, vender em 3 segundos.
- Coleções e famílias olfativas com imagem (matérias-primas), não com lista de texto.
- Vitrine com fundo uniforme nos cards (tratar a foto do PDF sobre papel, ou moldura de "fita"), até chegarem as fotos novas do Deyvid (guia de foto em `para-o-gpt/retorno/`).
- Brasão real da marca no header e no rodapé, se o Ícaro mandar o arquivo; senão, pedir.
- Scooters com a imagem provisória da cidade + "Chegando em breve".

## 4. Regras que não mudam
- Paleta clara: off-white `#F8F8F6`, grafite `#1E2023`, dourado `#A7834B` pontual, vermelho `#BE262E` só em scooters. Nada de site todo preto e dourado.
- Nunca: nome de grife na Brand Collection (há teste: `site/tests/fixtures/forbidden-names.ts`), frasco inventado por IA, texto dentro de imagem, "Royal" em produto de terceiros, preço/spec/depoimento inventado.
- O WhatsApp é o único CTA de compra. O preço do hero aparece pronto na primeira pintura.
- Mobile primeiro. Lighthouse mobile ≥ 85, LCP ≤ 2,5 s, CLS ≤ 0,1. Respeitar `prefers-reduced-motion`. Sem rolagem lateral de 360 a 1440 px.
- Antes de dar algo por pronto: rodar `npm test`, `npm run test:e2e` e `npm run build` em `site/` (com `dangerouslyDisableSandbox` no npm) e olhar as capturas.
- Executar sem perguntar; parar só para Supabase, deploy ou dado que só o Deyvid tem.

## 5. Depois do refino (fila do plano)
- Task 11 (SEO local + clique no WhatsApp) pode rodar sem OK.
- Tasks 7-10 (Supabase + painel do Deyvid) **precisam do OK do Ícaro para criar o projeto Supabase**.
- Task 12: acabamento e publicação na Vercel, só com OK.

## 6. Pendências do Deyvid
Fotos dos perfumes no padrão do guia, arquivo do brasão/logo, endereço e horário da loja, modelos e preços das scooters, domínio, e confirmar Kenz Al Malik, Durrat Al Taif e Hawas Black (estão nas artes, mas não no PDF).
