"""Completa o catálogo com as grades Brand/Arabic do PDF (pp. 10-15 e 23-26) e dá foto
aos itens de 25 ml que estavam sem imagem.

Entrada (fora do git): para-o-gpt/retorno/catalogo-completo/
  mapa-pdf.py   item do PDF -> código, linha, gênero, preço, estoque, prova da identificação
  fontes.json   notas/família e URLs de foto (fabricante Brand Collection ou revenda Brand Collection SP)
  fontes/<código>/<n>.<ext>   fotos baixadas
Saída: site/public/brand/products/*.webp, site/data/seed.json, photo-presentation.json,
product-galleries.json, public/brand/manifest.json e catalog-curation.json.

Imagens: só redimensionadas (lado maior <= 1600 px) e convertidas para WebP q90. Sem recorte,
retoque, texto ou IA. Itens sem foto em loja usam a foto do próprio catálogo Royal (PDF).
Idempotente: rodar de novo não duplica produtos nem fotos. Rodar DEPOIS de extract_catalog.py.

    para-o-gpt/retorno/revisao-imagens/python-env/Scripts/python.exe -I tools/integrate_brand_catalog.py
"""
import hashlib, importlib.util, io, json, re, sys
from pathlib import Path
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "para-o-gpt/retorno/catalogo-completo"
SITE = ROOT / "site"
OUT = SITE / "public/brand/products"

spec = importlib.util.spec_from_file_location("mapa", SRC / "mapa-pdf.py")
mapa = importlib.util.module_from_spec(spec); spec.loader.exec_module(mapa)
fontes = json.loads((SRC / "fontes.json").read_text(encoding="utf-8"))

# Foto principal (frasco + caixa, fundo claro) e, quando há, o frasco sozinho para a galeria.
# Índices = arquivos em fontes/<código>/, escolhidos nas pranchas de contato.
ESCOLHA = {
    "194": (2, None), "424": (0, 3), "087": (0, 3), "012": (0, 4), "034": (0, 2), "069": (0, 2),
    "027": (0, 4), "336": (0, 4), "173": (0, 1), "126": (0, None), "297": (0, None), "193": (0, None),
    "357": (0, None), "105": (0, 2), "097": (0, None), "136": (0, 2), "374": (0, None), "303": (0, 3),
    "021": (0, 3), "043": (0, None), "138": (0, 2), "007": (0, 2), "356": (0, 1), "039": (0, 2),
    "019": (0, 4), "324": (0, 4), "373": (0, 3), "435": (0, 3), "382": (0, 2), "177": (0, 4),
    "159": (0, 2), "057": (0, 2), "109": (0, None), "133": (0, 2), "246": (0, None), "283": (0, None),
    "132": (0, 2), "008": (0, 3), "070": (0, 4), "100": (0, 4), "350": (0, 4), "116": (0, 3),
    "296": (0, 4), "242": (0, None), "084": (0, None), "054": (0, None), "387": (0, None),
    "386": (0, None), "433": (0, None), "323": (0, 3), "325": (0, 3), "181": (0, None), "190": (0, 1),
    "285": (0, 2), "178": (0, 3), "087-100": (0, 2), "070-100": (1, None),
    "A004": (0, 2), "A017": (0, 2), "A022": (0, 2), "A006": (0, 2), "A027": (0, 2), "A008": (0, 2), "A021": (0, 2),
    # já no site
    "005": (0, 2), "340": (0, None), "267": (2, 1), "216": (0, 2), "427": (0, 3), "329": (0, 3),
    "214": (0, None), "423": (0, 3), "321": (0, 4), "A020": (0, 2), "A019": (0, 2), "A031": (0, 2),
}
# Sem foto em nenhuma loja: foto embutida no catálogo Royal (xref do PDF).
PDF_XREF = {"014": 319, "440": 1020, "A038": 1177}
ARABIC_NOME = {"A004": "Minha Essência", "A017": "Ouro Cósmico", "A022": "Lembrança", "A006": "Fakh Rosa",
               "A038": "Ameer", "A027": "Icônico", "A008": "Fakh Ouro", "A021": "Nuit Précieux"}
