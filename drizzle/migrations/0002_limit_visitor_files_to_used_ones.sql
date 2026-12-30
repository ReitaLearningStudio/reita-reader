alter policy "Visitors can open files of published content" on storage.objects
  using (
    bucket_id = 'explores'
    and exists (
      select 1 from public.explores_content c
      where c.published
        and c.id::text = (storage.foldername(objects.name))[1]
        and jsonb_path_exists(c.data, '$.** ? (@ == $file)', jsonb_build_object('file', 'storage:' || objects.name))
    )
  );