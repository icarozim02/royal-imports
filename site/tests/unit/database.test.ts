import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Real PostgreSQL engine; auth JWT helpers are stubs. This is not a Storage/Auth integration test.
const db = new PGlite();
const user = "00000000-0000-4000-8000-000000000001";
const admin = "00000000-0000-4000-8000-000000000002";
async function as(role: "anon" | "authenticated", id = "", aal = "aal1") {
  await db.exec("reset role");
  await db.query("select set_config('request.jwt.claim.sub',$1,false), set_config('request.jwt.claims',$2,false)", [id, JSON.stringify({ sub: id, aal, user_metadata: { role: "admin" } })]);
  await db.exec(`set role ${role}`);
}
beforeAll(async () => {
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth; create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
    create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb $$;
    grant usage on schema auth to anon, authenticated;
    grant execute on function auth.uid(), auth.jwt() to anon, authenticated;
    insert into auth.users values ('${user}'),('${admin}');
  `);
  await db.exec(readFileSync("../supabase/migrations/202611230001_catalog.sql", "utf8"));
  await db.exec(readFileSync("../supabase/migrations/202611230003_admin_check.sql", "utf8"));
  await db.exec(`insert into private.admins(user_id) values ('${admin}');
    insert into public.products(id,line,name,status,price_cents) values
    ('visible','arabe_100','Público','ativo',10000), ('draft','arabe_100','Rascunho','oculto',20000);
    insert into public.settings(whatsapp,installments_default) values
    ('5561991662978','{"arabe_100":5,"arabic_25":2,"brand_25":2,"scooter":1,"kit":1}');
    insert into private.product_internal(product_id,cost_cents,supplier) values ('visible',100,'privado');`);
}, 30000);
afterAll(async () => { await db.close(); });

describe("PostgreSQL grants + RLS", () => {
  it("anon cannot read drafts, private costs, audit or admin list, or mutate", async () => {
    await as("anon");
    expect((await db.query("select id from public.products")).rows).toEqual([{ id: "visible" }]);
    for (const table of ["product_internal", "audit_log", "admins", "asset_sources"]) await expect(db.query(`select * from private.${table}`)).rejects.toThrow(/permission denied/);
    await expect(db.query("update public.products set price_cents=1")).rejects.toThrow(/permission denied/);
  });
  it("signed-in non-admin with spoofed user_metadata still cannot mutate or see drafts", async () => {
    await as("authenticated", user, "aal2");
    expect((await db.query("select id from public.products")).rows).toEqual([{ id: "visible" }]);
    expect((await db.query("update public.products set price_cents=1 returning id")).rows).toEqual([]);
    await expect(db.query("insert into public.products(id,line,name) values ('attack','arabe_100','X')")).rejects.toThrow(/row-level security/);
    await expect(db.query(`insert into private.admins(user_id) values ('${user}')`)).rejects.toThrow(/permission denied/);
    expect((await db.query("update public.settings set whatsapp='5511999999999' returning whatsapp")).rows).toEqual([]);
    expect((await db.query("delete from public.products where id='visible'")).rowCount).toBe(0);
  });
  it("approved admin without MFA cannot mutate", async () => {
    await as("authenticated", admin);
    expect((await db.query("update public.products set price_cents=1 returning id")).rows).toEqual([]);
    expect((await db.query("update public.settings set whatsapp='5511999999999' returning whatsapp")).rows).toEqual([]);
  });
  it("approved MFA admin can update drafts; trigger records revision and author privately", async () => {
    await as("authenticated", admin, "aal2");
    expect((await db.query("update public.products set price_cents=21000 where id='draft' returning revision")).rows).toEqual([{ revision: 2 }]);
    await db.exec("reset role");
    expect((await db.query("select actor,action from private.audit_log where entity_id='draft' order by id desc limit 1")).rows).toEqual([{ actor: admin, action: "UPDATE" }]);
  });
  it("records a commercial contact change without exposing the audit log", async () => {
    await as("authenticated", admin, "aal2");
    expect((await db.query("update public.settings set whatsapp='5561991662979' returning revision")).rows).toEqual([{ revision: 2 }]);
    await expect(db.query("select * from private.audit_log")).rejects.toThrow(/permission denied/);
    await db.exec("reset role");
    expect((await db.query("select actor, before_data->>'whatsapp' as previous, after_data->>'whatsapp' as current from private.audit_log where entity='settings' order by id desc limit 1")).rows)
      .toEqual([{ actor: admin, previous: "5561991662978", current: "5561991662979" }]);
  });
  it("painel pergunta ao banco: só admin com MFA recebe true; anon nem executa", async () => {
    await as("anon");
    await expect(db.query("select public.catalog_admin_status()")).rejects.toThrow(/permission denied/);
    await as("authenticated", user, "aal2");
    expect((await db.query("select public.catalog_admin_status() as ok")).rows).toEqual([{ ok: false }]);
    await as("authenticated", admin, "aal1");
    expect((await db.query("select public.catalog_admin_status() as ok")).rows).toEqual([{ ok: false }]);
    await as("authenticated", admin, "aal2");
    expect((await db.query("select public.catalog_admin_status() as ok")).rows).toEqual([{ ok: true }]);
  });
  it("revocation takes effect even with an existing MFA JWT", async () => {
    await db.exec(`reset role; update private.admins set enabled=false where user_id='${admin}'`);
    await as("authenticated", admin, "aal2");
    expect((await db.query("update public.products set price_cents=1 returning id")).rows).toEqual([]);
  });
});