# Notas do fabricante que contradizem a ficha do próprio produto: ficam vazias.
SEM_NOTAS = {"178"}
EXISTENTE_ID = {"005": "brand-005", "340": "brand-340", "267": "brand-267", "216": "brand-216", "427": "brand-427",
                "329": "brand-329", "214": "brand-214", "423": "brand-423", "321": "brand-321",
                "A020": "arabic-a020", "A019": "arabic-a019", "A031": "arabic-a031"}


def product_id(code, line):
    if code in EXISTENTE_ID: return EXISTENTE_ID[code]
    if line == "arabic_25": return f"arabic-{code.lower()}"
    if code.endswith("-100"): return f"brand-{code.split('-')[0]}-{'80' if code.startswith('087') else '100'}ml"
    return f"brand-{code}"


def clean(xs):
    """Lista de notas da loja -> lista limpa. Se vier frase de texto de venda no lugar de nota,
    a camada inteira fica vazia: melhor sem nota do que nota inventada pela extração."""
    out = []
    for raw in xs:
        for x in re.split(r"\s+e\s+", raw.replace("™", "").replace("®", "")):
            x = x.strip(" ;.")
            if not x: continue
            if len(x) > 30 or len(x.split()) > 4 or x[:1].islower() and " " in x: return []
            if x.lower() not in {o.lower() for o in out}: out.append(x[:1].upper() + x[1:])
    return out[:8]


def family(v):
    v = (v or "").strip(" .,").replace(" , ", " ").replace(",", "")
    return (v[:1].upper() + v[1:].lower()) if v and len(v) < 40 and not v.startswith("Um ") else None


def to_webp(img, dest):
    img = img.convert("RGBA") if img.mode in ("RGBA", "LA", "P") else img.convert("RGB")
    img.thumbnail((1600, 1600), Image.LANCZOS)
    buf = io.BytesIO(); img.save(buf, "WEBP", quality=90, method=6)
    data = buf.getvalue(); dest.write_bytes(data)
    rgb = img.convert("RGB"); px = rgb.getpixel((2, 2))
    return img.width, img.height, "#%02x%02x%02x" % px, hashlib.sha256(data).hexdigest()


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def dump(path, data, indent=2):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=indent) + "\n", encoding="utf-8", newline="\n")


seed = load(SITE / "data/seed.json")
pres = load(SITE / "data/photo-presentation.json")
gal = load(SITE / "data/product-galleries.json")
manifest = load(SITE / "public/brand/manifest.json")
curation = load(SITE / "public/brand/catalog-curation.json")
by_id = {p["id"]: p for p in seed["products"]}
manifest = [m for m in manifest if not str(m.get("id", "")).startswith("bc-v1-")]
sort = max(p["sort"] for p in seed["products"])

