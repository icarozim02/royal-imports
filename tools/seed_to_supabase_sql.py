"""Gera SQL de upsert do site/data/seed.json para o Supabase (produtos que mudaram desde um commit).
Uso: python tools/seed_to_supabase_sql.py <commit-base> <saida.sql>
Insere os novos e atualiza dados/foto dos que mudaram. Rodar o SQL como postgres (MCP execute_sql)."""
import json, subprocess, sys
base, out = sys.argv[1], sys.argv[2]
cols = ["id","line","name","code","family","brand","gender","size_ml","price_cents","old_price_cents","installments",
        "accords","notes_top","notes_heart","notes_base","specs","image_path","status","featured","sort"]
seed = json.load(open("site/data/seed.json", encoding="utf-8"))
old = json.loads(subprocess.run(["git", "show", f"{base}:site/data/seed.json"], capture_output=True, check=True).stdout.decode("utf-8"))
before = {p["id"]: {k: p[k] for k in cols} for p in old["products"]}
rows = [{k: p[k] for k in cols} for p in seed["products"] if before.get(p["id"]) != {k: p[k] for k in cols}]
j = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).replace("'", "''")
sets = ",".join(f"{c}=excluded.{c}" for c in cols[1:])
sql = (f"insert into public.products({','.join(cols)})\nselect {','.join(cols)} from json_populate_recordset(null::public.products, '{j}'::json)\n"
       f"on conflict (id) do update set {sets};\n")
open(out, "w", encoding="utf-8", newline="\n").write(f"-- Gerado por tools/seed_to_supabase_sql.py a partir de {base}: {len(rows)} produto(s).\n" + sql)
print(len(rows), "produtos", len(sql), "bytes")
