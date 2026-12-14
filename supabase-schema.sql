-- ============================================================================
-- RUANG JALAN KITA — SUPABASE SCHEMA, RLS POLICIES & SEED DATA
-- Jalankan script ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Ekstensi UUID
create extension if not exists pgcrypto;

-- 2. Tabel Profil Pengguna (Terhubung dengan Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default 'Warga Pelapor',
  role text not null default 'pelapor'
    check (role in ('pelapor', 'admin_satpol_pp', 'admin_dishub')),
  agency_region text not null default '',
  created_at timestamptz not null default now()
);

-- Fungsi aman untuk membaca role user aktif tanpa memicu rekursi RLS
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- Otomatis buat profil 'pelapor' saat user baru mendaftar lewat Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(new.email, 'Warga'), '@', 1)),
    'pelapor'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Cegah user biasa mengubah kolom role miliknya sendiri via client API
create or replace function public.prevent_self_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and new.role is distinct from old.role then
    raise exception 'Perubahan role hanya dapat dilakukan melalui Supabase SQL Editor.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_change on public.profiles;
create trigger trg_prevent_role_change
  before update on public.profiles
  for each row execute procedure public.prevent_self_role_escalation();

-- 3. Tabel Direktori Kontak Satpol PP & Dishub Indonesia
create table if not exists public.agency_contacts (
  id uuid primary key default gen_random_uuid(),
  provinsi text not null,
  kabupaten_kota text not null,
  instansi text not null check (instansi in ('Satpol PP', 'Dinas Perhubungan')),
  nama_layanan text not null,
  nomor_kontak text not null,
  whatsapp_digits text not null default '',
  keterangan text not null default '',
  sumber_resmi text not null,
  sumber_url text not null default '',
  created_at timestamptz not null default now()
);

-- 4. Sequence & Tabel Laporan Pengaduan Trotoar
create sequence if not exists public.report_code_seq start 1;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  report_code text unique not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  pelapor_name text not null default 'Anonim',
  jenis_pelanggaran text not null,
  lokasi text not null,
  provinsi text not null default '',
  kabupaten_kota text not null default '',
  koordinat_maps text not null default '',
  waktu_kejadian timestamptz,
  instansi_tujuan text not null check (instansi_tujuan in ('Satpol PP', 'Dinas Perhubungan', 'Keduanya')),
  catatan_kronologi text not null default '',
  foto_url text not null default '',
  foto_name text not null default '',
  status text not null default 'Laporan diterima'
    check (status in (
      'Laporan diterima',
      'Laporan diperiksa',
      'Diteruskan ke instansi',
      'Menunggu tindak lanjut',
      'Selesai ditindaklanjuti'
    )),
  admin_note text not null default '',
  handled_by_role text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_report_defaults()
returns trigger
language plpgsql
as $$
begin
  if new.report_code is null or trim(new.report_code) = '' then
    new.report_code := 'RJK-' || lpad(nextval('public.report_code_seq')::text, 3, '0');
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_reports_defaults on public.reports;
create trigger trg_reports_defaults
  before insert on public.reports
  for each row execute procedure public.set_report_defaults();

create or replace function public.touch_report_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_reports_updated_at on public.reports;
create trigger trg_reports_updated_at
  before update on public.reports
  for each row execute procedure public.touch_report_updated_at();

-- 5. Tabel Riwayat Perubahan Status Pengaduan (Timeline 1-4+)
create table if not exists public.report_status_logs (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  status text not null,
  note text not null default '',
  updated_by uuid references public.profiles(id) on delete set null,
  updated_by_role text not null default '',
  created_at timestamptz not null default now()
);

-- 6. Hak Akses Schema, Tabel, Sequence, dan Fungsi untuk Supabase API
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.agency_contacts to anon, authenticated;
grant insert, update, delete on public.agency_contacts to authenticated;
grant select, insert, update on public.reports to authenticated;
grant select, insert on public.report_status_logs to authenticated;
grant usage, select on sequence public.report_code_seq to authenticated;
grant execute on function public.current_user_role() to authenticated;

-- 7. Aktifkan Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.agency_contacts enable row level security;
alter table public.reports enable row level security;
alter table public.report_status_logs enable row level security;

-- Kebijakan RLS: profiles
drop policy if exists "profiles_select_self_or_admin" on public.profiles;
create policy "profiles_select_self_or_admin"
  on public.profiles for select
  to authenticated
  using (
    id = auth.uid()
    or public.current_user_role() in ('admin_satpol_pp', 'admin_dishub')
  );

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- Kebijakan RLS: agency_contacts (dapat dilihat publik tanpa login; dikelola oleh admin)
drop policy if exists "contacts_select_authenticated" on public.agency_contacts;
drop policy if exists "contacts_select_public" on public.agency_contacts;
create policy "contacts_select_public"
  on public.agency_contacts for select
  to public
  using (true);

