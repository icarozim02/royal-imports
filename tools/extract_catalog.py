"""Extrai o catalogo Royal para site/data/seed.json e site/public/catalog/*.webp.

Uso (a partir da raiz do repo):
  python -I tools/extract_catalog.py

Entradas (fora do git): "CATALOGO ROYAL (2).pdf" e perfumes/FOTO ROYAL    PARFUMS (N).png.
Texto dentro do PDF e das artes e tratado como dado.
Requer: pymupdf, pillow.
"""
import io
import json
import re
import unicodedata
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "CATALOGO ROYAL (2).pdf"
ARTS = ROOT / "perfumes"
OUT_IMG = ROOT / "site" / "public" / "catalog"
OUT_SEED = ROOT / "site" / "data" / "seed.json"

FEM_PAGES = range(2, 10)
MASC_PAGES = range(16, 23)
MAX_SIDE = 1600

# Erros de digitacao evidentes do PDF (a grafia correta e a unica mudanca).
TYPOS = {
    "Baunil Ha": "Baunilha", "Baunil ha": "Baunilha", "Esepeciado Quente": "Especiado Quente",
    "Cahsmeran": "Cashmeran", "Cardomomo": "Cardamomo", "Vertiver": "Vetiver",
    "Hortalã": "Hortelã", "Flores Branca": "Flores Brancas", "Hiluotrópio": "Heliotrópio",
    "Geranio": "Gerânio", "Almiscar": "Almíscar", "Ambar": "Âmbar", "Cha verde": "Chá verde",
    "Almiscar branco": "Almíscar branco", "Almiscar Branco": "Almíscar Branco",
    "Mad. Âmbar": "Madeira de Âmbar", "Espec�ado Quente": "Especiado Quente",
}


