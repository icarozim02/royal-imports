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

Fonte curada: se `site/public/brand/yara-studio.webp` existir, o extrator preserva a referência dessa fotografia para Yara no seed. Sua origem e status de uso estão no manifesto/ORIGEM.md. Os demais produtos continuam vindos das fontes originais.

A curadoria externa em site/public/brand/catalog-curation.json é reaplicada pelo extrator somente quando o arquivo local correspondente existe. tools/compare_king_catalog.py consulta a busca pública da referência com até3 requisições simultâneas, guarda o HTML/metadados fora do git e não altera preços/seed. A integração exige revisão visual separada e registro de direitos.

Primeiro lote de estúdio: a curadoria também aceita caminhos /brand/products/*.webp e null explícito. Null mantém fora da vitrine uma arte cuja embalagem física não foi confirmada. Não substituir esse valor pelo arquivo antigo extraído. Os seis mestres são cópias sem edição das fontes curadas, produzidas por site/tests/prepare-studio-batch.mjs. O script é idempotente, compara hashes e verifica que os dados comerciais não mudaram.

Neste ambiente, a validação do extrator usou o Python isolado em para-o-gpt/retorno/revisao-imagens/python-env/Scripts/python.exe, com pymupdf2.1 e Pillow13.0.0. A instalação global de Python não tinha pymupdf. O ambiente fica fora do git; não é dependência de execução do site.

Lote2: scripts em site/tests/search-studio-remainders.mjs, collect-studio-candidates.mjs e prepare-studio-batch2.mjs fazem pesquisa pública, pranchas e integração revisada, respectivamente. A integração compara pixels RGBA antes/depois da conversão WebP sem perdas e preserva dimensões/dados comerciais. Fontes e aliases escolhidos constam no relatório docs/design/2026-11-23-lote2-imagens.md; os arquivos brutos ficam fora do git. O script do lote1 agora preserva metadados/aprovação do lote2 ao reexecutar.

Catálogo completo (24/11): depois de `extract_catalog.py`, rodar `tools/integrate_brand_catalog.py` (mesmo Python isolado). Ele recoloca os 67 itens das grades Brand/Arabic e as fotos dos 25 ml; insumos em para-o-gpt/retorno/catalogo-completo/. Para levar o seed ao Supabase: `python tools/seed_to_supabase_sql.py <commit-base> saida.sql` e rodar o SQL como postgres.
