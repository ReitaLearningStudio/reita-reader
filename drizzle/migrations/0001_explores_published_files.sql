create policy "Visitors can open files of published content" on storage.objects
  for select to anon using (
    bucket_id = 'explores'
    and (storage.foldername(name))[1] in (select c.id::text from public.explores_content c where c.published)
  );
drop policy "The owner can see explores files" on storage.objects;
create policy "Signed-in users open published files, the owner opens all" on storage.objects
  for select to authenticated using (
    bucket_id = 'explores'
    and (
      (select public.has_role((select auth.uid()), 'admin'))
      or (storage.foldername(name))[1] in (select c.id::text from public.explores_content c where c.published)
    )
  );