pdf = None
itens = [(c, l, g, pr, st, ml, prova) for c, l, g, pr, st, ml, prova in mapa.ITENS] + [(c, None, None, None, None, None, "já no site") for c in mapa.EXISTENTES]
novos = fotos = 0
for code, line, gender, price, status, ml, prova in itens:
    f = fontes.get(code, {})
    line = line or ("arabic_25" if code.startswith("A") else "brand_25")
    pid = product_id(code, line)
    stem = f"{'arabic' if line == 'arabic_25' else 'brand'}-{pid.split('-', 1)[1]}-v1"

    shots = []  # (PIL.Image, rótulo, url de origem, arquivo local)
    if code in PDF_XREF:
        if pdf is None:
            import pymupdf
            pdf = pymupdf.open(ROOT / "CATALOGO ROYAL (2).pdf")
        pix = pdf.extract_image(PDF_XREF[code])
        shots.append((Image.open(io.BytesIO(pix["image"])), None, "CATALOGO ROYAL (2).pdf", f"xref {PDF_XREF[code]}"))
    else:
        files = sorted((SRC / "fontes" / code).iterdir())
        main, extra = ESCOLHA[code]
        shots.append((Image.open(files[main]), None, f["imgs"][main], files[main].name))
        if extra is not None:
            shots.append((Image.open(files[extra]), "Frasco", f["imgs"][extra], files[extra].name))

    paths = []
    for i, (img, label, origin, local) in enumerate(shots):
        name = f"{stem}.webp" if i == 0 else f"{stem}-frasco.webp"
        w, h, surface, sha = to_webp(img, OUT / name)
        web = f"/brand/products/{name}"
        pres[web] = {"width": w, "height": h, "framing": "package" if i == 0 else "bottle", "surface": surface}
        manifest.append({
            "id": f"bc-v1-{pid}{'-frasco' if i else ''}", "file": f"products/{name}", "width": w, "height": h,
            "product_reference": pid, "component": "ProductPhoto" if i == 0 else "ProductGallery",
            "source": f.get("url") or "CATALOGO ROYAL (2).pdf", "source_image": origin, "source_vendor": f.get("src") or "Catálogo Royal (PDF)",
            "origin": "Foto de loja; só redimensionada (<=1600 px) e convertida para WebP q90, sem recorte, retoque ou IA",
            "identification": prova, "status": "preview; autorização comercial pendente", "sha256": sha,
        })
        paths.append((web, label))
        fotos += 1
    # Vitrine premium (24/11): com foto do frasco sozinho, ele vira a foto principal (frasco
    # maior e legível no cartão); frasco + caixa passa para a galeria.
    if len(paths) == 2:
        paths = [(paths[1][0], None), (paths[0][0], "Frasco e caixa")]
        for m in manifest[-2:]: m["component"] = "ProductPhoto" if m["file"] == paths[0][0][7:] else "ProductGallery"
    if len(paths) > 1: gal[pid] = [{"src": src, "label": label} for src, label in paths[1:]]
    else: gal.pop(pid, None)
    curation[pid] = paths[0][0]

    if code in EXISTENTE_ID:
        by_id[pid]["image_path"] = paths[0][0]  # já estava no site: só a foto muda
        continue
    is_big = code.endswith("-100")
    base_code = code.split("-")[0]
    notas_de = fontes.get(base_code, f) if is_big else f  # frasco grande = mesma fórmula do 25 ml
    notes = ([], [], []) if code in SEM_NOTAS else tuple(clean(notas_de.get(k, [])) for k in ("top", "heart", "base"))
    if pid in by_id:
        record_sort = by_id[pid]["sort"]
        seed["products"].remove(by_id[pid])
    else:
        sort += 10; record_sort = sort; novos += 1
    seed["products"].append({
        "id": pid, "line": line,
        "name": ARABIC_NOME[code] if line == "arabic_25" else f"Brand Collection Nº {base_code}",
        "code": base_code, "family": family(notas_de.get("fam") or f.get("fam")), "brand": None, "gender": gender, "size_ml": ml,
        "price_cents": price, "old_price_cents": None, "installments": 3 if is_big else None,
        "accords": [], "notes_top": notes[0], "notes_heart": notes[1], "notes_base": notes[2],
        "specs": None, "image_path": paths[0][0], "status": status, "featured": False, "sort": record_sort,
    })

dump(SITE / "data/seed.json", seed)
dump(SITE / "data/photo-presentation.json", pres)
dump(SITE / "data/product-galleries.json", gal)
dump(SITE / "public/brand/manifest.json", manifest)
dump(SITE / "public/brand/catalog-curation.json", curation)
print(f"{novos} produtos novos, {fotos} fotos; catálogo com {len(seed['products'])} produtos")
