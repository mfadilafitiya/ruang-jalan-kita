-- Jalankan script ini SEKALI saja di Supabase SQL Editor
-- untuk memperbaiki error "permission denied for table profiles" (dan tabel/sequence lainnya)
-- tanpa mengulang INSERT data awal.

grant usage on schema public to anon, authenticated;

grant select, update on public.profiles to authenticated;
grant select on public.agency_contacts to anon, authenticated;
grant insert, update, delete on public.agency_contacts to authenticated;
grant select, insert, update on public.reports to authenticated;
grant select, insert on public.report_status_logs to authenticated;

grant usage, select on sequence public.report_code_seq to authenticated;

grant execute on function public.current_user_role() to authenticated;
grant execute on function public.track_report_by_code(text) to anon, authenticated;

-- Pastikan akun admin Satpol PP & Dishub sudah memiliki profil role yang benar
insert into public.profiles (id, full_name, email, role)
select
  u.id,
  coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), split_part(u.email, '@', 1)),
  u.email,
  case lower(u.email)
    when 'satpolpp@ruangjalankita.id' then 'admin_satpol_pp'
    when 'dishub@ruangjalankita.id' then 'admin_dishub'
    else coalesce(u.raw_user_meta_data ->> 'role', 'pelapor')
  end
from auth.users u
where lower(u.email) in ('satpolpp@ruangjalankita.id', 'dishub@ruangjalankita.id')
on conflict (id) do update
set role = excluded.role,
    full_name = excluded.full_name,
    email = excluded.email;
