"""Read-only Storage inventory. Export current DB products and bucket object names first.

Usage: python tools/storage_inventory.py --catalog products.json --objects objects.json
This script never connects to Supabase and never deletes a file. Review candidates
against gallery usage, unpublished drafts and backup retention before any cleanup.
"""

import argparse
import json
from pathlib import Path
from urllib.parse import unquote, urlparse

PREFIX = "/storage/v1/object/public/products/"


def storage_path(value):
    if not isinstance(value, str) or not value:
        return None
    parsed = urlparse(value)
    if parsed.scheme != "https" or PREFIX not in parsed.path:
        return None
    path = unquote(parsed.path.split(PREFIX, 1)[1])
    if not path or path.startswith("/") or "\\" in path or ".." in path.split("/"):
        return None
    return path


def compare(catalog, objects):
    if isinstance(catalog, dict):
        catalog = catalog["products"]
    references = {path for row in catalog if (path := storage_path(row.get("image_path")))}
    names = {obj if isinstance(obj, str) else obj["name"] for obj in objects}
    return {
        "referenced": sorted(references),
        "orphan_candidates": sorted(names - references),
        "missing_references": sorted(references - names),
    }


def main():
    parser = argparse.ArgumentParser(description="Compare current product photos with Storage objects; dry-run only")
    parser.add_argument("--catalog", required=True, type=Path, help="Current products export as JSON, including hidden products")
    parser.add_argument("--objects", required=True, type=Path, help="Storage products bucket object names as JSON")
    args = parser.parse_args()
    catalog = json.loads(args.catalog.read_text(encoding="utf-8"))
    objects = json.loads(args.objects.read_text(encoding="utf-8"))
    print(json.dumps(compare(catalog, objects), ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
