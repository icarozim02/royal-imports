-- Fotos enviadas pelo painel. Bucket público só para leitura pela URL pública;
-- listar, enviar, trocar e apagar exigem admin com MFA (private.is_admin()).
begin;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 5242880, array['image/webp'])
on conflict (id) do update set public = excluded.public,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy products_files_admin_select on storage.objects for select to authenticated
  using (bucket_id = 'products' and (select private.is_admin()));
create policy products_files_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'products' and (select private.is_admin()));
create policy products_files_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'products' and (select private.is_admin()))
  with check (bucket_id = 'products' and (select private.is_admin()));
create policy products_files_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'products' and (select private.is_admin()));
commit;
