# Pedido ao GPT: cena de fundo do topo (Royal Imports)

> Cole o texto da seção "Pedido" no GPT. Ele gera **só a imagem**; não mexe no código do site.
> O topo é do Claude: `Hero.tsx`, `HeroShowcase.tsx` e o CSS do topo em `globals.css`.
> Maquete aprovável em `para-o-gpt/retorno/maquete-hero/index.html` (servir com `python -m http.server 4180` nessa pasta).

## Como o topo funciona (para a imagem encaixar)
- O fundo é uma imagem inteira atrás de tudo. Texto, preço e botões são HTML por cima.
- Os frascos são **fotos reais recortadas** e entram por cima da imagem, em código, sobre um pódio. Por isso a imagem **não pode ter frasco nenhum**.
- O arco dourado e o pódio também são desenhados em código, para acompanhar os frascos em qualquer tela. A imagem dá a atmosfera: cor, luz e textura.
- Desktop: texto no terço esquerdo; frascos no centro-direita; a scooter numa janela em arco à direita.
- Celular: texto em cima; frascos e scooter embaixo.

## Pedido

Crie duas imagens de fundo para o topo do site da Royal Imports, uma loja de perfumes árabes originais que também vai vender scooters elétricas. A marca é um brasão com coroa e a letra R, em verde-escuro e dourado.

**Formatos:** 1536×1024 (desktop) e 1024×1536 (celular). Mesma cena nos dois, recomposta para cada formato.

**O que a imagem tem:**
- Fundo verde-esmeralda profundo (#0B2A22), escurecendo para #061813 nas bordas.
- Um brilho dourado quente e difuso (#C9A96A), como luz de vitrine, centrado onde vão ficar os frascos: centro-direita no desktop, metade de baixo no celular.
- Textura sutil de luxo: veludo ou seda verde com dobras suaves, ou um padrão geométrico árabe (muxarabi) em dourado muito discreto, quase sumindo no escuro.
- Área calma e escura onde fica o texto: terço esquerdo no desktop, terço de cima no celular. Nessa área, nada além de cor e textura bem leve.

**O que a imagem NÃO pode ter:**
- frasco, perfume, caixa, produto ou scooter;
- texto, letra, número, logotipo, brasão ou coroa;
- mármore, balcão, prateleira, vitrine de loja, chão de showroom, pessoas;
- arco ou pódio desenhados (o site já desenha);
- vermelho (reservado às scooters);
- vinheta preta pesada ou desfoque artificial exagerado.

**Acabamento:** fotográfico, sem cara de 3D genérico, com contraste suave. Exportar em PNG, sem compressão visível.

## Depois de gerar
Salvar em `para-o-gpt/retorno/hero-cena/` com os nomes `cena-desktop.png` e `cena-celular.png`, e avisar o Claude para encaixar e conferir.