-- Fungsi aman pelacakan status pengaduan publik berdasarkan nomor tiket (tanpa data pribadi pelapor)
create or replace function public.track_report_by_code(p_code text)
returns table (
  report_code text,
  jenis_pelanggaran text,
  kabupaten_kota text,
  instansi_tujuan text,
  status text,
  admin_note text,
  created_at timestamptz,
  updated_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    r.report_code,
    r.jenis_pelanggaran,
    r.kabupaten_kota,
    r.instansi_tujuan,
    r.status,
    r.admin_note,
    r.created_at,
    r.updated_at
  from public.reports r
  where upper(trim(r.report_code)) = upper(trim(p_code))
  limit 1;
$$;

grant execute on function public.track_report_by_code(text) to anon, authenticated;

drop policy if exists "contacts_admin_manage" on public.agency_contacts;
create policy "contacts_admin_manage"
  on public.agency_contacts for all
  to authenticated
  using (public.current_user_role() in ('admin_satpol_pp', 'admin_dishub'))
  with check (public.current_user_role() in ('admin_satpol_pp', 'admin_dishub'));

-- Kebijakan RLS: reports
drop policy if exists "reports_select_by_role" on public.reports;
create policy "reports_select_by_role"
  on public.reports for select
  to authenticated
  using (
    user_id = auth.uid()
    or (public.current_user_role() = 'admin_satpol_pp' and instansi_tujuan in ('Satpol PP', 'Keduanya'))
    or (public.current_user_role() = 'admin_dishub' and instansi_tujuan in ('Dinas Perhubungan', 'Keduanya'))
  );

drop policy if exists "reports_insert_own" on public.reports;
create policy "reports_insert_own"
  on public.reports for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists "reports_update_by_admin" on public.reports;
create policy "reports_update_by_admin"
  on public.reports for update
  to authenticated
  using (
    (public.current_user_role() = 'admin_satpol_pp' and instansi_tujuan in ('Satpol PP', 'Keduanya'))
    or (public.current_user_role() = 'admin_dishub' and instansi_tujuan in ('Dinas Perhubungan', 'Keduanya'))
  )
  with check (
    (public.current_user_role() = 'admin_satpol_pp' and instansi_tujuan in ('Satpol PP', 'Keduanya'))
    or (public.current_user_role() = 'admin_dishub' and instansi_tujuan in ('Dinas Perhubungan', 'Keduanya'))
  );

-- Kebijakan RLS: report_status_logs
drop policy if exists "logs_select_by_role" on public.report_status_logs;
create policy "logs_select_by_role"
  on public.report_status_logs for select
  to authenticated
  using (
    exists (
      select 1 from public.reports r
      where r.id = report_id
        and (
          r.user_id = auth.uid()
          or (public.current_user_role() = 'admin_satpol_pp' and r.instansi_tujuan in ('Satpol PP', 'Keduanya'))
          or (public.current_user_role() = 'admin_dishub' and r.instansi_tujuan in ('Dinas Perhubungan', 'Keduanya'))
        )
    )
  );

drop policy if exists "logs_insert_by_owner_or_admin" on public.report_status_logs;
create policy "logs_insert_by_owner_or_admin"
  on public.report_status_logs for insert
  to authenticated
  with check (
    exists (
      select 1 from public.reports r
      where r.id = report_id
        and (
          (r.user_id = auth.uid() and status = 'Laporan diterima')
          or (public.current_user_role() = 'admin_satpol_pp' and r.instansi_tujuan in ('Satpol PP', 'Keduanya'))
          or (public.current_user_role() = 'admin_dishub' and r.instansi_tujuan in ('Dinas Perhubungan', 'Keduanya'))
        )
    )
  );

-- 7. Bucket Storage untuk Foto Bukti Pelanggaran
insert into storage.buckets (id, name, public)
values ('evidence-photos', 'evidence-photos', true)
on conflict (id) do nothing;

drop policy if exists "evidence_public_read" on storage.objects;
create policy "evidence_public_read"
  on storage.objects for select
  to public
  using (bucket_id = 'evidence-photos');

drop policy if exists "evidence_auth_upload" on storage.objects;
create policy "evidence_auth_upload"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'evidence-photos');

