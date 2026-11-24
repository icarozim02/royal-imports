"""Troca fotos fracas (cenário escuro, mão, loja, recorte do PDF) por foto de estúdio da
distribuidora oficial da marca (brandcollectionatacado.com.br) ou da loja Brand Collection
(perfumebrandcollection.com.br, árabes 100 ml), conferidas frasco a frasco com o catálogo Royal.

Entrada (fora do git): para-o-gpt/retorno/vitrine/atacado/<id>/<n>.jpg e atacado.json.
Saída: site/public/brand/products/<id>-loja-v1(.frasco).webp + seed, apresentação, galeria,
manifesto e curadoria. Só redimensiona (<=1600 px) e converte para WebP q90.
Ordem: extract_catalog.py -> integrate_brand_catalog.py -> apply_store_photos.py -> vitrine_ranking.py

    para-o-gpt/retorno/revisao-imagens/python-env/Scripts/python.exe -I tools/apply_store_photos.py
"""
import hashlib, io, json, sys
from pathlib import Path
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "para-o-gpt/retorno/vitrine/atacado"
SITE = ROOT / "site"
OUT = SITE / "public/brand/products"
ATACADO = "https://www.brandcollectionatacado.com.br/ (distribuidora Brand Collection)"
LOJA = "https://www.perfumebrandcollection.com.br/ (loja Brand Collection, árabes 100 ml)"

# pasta em fontes -> (id no site, foto principal = frasco, foto da galeria = frasco e caixa, origem)
TROCAS = {
    "007": ("brand-007", 0, None, ATACADO), "043": ("brand-043", 1, 0, ATACADO), "054": ("brand-054", 0, None, ATACADO),
    "084": ("brand-084", 1, 0, ATACADO), "126": ("brand-126", 1, 0, ATACADO), "181": ("brand-181", 2, 0, ATACADO),
    "193": ("brand-193", 0, None, ATACADO), "194": ("brand-194", 4, 0, ATACADO), "214": ("brand-214", 1, 0, ATACADO),
    "242": ("brand-242", 1, 0, ATACADO), "246": ("brand-246", 1, 0, ATACADO), "283": ("brand-283", 3, 0, ATACADO),
    "374": ("brand-374", 3, 0, ATACADO), "386": ("brand-386", 2, 0, ATACADO), "387": ("brand-387", 1, 0, ATACADO),
    "433": ("brand-433", 3, 0, ATACADO), "440": ("brand-440", 3, 0, ATACADO),
    "ameerat-al-arab": ("ameerat-al-arab", 3, 0, LOJA), "durrat-al-aroos": ("durrat-al-aroos", 3, 0, LOJA),
}


def load(p): return json.loads(p.read_text(encoding="utf-8"))
def dump(p, d): p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def to_webp(src, dest):
    img = Image.open(src).convert("RGB")
    img.thumbnail((1600, 1600), Image.LANCZOS)
    buf = io.BytesIO(); img.save(buf, "WEBP", quality=90, method=6); data = buf.getvalue(); dest.write_bytes(data)
    return img.width, img.height, "#%02x%02x%02x" % img.getpixel((2, 2)), hashlib.sha256(data).hexdigest()


seed = load(SITE / "data/seed.json"); pres = load(SITE / "data/photo-presentation.json")
gal = load(SITE / "data/product-galleries.json"); manifest = load(SITE / "public/brand/manifest.json")
curation = load(SITE / "public/brand/catalog-curation.json"); urls = load(SRC.parent / "atacado.json")
by_id = {p["id"]: p for p in seed["products"]}
manifest = [m for m in manifest if not str(m.get("id", "")).startswith("loja-v1-")]

for folder, (pid, main, extra, origin) in TROCAS.items():
    files = sorted((SRC / folder).iterdir())
    paths = []
    for role, idx in (("frasco", main), ("caixa", extra)):
        if idx is None: continue
        name = f"{pid}-loja-v1{'' if role == 'frasco' else '-caixa'}.webp"
        w, h, surface, sha = to_webp(files[idx], OUT / name)
        web = f"/brand/products/{name}"
        pres[web] = {"width": w, "height": h, "framing": "bottle" if role == "frasco" else "package", "surface": surface}
        rel = urls.get(folder) or []
        src_url = f"https://assets.sistemawbuy.com.br/arquivos/2991e0dc262d35f367db71db5650f367/produtos/{rel[idx]}.jpg" if idx < len(rel) else None
        manifest.append({
            "id": f"loja-v1-{pid}-{role}", "file": f"products/{name}", "width": w, "height": h, "product_reference": pid,
            "component": "ProductPhoto" if role == "frasco" else "ProductGallery", "source": origin,
            "source_image": src_url or files[idx].name, "source_vendor": origin.split(" (")[0],
            "origin": "Foto de estúdio da loja; só redimensionada (<=1600 px) e convertida para WebP q90, sem recorte, retoque ou IA",
            "identification": "frasco conferido com a foto do catálogo Royal", "status": "preview; autorização comercial pendente", "sha256": sha,
        })
        paths.append(web)
    by_id[pid]["image_path"] = paths[0]
    curation[pid] = paths[0]
    if len(paths) > 1: gal[pid] = [{"src": paths[1], "label": "Frasco e caixa"}]
    else: gal.pop(pid, None)

for path, data in ((SITE / "data/seed.json", seed), (SITE / "data/photo-presentation.json", pres), (SITE / "data/product-galleries.json", gal),
                   (SITE / "public/brand/manifest.json", manifest), (SITE / "public/brand/catalog-curation.json", curation)):
    dump(path, data)
print(f"{len(TROCAS)} produtos com foto de estúdio nova")
