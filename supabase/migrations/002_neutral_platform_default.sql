alter table public.downloads alter column platform set default 'To be announced';
update public.downloads set platform = 'To be announced' where platform = 'Android' and download_url is null;