-- 8. Data Awal Direktori Kontak Satpol PP & Dishub (Sesuai Referensi Daerah)
insert into public.agency_contacts (provinsi, kabupaten_kota, instansi, nama_layanan, nomor_kontak, whatsapp_digits, keterangan, sumber_resmi)
values
  ('DI Yogyakarta', 'Kota Yogyakarta', 'Satpol PP', 'Satpol PP Kota Yogyakarta', '0823-2001-0203', '6282320010203', 'Kontak pengaduan ketertiban umum (tercantum pada kerja sama Satpol PP DIY & kabupaten/kota se-DIY).', 'Dokumen Kerja Sama Satpol PP DIY'),
  ('DI Yogyakarta', 'Kabupaten Bantul', 'Satpol PP', 'Satpol PP Kabupaten Bantul', '(0274) 367509', '', 'Layanan pengaduan ketertiban umum Kabupaten Bantul.', 'Standar Pelayanan Satpol PP Bantul'),
  ('Jawa Barat', 'Provinsi Jawa Barat', 'Satpol PP', 'Hotline Satpol PP Jawa Barat', '0812-2230-9591', '6281222309591', 'Hotline layanan pengaduan masyarakat tingkat Provinsi Jawa Barat.', 'Layanan Satpol PP Jawa Barat'),
  ('Jawa Barat', 'Kabupaten Ciamis', 'Satpol PP', 'Satpol PP Kabupaten Ciamis', '(0265) 7576546', '', 'Saluran telepon pengaduan Satpol PP Kabupaten Ciamis.', 'Pengaduan Satpol PP Ciamis'),
  ('Jawa Tengah', 'Kota Semarang', 'Satpol PP', 'Satpol PP Kota Semarang', '(024) 7604689', '', 'Telepon resmi layanan pengaduan Satpol PP Kota Semarang.', 'Direktori Satpol PP Jawa Tengah'),
  ('Jawa Tengah', 'Kabupaten Grobogan', 'Satpol PP', 'Satpol PP Kabupaten Grobogan', '(0292) 421040', '', 'Telepon resmi pengaduan Satpol PP Kabupaten Grobogan.', 'Direktori Satpol PP Jawa Tengah'),
  ('DI Yogyakarta', 'Kota Yogyakarta', 'Dinas Perhubungan', 'Dishub Kota Yogyakarta', '(0274) 515865', '', 'Layanan informasi dan pengaduan lalu lintas & parkir wilayah Kota Yogyakarta.', 'Portal Dishub Kota Yogyakarta'),
  ('Jawa Barat', 'Kota Bandung', 'Dinas Perhubungan', 'Dishub Kota Bandung', '(022) 7207257', '', 'Pengaduan rekayasa lalu lintas dan parkir liar wilayah Kota Bandung.', 'Portal Dishub Kota Bandung');

-- ============================================================================
-- 9. BUAT OTOMATIS AKUN ADMIN SATPOL PP & DINAS PERHUBUNGAN (LANGSUNG AKTIF)
--   1. Admin Satpol PP         : satpolpp@ruangjalankita.id  | Password: Satpolpp123!
--   2. Admin Dinas Perhubungan : dishub@ruangjalankita.id    | Password: Dishub123!
-- ============================================================================
do $$
declare
  v_satpol_id uuid;
  v_dishub_id uuid;
begin
  perform set_config('search_path', 'public, extensions', true);

  select id into v_satpol_id from auth.users where email = 'satpolpp@ruangjalankita.id' limit 1;
  if v_satpol_id is null then
    v_satpol_id := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token
    ) values (
      '00000000-0000-0000-0000-000000000000', v_satpol_id, 'authenticated', 'authenticated',
      'satpolpp@ruangjalankita.id', crypt('Satpolpp123!', gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}'::jsonb, '{"full_name":"Admin Satpol PP"}'::jsonb,
      now(), now(), '', '', '', ''
    );
    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_satpol_id,
      jsonb_build_object('sub', v_satpol_id::text, 'email', 'satpolpp@ruangjalankita.id'),
      'email', v_satpol_id::text, now(), now(), now()
    );
  end if;

  insert into public.profiles (id, email, full_name, role, agency_region)
  values (v_satpol_id, 'satpolpp@ruangjalankita.id', 'Admin Satpol PP', 'admin_satpol_pp', 'Nasional')
  on conflict (id) do update set role = 'admin_satpol_pp', full_name = 'Admin Satpol PP';

  select id into v_dishub_id from auth.users where email = 'dishub@ruangjalankita.id' limit 1;
  if v_dishub_id is null then
    v_dishub_id := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token
    ) values (
      '00000000-0000-0000-0000-000000000000', v_dishub_id, 'authenticated', 'authenticated',
      'dishub@ruangjalankita.id', crypt('Dishub123!', gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}'::jsonb, '{"full_name":"Admin Dinas Perhubungan"}'::jsonb,
      now(), now(), '', '', '', ''
    );
    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_dishub_id,
      jsonb_build_object('sub', v_dishub_id::text, 'email', 'dishub@ruangjalankita.id'),
      'email', v_dishub_id::text, now(), now(), now()
    );
  end if;

  insert into public.profiles (id, email, full_name, role, agency_region)
  values (v_dishub_id, 'dishub@ruangjalankita.id', 'Admin Dinas Perhubungan', 'admin_dishub', 'Nasional')
  on conflict (id) do update set role = 'admin_dishub', full_name = 'Admin Dinas Perhubungan';
end $$;