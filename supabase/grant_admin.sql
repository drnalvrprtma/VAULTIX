-- Run in the Supabase SQL editor AFTER creating the user in Authentication > Users.
-- Replace the email below. Never commit real credentials.
insert into public.admin_users (user_id)
select id from auth.users where email = 'GANTI-DENGAN-EMAIL-ADMIN@example.com'
on conflict (user_id) do nothing;
