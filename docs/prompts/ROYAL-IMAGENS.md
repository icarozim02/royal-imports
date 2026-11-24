# Prompts de produção visual Royal Imports

Usar com docs/design/2026-11-23-direcao-imagens.md. As regras de identidade física prevalecem sobre o acabamento estético.

## Cenário vazio, estudo já gerado

Ferramenta: imagegen integrada, sem referência de produto. Arquivo: para-o-gpt/retorno/revisao-imagens/estudo-fundo-estudio-v1.png. Provisório, fora do site.

Prompt usado:

> Use case: ads-marketing. Create a photographic EMPTY studio background plate for Royal Imports perfume ecommerce, landscape 3:2. No product, no bottle, no packaging, no logo, absolutely no text or letters. Art direction: modern clean architectural still life, striking composition with a single broad low plinth made of matte warm off-white mineral material, very subtle graphite edge at far right, tiny restrained brushed brass inset only on side. Seamless warm white cyclorama close to #F8F8F6. Directional large softbox light from upper left, one precise long soft grey architectural shadow, balanced negative space at left for future HTML copy, subject landing zone on right. Camera front three-quarter with low perspective, realistic commercial photography, crisp natural material, quiet powerful sculptural form. Avoid ingredients, citrus, flowers, paper strips, fabric, gradients, brown/gold luxury decor, black background, floating objects, neon, ornate decor. This is a background only to place UNCHANGED authentic bottle photography later; do not invent any products.

## Recorte de uma fotografia aprovada

Este prompt ainda não foi executado nesta revisão. Inspecionar a foto primeiro. Uma instrução de preservação não garante que o modelo a cumpra; comparar o resultado e rejeitar se houver alteração. Evitar regenerações repetidas para tentar corrigir um rótulo.

> Use case: background-extraction. Image 1 is the edit target, an approved photograph of [produto, fabricante, variante, volume]. Remove only the background, output actual transparency. Preserve the entire photographed bottle and every pixel-level identifying feature as closely as possible: silhouette, cap, neck, label, all lettering including Arabic, glass, liquid, engravings, reflections and proportions. Do not redraw, relight, beautify, recolor, sharpen by inventing detail, replace text, add logos or remove original packaging markings. Do not add a shadow, surface, box or objects. Keep the whole object inside the canvas with a small clear margin. If the source does not show a feature clearly, do not reconstruct it.

## Montagem no front-end

> Monte uma composição Royal com a fotografia aprovada de [ID] em uma camada independente. Preserve a proporção da fonte, use contain e enquadre o frasco inteiro. Catálogo: fundo claro contínuo, base e escala óptica conforme o contrato. Campanha: cenário claro aprovado e objeto com recorte fiel; não sobrepor fundo opaco a um pedestal. Marca e nome em HTML fora do produto; preço e CTA também em HTML. Sem frases ou notas dentro do bitmap. Não adicionar Royal ao rótulo, nem nome de grife aos códigos Brand Collection. Validar 390 e 1440 px, qualidade na densidade real da tela, contraste e carregamento. Se faltar fonte fiel ou autorização, registrar a pendência e usar o fallback tipográfico previsto.

## Fotografia física para o fornecedor

> Envie uma foto frontal de cada perfume vendido, com o código ou nome correspondente informado separadamente. Precisamos ver frasco inteiro, tampa e rótulo, além da caixa quando ela acompanha a venda. Use fundo liso claro, luz difusa de janela ou softbox, câmera alinhada e sem filtro. Envie o arquivo original, sem encaminhar uma captura de tela ou arte com cenário. Para as coleções de 25 ml, confirme que o recipiente e a caixa fotografados são os entregues ao cliente. Inclua uma foto simples de confirmação mesmo que a fotografia final ainda não esteja pronta.


## Scooter clara em pátio urbano — 24/11/2026

Use case: ads-marketing. Generate a landscape3:2 photorealistic conceptual mobility image for Royal Imports, a clean modern bright Brazilian retail website. This is an explicitly fictional concept, not inventory photography and not a real named location. One unbranded red seated electric scooter with black seat, practical round headlight, two mirrors, visible floorboard, parked diagonally facing left in a quiet contemporary urban courtyard of warm off-white concrete and pale stone. Entire vehicle must be comfortably inside the frame, both wheels completely visible, both mirrors fully visible, no cropping at edges,12% breathing space around vehicle. Strong clear readable silhouette, very realistic materials, natural daylight from left with soft grounded shadow, bright neutral whites, restrained graphite details, red only on scooter body. Architecture simple, one muted grey wall plane and distant green foliage at far edge. Premium commercial photograph, eye-level three-quarter front view, real proportions and physically plausible simple scooter construction. No people. No other vehicles. No text, no typography, no price, no logo, no brand, no license plate, no gold showroom, no marble plinth, no dark interior, no futuristic neon, no fake signage, no perfumes. The scooter occupies about65% of image width and70% image height, centered with space to preserve framing in mobile layouts.
