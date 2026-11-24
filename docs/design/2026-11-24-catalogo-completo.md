# Catálogo completo: grades Brand/Arabic do PDF (24/11/2026)

O extrator ignorava as grades das pp. 10–15 e 23–26. Agora o site tem **122 produtos** (43 árabes 100 ml, 68 Brand, 11 Arabic), todos com foto.

- **67 novos:** 44 Brand fem., 19 Brand masc., 2 frascos grandes (Nº 087 80 ml e Nº 070 100 ml), 8 Arabic. Os 12 de 25 ml que já existiam ganharam foto (dados preservados).
- **Identificação:** cada item do PDF foi ligado ao código pelo número impresso no frasco/caixa da foto do próprio PDF ou pela inspiração declarada no revendedor. Prova por item em `para-o-gpt/retorno/catalogo-completo/mapa-pdf.py` e no campo `identification` do manifesto.
- **Fotos:** fabricante Brand Collection (perfumebrandcollection.com.br) quando há; senão revendedor Brand Collection SP. Só redimensionadas (≤1600 px) e convertidas para WebP. 014, 440 e A038 não existem em nenhuma das duas lojas: usam a foto do próprio catálogo Royal (baixa resolução, ~300 px).
- **Preço e estoque:** do PDF. Sem estoque no PDF: Nº 087 (25 ml), 323, 325.
- **Site sem nome de grife:** nomes "Brand Collection Nº X"; Arabic usa o nome da própria linha (Minha Essência, Ouro Cósmico...). Teste de grifes passou.
- **Supabase:** sincronizado (`supabase/seed/202611240001_catalogo_completo.sql`, gerado por `tools/seed_to_supabase_sql.py`).
- **Script:** `tools/integrate_brand_catalog.py` (idempotente; rodar depois de `extract_catalog.py`).

## Para o Deyvid confirmar
1. **Preço divergente entre PDF e cadastro** (mantido o do cadastro): Nº 340 (site 89,90 / PDF 79,90), 267 (149,90 / 89,90), 216 (99,90 / 79,90), 427 (129,90 / 79,90), 214, 423 e 321 (99,90 / 79,90), A020 (129,90 / 89,90), A019 e A031 (99,90 / 89,90).
2. **Fora do site:** "Nina Ricci" (frasco sem número legível) e a 2ª "Chance" da p. 14 (repete o Nº 039). Arabic "Floral Bouquet" entrou como A022 Lembrança (nome na caixa).
3. **Código pela foto e não pelo nome do PDF:** "Black Opium" = Nº 374, "Angel" = Nº 283. Confirmar.
4. **Sem notas publicadas** (a loja não informa): 014, 357, 374, 356, 246, 440, 054, 387, 386, 433, 181, 190, 178, A038.
5. Olympea grande: fabricante diz 80 ml, PDF diz 100 ml (cadastrado 80 ml). Itens marcados "amostra/vitrine" no PDF ficaram à venda.
6. Direitos das fotos de fabricante/revenda: mesma pendência das outras fotos externas.
