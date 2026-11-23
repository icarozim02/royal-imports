"""Read public product metadata for comparison. Does not alter the Royal seed."""
import concurrent.futures
import json
import re
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "para-o-gpt/retorno/king-of-parfums"
OUT.mkdir(parents=True, exist_ok=True)


def normalize(value):
    return re.sub(r"[^a-z0-9]+", " ", unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode().lower()).strip()


def compare(product):
    url = "https://www.thekingofparfums.com.br/search/?q=" + urllib.parse.quote(product["name"])
    cache = OUT / (product["id"] + "-search.html")
    try:
        if not cache.exists():
            request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(request, timeout=25) as response:
                cache.write_bytes(response.read())
        html = cache.read_text(encoding="utf-8")
        match = re.search(r"products:\s*\[", html)
        products = json.JSONDecoder().raw_decode(html[match.end()-1:])[0] if match else []
        target = normalize(product["name"])
        candidates = []
        for p in products:
            name = p.get("name", {}).get("pt", "")
            clean = normalize(name)
            brand = normalize(p.get("brand") or "")
            if brand and clean.startswith(brand + " "):
                clean = clean[len(brand)+1:]
            if target not in clean and clean not in target:
                continue
            volumes = [o.get("value") for v in p.get("variants", []) for o in v.get("options", []) if normalize(o.get("name", "")) in ("volume", "tamanho")]
            candidates.append({"name": name, "brand": p.get("brand"), "url": p["canonical_url"], "volumes": sorted(set(volumes)), "exact_name": target == clean, "images": p.get("images", [])})
        candidates.sort(key=lambda p: not p["exact_name"])
        return {"royal_id": product["id"], "royal_name": product["name"], "royal_brand": product["brand"], "royal_size_ml": product["size_ml"], "search_url": url, "candidates": candidates}
    except Exception as error:
        return {"royal_id": product["id"], "royal_name": product["name"], "error": str(error)}


if __name__ == "__main__":
    seed = json.loads((ROOT / "site/data/seed.json").read_text(encoding="utf-8"))
    products = [p for p in seed["products"] if p["line"] == "arabe_100"]
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        results = list(pool.map(compare, products))
    (OUT / "comparacao.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    for result in results:
        names = [f"{p['name']} [{', '.join(p['volumes'])}]" for p in result.get("candidates", [])[:3]]
        print(result["royal_id"], " | ".join(names) or result.get("error", "SEM CORRESPONDENCIA"), flush=True)
