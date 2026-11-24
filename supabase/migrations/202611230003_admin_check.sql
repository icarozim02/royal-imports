-- O painel pergunta ao banco se a sessão atual pode editar (admin ativo + MFA).
-- security invoker: responde só sobre quem chama; anon não executa.
create function public.catalog_admin_status() returns boolean
language sql stable security invoker set search_path = '' as $$
  select private.is_admin();
$$;
revoke all on function public.catalog_admin_status() from public, anon;
grant execute on function public.catalog_admin_status() to authenticated;
