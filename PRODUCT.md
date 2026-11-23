# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Decidido no design doc (docs/superpowers/specs/2026-11-23-royal-landing-design.md): Next.js App Router + Tailwind v4 + GSAP/Lenis, Supabase (dados, fotos, login), Vercel.

## Users
- **Cliente final (principal):** moradores de Planaltina-DF e região que chegam pelo Instagram (@royal.perfumes.oficial), anúncio ou Google, e compradores de outras cidades atendidos por envio rastreado. Quase sempre no celular, decidindo rápido entre ver preço e chamar no WhatsApp. Compram para si ou para presente (kits, datas comemorativas).
- **Deyvid (dono):** atualiza preço, foto, esgotado e catálogo pelo celular, sozinho, entre um atendimento e outro.

## Product Purpose
Vitrine de venda da Royal Imports: mostrar perfumes e scooters elétricas com preço claro e levar a pessoa para o WhatsApp do Deyvid, onde a venda fecha. Sucesso = cliques no WhatsApp com produto identificado + o Deyvid mantendo o catálogo sem ajuda.

## Positioning
Melhor preço da região em perfumes árabes (promessa já pública na bio do Instagram), com loja física em Planaltina-DF por trás. Linhas: Perfumes Árabes 100 ml (Lattafa, Armaf, French Avenue, Maison Alhambra, Al Wataniah), Arabic Collection 25 ml e Brand Collection 25 ml; mais scooters elétricas com banco.

## Operating Context
- Venda não acontece no site: todo CTA abre o WhatsApp (61 99166-2978) com o produto escrito.
- Parcelamento comunicado como "até 5x sem juros" (Árabes 100 ml) e "até 2x sem juros" (25 ml).
- O catálogo hoje circula como PDF e artes com preço embutido; o site substitui isso.

## Capabilities and Constraints
- Sem carrinho, pagamento online, estoque com quantidade ou multiusuário (v1).
- Brand Collection aparece por código e família olfativa ("Brand Nº 005 · Amadeirado"); nome de grife nunca aparece no site.
- Scooters: modelos, preços e specs ainda não informados; seção mostra "Chegando em breve" até haver cadastro.
- Em aberto: endereço e horário da loja, domínio.

## Brand Commitments
- Nome no site: Royal Imports; "Royal Perfumes" como linha de perfumes.
- Logo existente: brasão com coroa e "R", verde-escuro e dourado. A marca Royal nunca é estampada em produto de terceiros.
- Voz: próxima e direta, como o Deyvid fala no WhatsApp. Simples, calorosa, sem frase de efeito vazia.
- Selos que a Royal já usa e pode repetir: "Produtos 100% originais", "Compra segura e privacidade", "Envio rápido e rastreado".

## Evidence on Hand
- Catálogo PDF (26 páginas) com preços, acordes e notas: `CATALOGO ROYAL (2).pdf`.
- Fotos limpas de frasco: `perfumes/ChatGPT Image*.png` (7) e recortes do catálogo (16, resolução limitada).
- Artes com preço embutido: `perfumes/FOTO ROYAL PARFUMS (*).png` (41), usar só como fonte de dados.
- Fotos de scooter: só referências e uma imagem gerada por IA (provisória).
- Ausentes, não inventar: depoimentos, número de clientes, avaliações, garantia, specs de scooter.

## Product Principles
1. Preço visível e verdadeiro: quem chega vê quanto custa sem precisar perguntar.
2. Um toque até o WhatsApp, com o produto já escrito.
3. O Deyvid consegue manter tudo sozinho pelo celular.
4. Nada inventado: dado que não existe não aparece.
5. Leve no 4G: movimento nunca atrasa o conteúdo.

## Accessibility & Inclusion
WCAG 2.1 AA como piso; alvos de toque ≥ 44 px; respeitar `prefers-reduced-motion`; público majoritariamente mobile com conexões variáveis.
