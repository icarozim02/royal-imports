"""Ranking de vitrine da Royal: quem gira no topo da página e em que ordem cada linha aparece.

Grava em site/data/seed.json os campos que o painel do Deyvid já edita:
  featured = entra na rotação do topo (até 8)
  sort     = ordem dentro da linha (10, 20, 30...)
Rodar depois de extract_catalog.py e integrate_brand_catalog.py. Para o Supabase:
python tools/seed_to_supabase_sql.py <commit-base> saida.sql

Critério (24/11/2026), sem dado de venda da loja (substituir quando o Deyvid tiver):
1. Procura no mercado brasileiro de perfume árabe e inspirados: os nomes mais pedidos primeiro.
2. Foto de estúdio limpa, frasco legível: foto com cenário escuro, mão ou loja vai para o fim
   até chegar foto melhor (não esconder produto, só não abrir a vitrine com ele).
3. À venda antes de esgotado; notas completas antes de ficha incompleta.
4. Feminino e masculino alternados no começo de cada linha.
"""
import json, sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
SEED = Path(__file__).resolve().parent.parent / "site/data/seed.json"

TOPO = ["yara", "khamrah", "sabah-al-ward", "asad", "eclaire", "club-de-nuit-intense-man", "delilah", "odyssey-mandarin-sky"]

ORDEM = {
    "arabe_100": TOPO + [
        "fakhar-rose", "asad-bourbon", "angham", "fakhar-black", "bad-femme", "hawas-kobra", "yum-yum", "the-kingdom",
        "club-de-nuit-woman", "vulcan-feu", "yara-moi", "club-de-nuit-untold", "tharwah-gold", "maahir-legacy",
        "victoria", "his-confession", "club-de-nuit-urban-elixir", "raneen", "al-noble-wazeer", "art-of-nature-ii",
        "club-de-nuit-imperiale", "turathi-blue", "club-de-nuit-maleka", "historic-olmeda", "infinity-gold",
        "asad-elixir", "tiara", "fakhar-platin", "intrude", "shagaf-al-ward", "attar-we-sal",
        "durrat-al-aroos", "ameerat-al-arab",  # foto de estúdio nova (24/11)
        # foto com cenário: fim da linha até chegar foto de estúdio
        "qaed-al-fursan", "musamam-white-intense",
    ],
    "brand_25": [f"brand-{c}" for c in [
        "126", "100", "012", "070", "039", "005", "007", "116", "105", "387", "027", "008", "136", "296", "374", "054",
        "097", "427", "373", "350", "159", "181", "424", "214", "297", "386", "194", "285", "435", "242", "382", "190",
        "283", "178", "043", "084", "246", "433", "336", "440", "173", "193", "357", "069", "034", "019", "324", "177",
        "057", "109", "133", "132", "021", "303", "138", "329", "216", "423", "321", "087-80ml",
        "087", "323", "325",  # esgotados
        # foto de revenda com cenário ou recortada do PDF: fim até chegar foto de estúdio
        "356", "340", "267", "070-100ml", "014",
    ]],
    "arabic_25": [f"arabic-{c}" for c in ["a017", "a020", "a006", "a027", "a022", "a008", "a004", "a021", "a019", "a031", "a038"]],
}

seed = json.loads(SEED.read_text(encoding="utf-8"))
by_id = {p["id"]: p for p in seed["products"]}
for line, ids in ORDEM.items():
    na_linha = [p["id"] for p in seed["products"] if p["line"] == line]
    falta = [i for i in na_linha if i not in ids]
    sobra = [i for i in ids if i not in by_id]
    if sobra: sys.exit(f"{line}: ids que não existem no seed: {sobra}")
    for pos, pid in enumerate(ids + falta, 1):  # produto novo sem posição vai para o fim
        by_id[pid]["sort"] = pos * 10
    print(f"{line}: {len(ids)} ordenados" + (f", {len(falta)} sem posição no fim: {falta}" if falta else ""))
for p in seed["products"]:
    p["featured"] = p["id"] in TOPO
for pid in TOPO:
    p = by_id[pid]
    assert p["status"] == "ativo" and p["image_path"] and p["notes_top"], f"{pid} não serve para o topo"
seed["products"].sort(key=lambda p: (["arabe_100", "brand_25", "arabic_25", "scooter", "kit"].index(p["line"]), p["sort"]))
SEED.write_text(json.dumps(seed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
print("topo:", ", ".join(TOPO))
