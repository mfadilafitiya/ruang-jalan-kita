-- ============================================================================
-- RUANG JALAN KITA — BUAT OTOMATIS AKUN ADMIN SATPOL PP & DINAS PERHUBUNGAN
-- Jalankan 1x di Supabase Dashboard -> SQL Editor -> New Query -> Run
--
-- Kredensial login yang langsung aktif setelah dijalankan:
--   1. Admin Satpol PP         : satpolpp@ruangjalankita.id  | Password: Satpolpp123!
--   2. Admin Dinas Perhubungan : dishub@ruangjalankita.id    | Password: Dishub123!
-- ============================================================================

do $$
declare
  v_satpol_id uuid;
  v_dishub_id uuid;
begin
  -- Pastikan ekstensi pgcrypto (di schema public atau extensions) terbaca
  perform set_config('search_path', 'public, extensions', true);

  -- 1. Akun Admin Satpol PP
  select id into v_satpol_id
  from auth.users
  where email = 'satpolpp@ruangjalankita.id'
  limit 1;

  if v_satpol_id is null then
    v_satpol_id := gen_random_uuid();

    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token
    ) values (
      '00000000-0000-0000-0000-000000000000',
      v_satpol_id,
      'authenticated',
      'authenticated',
      'satpolpp@ruangjalankita.id',
      crypt('Satpolpp123!', gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Admin Satpol PP"}'::jsonb,
      now(),
      now(),
      '', '', '', ''
    );

    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(),
      v_satpol_id,
      jsonb_build_object('sub', v_satpol_id::text, 'email', 'satpolpp@ruangjalankita.id'),
      'email',
      v_satpol_id::text,
      now(),
      now(),
      now()
    );
  end if;

  insert into public.profiles (id, email, full_name, role, agency_region)
  values (v_satpol_id, 'satpolpp@ruangjalankita.id', 'Admin Satpol PP', 'admin_satpol_pp', 'Nasional')
  on conflict (id) do update
    set role = 'admin_satpol_pp',
        full_name = 'Admin Satpol PP';

  -- 2. Akun Admin Dinas Perhubungan
  select id into v_dishub_id
  from auth.users
  where email = 'dishub@ruangjalankita.id'
  limit 1;

  if v_dishub_id is null then
    v_dishub_id := gen_random_uuid();

    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at,
      confirmation_token, email_change, email_change_token_new, recovery_token
    ) values (
      '00000000-0000-0000-0000-000000000000',
      v_dishub_id,
      'authenticated',
      'authenticated',
      'dishub@ruangjalankita.id',
      crypt('Dishub123!', gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Admin Dinas Perhubungan"}'::jsonb,
      now(),
      now(),
      '', '', '', ''
    );

    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(),
      v_dishub_id,
      jsonb_build_object('sub', v_dishub_id::text, 'email', 'dishub@ruangjalankita.id'),
      'email',
      v_dishub_id::text,
      now(),
      now(),
      now()
    );
  end if;

  insert into public.profiles (id, email, full_name, role, agency_region)
  values (v_dishub_id, 'dishub@ruangjalankita.id', 'Admin Dinas Perhubungan', 'admin_dishub', 'Nasional')
  on conflict (id) do update
    set role = 'admin_dishub',
        full_name = 'Admin Dinas Perhubungan';
end $$;