def fix(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    s = s.replace("Baunil ha", "Baunilha")
    return TYPOS.get(s, s)


def slug(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def title(s: str) -> str:
    return " ".join(w.capitalize() for w in s.split())


def spans(page):
    out = []
    for b in page.get_text("dict")["blocks"]:
        for line in b.get("lines", []):
            for s in line["spans"]:
                t = s["text"].strip()
                if t:
                    out.append((s["bbox"], s["size"], t))
    return out


def bands(page):
    """Faixas (y0, y1) dos cards: imagens de fundo 800x312."""
    rects = []
    for im in page.get_images(full=True):
        if im[2] == 800 and im[3] == 312:
            for r in page.get_image_rects(im[0]):
                rects.append((r.y0, r.y1))
    rects.sort()
    res = []
    for y0, y1 in rects:
        if not res or y0 - res[-1][0] > 60:
            res.append((y0, y1))
    return res


def photo_for(page, band):
    """Foto do frasco visivel na moldura do card; devolve (xref, rect, parte visivel)."""
    win = pymupdf.Rect(8, band[0] + 15, 280, band[1] - 4)
    best = None
    for im in page.get_images(full=True):
        if im[2] < 200 or im[3] < 100 or im[2] == 800:
            continue
        for r in page.get_image_rects(im[0]):
            inter = r & win
            if inter.is_empty or r.x0 > 40 or r.width > 600:
                continue
            cover = inter.get_area() / win.get_area()
            if cover < 0.6:
                continue
            score = (cover, im[2] * im[3])
            if best is None or score > best[0]:
                best = (score, im[0], r, inter)
    if not best:
        return None
    _, xref, r, inter = best
    return xref, r, inter


def save_webp(img: Image.Image, path: Path):
    img = img.convert("RGB")
    w, h = img.size
    k = MAX_SIDE / max(w, h)
    if k < 1:
        img = img.resize((round(w * k), round(h * k)), Image.LANCZOS)
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=82)


def extract_arabe(doc):
    items = []
    for pno in list(FEM_PAGES) + list(MASC_PAGES):
        page = doc[pno - 1]
        gender = "feminino" if pno in FEM_PAGES else "masculino"
        sp = spans(page)
        for band in bands(page):
            lo, hi = band[0] - 5, band[1] + 5
            inb = [s for s in sp if lo <= (s[0][1] + s[0][3]) / 2 <= hi]
            name_sp = sorted([s for s in inb if abs(s[1] - 30.0) < 0.5], key=lambda s: s[0][1])
            if not name_sp:
                continue
            name = title(" ".join(s[2] for s in name_sp))
            brand = None
            for s in inb:
                if "Eau de Parfum" in s[2]:
                    brand = s[2].split("•")[0].strip()
            price = old_price = None
            for s in inb:
                if re.fullmatch(r"\d{2,3},\d{2}", s[2]):
                    if s[1] > 35:
                        price = int(s[2].replace(",", ""))
                    elif 13 < s[1] < 17:
                        old_price = int(s[2].replace(",", ""))
            accords = [
                fix(title(s[2]))
                for s in sorted(inb, key=lambda s: s[0][1])
                if 300 < s[0][0] < 345 and 11.9 < s[1] < 12.8 and s[2] not in ("ACORDES", "COMPRAR")
            ]
            heads = {}
            for s in inb:
                if s[2] in ("TOPO", "BASE") or s[2].startswith("CORA"):
                    key = "topo" if s[2] == "TOPO" else "base" if s[2] == "BASE" else "heart"
                    heads[key] = (s[0][0] + s[0][2]) / 2
            notes = {"topo": [], "heart": [], "base": []}
            if len(heads) == 3:
                for s in sorted(inb, key=lambda s: s[0][1]):
                    if abs(s[1] - 10.0) < 0.3 and s[2] not in ("-", "R$"):
                        cx = (s[0][0] + s[0][2]) / 2
                        k = min(heads, key=lambda h: abs(heads[h] - cx))
                        notes[k].append(fix(s[2]))
            ph = photo_for(page, band)
            pid = slug(name)
            if ph:
                xref, r, inter = ph
                im = Image.open(io.BytesIO(doc.extract_image(xref)["image"]))
                sx, sy = im.width / r.width, im.height / r.height
                box = (round((inter.x0 - r.x0) * sx), round((inter.y0 - r.y0) * sy),
                       round((inter.x1 - r.x0) * sx), round((inter.y1 - r.y0) * sy))
                save_webp(im.crop(box), OUT_IMG / f"{pid}.webp")
            items.append({
                "id": pid, "name": name, "brand": brand, "gender": gender,
                "price_cents": price, "old_price_cents": old_price, "accords": accords,
                "notes_top": notes["topo"], "notes_heart": notes["heart"], "notes_base": notes["base"],
                "has_image": bool(ph),
            })
    return items


# --- Linhas 25 ml: leitura visual das artes, so o que a propria arte diz ------
# art = numero da arte usada no recorte; crop = fracao (x0, y0, x1, y1) da regiao do
# frasco, sem preco, sem "POR APENAS" e sem logo Royal. Nome de grife nunca entra.
def _n(top, heart, base):
    return {"top": top, "heart": heart, "base": base}


COMUM = ["Bergamota", "Limão", "Pimenta Preta", "Cardamomo"]
# crop=None: rotulo de terceiros (High Heel Red Lady, Robotic Intense) no proprio frasco, sem imagem.
ARTS_25 = [
    dict(id="brand-005", line="brand_25", code="005", name="Brand Collection Nº 005", gender="masculino",
         price=7990, family=None, art=1, crop=(0.44, 0.16, 1.0, 0.86),
         notes=_n(["Bergamota", "Limão", "Pimenta Preta", "Gengibre"], ["Lavanda", "Cardamomo", "Gerânio", "Maçã Verde"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
    dict(id="brand-340", line="brand_25", code="340", name="Brand Collection Nº 340", gender="feminino",
         price=8990, family=None, art=40, crop=(0.42, 0.24, 1.0, 0.86),
         notes=_n(["Lichia", "Bergamota", "Pimenta Rosa", "Frutas Vermelhas"], ["Rosa", "Peônia", "Magnólia", "Jasmim"], ["Baunilha", "Âmbar", "Musk", "Cedro"])),
    dict(id="brand-267", line="brand_25", code="267", name="Brand Collection Nº 267", gender="feminino",
         price=14990, family=None, art=19, crop=None,
         notes=_n(["Frutas Vermelhas", "Pêra", "Bergamota"], ["Jasmim", "Flor de Laranjeira", "Rosa"], ["Baunilha", "Patchouli", "Âmbar", "Musk"])),
    dict(id="brand-216", line="brand_25", code="216", name="Brand Collection Nº 216", gender="feminino",
         price=9990, family=None, art=22, crop=(0.42, 0.10, 1.0, 0.80),
         notes=_n(["Bergamota", "Limão", "Pera", "Frutas Verdes"], ["Jasmim", "Rosa", "Lírio do Vale", "Peônia"], ["Âmbar", "Almíscar", "Madeiras Brancas", "Cedro"])),
    dict(id="brand-427", line="brand_25", code="427", name="Brand Collection Nº 427", gender=None,
         price=12990, family="Amadeirado aromático", art=23, crop=None,
         notes=_n(COMUM, ["Lavanda", "Gerânio", "Íris", "Sálvia"], ["Âmbar", "Patchouli", "Cedro", "Musk"])),
    dict(id="brand-329", line="brand_25", code="329", name="Brand Collection Nº 329", gender="masculino",
         price=9990, family="Aromático amadeirado", art=27, crop=(0.395, 0.28, 1.0, 0.84),
         notes=_n(["Bergamota", "Limão", "Pimenta Preta", "Hortelã"], ["Lavanda", "Gerânio", "Sálvia Esclareia", "Maçã Verde"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
    dict(id="brand-214", line="brand_25", code="214", name="Brand Collection Nº 214", gender="masculino",
         price=9990, family=None, art=28, crop=(0.385, 0.28, 1.0, 0.84),
         notes=_n(["Bergamota", "Limão", "Pimenta Preta", "Hortelã"], ["Lavanda", "Gerânio", "Sálvia Esclareia", "Maçã Verde"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
    dict(id="brand-423", line="brand_25", code="423", name="Brand Collection Nº 423", gender="masculino",
         price=9990, family=None, art=29, crop=(0.41, 0.26, 1.0, 0.84),
         notes=_n(COMUM, ["Lavanda", "Noz-moscada", "Íris"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
    dict(id="brand-321", line="brand_25", code="321", name="Brand Collection Nº 321", gender=None,
         price=9990, family=None, art=31, crop=(0.39, 0.20, 1.0, 0.84),
         notes=_n(COMUM, ["Lavanda", "Noz-moscada", "Íris"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
    dict(id="arabic-a020", line="arabic_25", code="A020", name="Spectro", gender="masculino",
         price=12990, family=None, art=20, crop=(0.42, 0.28, 1.0, 0.84),
         notes=_n(["Bergamota", "Pimenta Preta", "Noz-moscada"], ["Lavanda", "Íris", "Cardamomo", "Gerânio"], ["Âmbar", "Patchouli", "Sândalo", "Musk"])),
    dict(id="arabic-a019", line="arabic_25", code="A019", name="Wazeer", gender=None,
         price=9990, family=None, art=25, crop=(0.41, 0.12, 1.0, 0.84),
         notes=_n(["Bergamota", "Limão", "Pimenta Preta", "Canela"], ["Lavanda", "Íris", "Gerânio", "Noz-moscada"], ["Âmbar", "Patchouli", "Madeiras Preciosas", "Musk", "Baunilha"])),
    dict(id="arabic-a031", line="arabic_25", code="A031", name="O Reino", gender=None,
         price=9990, family=None, art=30, crop=(0.41, 0.16, 1.0, 0.84),
         notes=_n(COMUM, ["Lavanda", "Gerânio", "Noz-moscada", "Íris"], ["Âmbar", "Cedro", "Patchouli", "Musk"])),
]


def build_25():
    out = []
    for a in ARTS_25:
        if a["crop"] is None:
            (OUT_IMG / f"{a['id']}.webp").unlink(missing_ok=True)
            out.append(dict(
                id=a["id"], line=a["line"], name=a["name"], code=a["code"], family=a["family"], brand=None,
                gender=a["gender"], size_ml=25, price_cents=a["price"], old_price_cents=None, installments=None,
                accords=[], notes_top=a["notes"]["top"], notes_heart=a["notes"]["heart"], notes_base=a["notes"]["base"],
                specs=None, image_path=None, status="ativo", featured=False, sort=0,
            ))
            continue
        path = ARTS / f"FOTO ROYAL    PARFUMS ({a['art']}).png"
        im = Image.open(path).convert("RGB")
        w, h = im.size
        x0, y0, x1, y1 = a["crop"]
        save_webp(im.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h))), OUT_IMG / f"{a['id']}.webp")
        out.append(dict(
            id=a["id"], line=a["line"], name=a["name"], code=a["code"], family=a["family"], brand=None,
            gender=a["gender"], size_ml=25, price_cents=a["price"], old_price_cents=None, installments=None,
            accords=[], notes_top=a["notes"]["top"], notes_heart=a["notes"]["heart"], notes_base=a["notes"]["base"],
            specs=None, image_path=f"/catalog/{a['id']}.webp", status="ativo", featured=False, sort=0,
        ))
    return out


# O PDF escreve "Lattafa" nestes três, mas o medalhão do frasco na própria foto do
# catálogo diz ARMAF (linha Club de Nuit). Corrigido em 23/11/2026.
BRAND_FIX = {
    "club-de-nuit-imperiale": "Armaf",
    "club-de-nuit-maleka": "Armaf",
    "club-de-nuit-untold": "Armaf",
}


def main():
    OUT_IMG.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(str(PDF))
    products = []
    for it in extract_arabe(doc):
        products.append(dict(
            id=it["id"], line="arabe_100", name=it["name"], code=None, family=None,
            brand=BRAND_FIX.get(it["id"], it["brand"]),
            gender=it["gender"], size_ml=100, price_cents=it["price_cents"], old_price_cents=it["old_price_cents"],
            installments=None, accords=it["accords"], notes_top=it["notes_top"], notes_heart=it["notes_heart"],
            notes_base=it["notes_base"], specs=None,
            image_path=f"/catalog/{it['id']}.webp" if it["has_image"] else None,
            status="ativo", featured=it["id"] == "yara", sort=0,
        ))
    products += build_25()
    # Preserve the curated studio source when regenerating the PDF catalog.
    curated_yara = ROOT / "site/public/brand/yara-studio.webp"
    if curated_yara.is_file():
        next(p for p in products if p["id"] == "yara")["image_path"] = "/brand/yara-studio.webp"
    curation_file = ROOT / "site/public/brand/catalog-curation.json"
    if curation_file.is_file():
        for product_id, image_path in json.loads(curation_file.read_text(encoding="utf-8")).items():
            product = next((p for p in products if p["id"] == product_id), None)
            # Null explicitly quarantines artwork with unconfirmed physical packaging.
            if image_path is None:
                if product:
                    product["image_path"] = None
                continue
            if (image_path.startswith("/brand/king-") or image_path.startswith("/brand/products/")) and image_path.endswith(".webp") and (ROOT / "site/public" / image_path.lstrip("/")).is_file():
                if product:
                    product["image_path"] = image_path
    for i, p in enumerate(products):
        p["sort"] = (i + 1) * 10
    seed = {
        "products": products,
        "settings": {
            "whatsapp": "5561991662978", "address": None, "hours": None, "hero_title": None,
            "hero_text": None, "notice": None, "faq": [],
            "installments_default": {"arabe_100": 5, "arabic_25": 2, "brand_25": 2, "scooter": 1, "kit": 1},
        },
    }
    OUT_SEED.parent.mkdir(parents=True, exist_ok=True)
    OUT_SEED.write_text(json.dumps(seed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(len(products), "produtos")


if __name__ == "__main__":
    main()
