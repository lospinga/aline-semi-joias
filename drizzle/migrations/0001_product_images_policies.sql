create policy "Anyone reads product images" on storage.objects for select to anon, authenticated using (bucket_id = 'product-images');
create policy "Admins upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.has_role(auth.uid(), 'admin'));
update public.products set image = '/__l5e/assets-v1/d3d4fccd-39bf-4244-bf4f-1828331f1288/aline-colar.jpg' where id = 'previa-colar';
update public.products set image = '/__l5e/assets-v1/1f1e7bad-d506-4d44-b104-c125430caf68/aline-conjunto.jpg' where id = 'previa-conjunto';
update public.products set image = '/__l5e/assets-v1/42c1497f-2c08-4129-b6ef-6e819d860871/aline-brincos.jpg' where id = 'previa-brincos';
update public.products set image = '/__l5e/assets-v1/8fa5fed2-397f-4a38-8dec-a71f67319d2d/aline-carteiras.jpg' where id = 'previa-carteira';