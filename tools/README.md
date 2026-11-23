# tools

`extract_catalog.py` gera `site/data/seed.json` e `site/public/catalog/*.webp` a partir de
`CATALOGO ROYAL (2).pdf` e `perfumes/FOTO ROYAL    PARFUMS (N).png` (ambos fora do git).

```
pip install pymupdf pillow
python -I tools/extract_catalog.py
```

- Perfumes Arabes 100 ml (paginas 2-9 e 16-22 do PDF): nome, marca, preco (e preco antigo quando
  ha promocao), acordes, notas e foto saem do PDF. Sem preco legivel fica `price_cents: null`.
- Brand/Arabic 25 ml: tabela `ARTS_25` no script, lida visualmente das artes (codigo, notas,
  preco, genero so quando a arte diz). Nome de grife nunca entra; sem codigo confirmado seria `oculto`.
- As grades Brand/Arabic do PDF (paginas 10-15 e 23-26) sao ignoradas.
- Imagens: WebP, lado maior ate 1600 px, qualidade 82.
