/* ==========================================================================
   RUANG JALAN KITA — Shared Supabase Client, Auth Helpers & Seed Data
   ========================================================================== */
(function (global) {
  'use strict';

  const SUPABASE_CONFIG = {
    url: 'https://eanyryymwafgfcuytvti.supabase.co',
    anonKey: 'sb_publishable_JoIwNCB-YkF_aQljJLaD_g_sZ8kREPk',
  };

  const NOMOR_WA_DEFAULT = {
    satpolPP: '6282320010203',
    dishub: '6281234567891',
  };

  const STORAGE_CFG_KEY = 'rjk_supabase_cfg_v1';
  const DEMO_DB_KEY = 'rjk_demo_db_v2';
  const DEMO_SESSION_KEY = 'rjk_demo_session_v2';
  const REMEMBER_FLAG_KEY = 'rjk_remember_me_v1';
  const REMEMBER_EMAIL_KEY = 'rjk_remembered_email_v1';

  const SEED_CONTACTS = [
    {
      id: 'c1',
      provinsi: 'DI Yogyakarta',
      kabupaten_kota: 'Kota Yogyakarta',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Kota Yogyakarta',
      nomor_kontak: '0823-2001-0203',
      whatsapp_digits: '6282320010203',
      keterangan: 'Kontak yang tercantum dalam dokumen kerja sama Satpol PP DIY dan pemerintah kabupaten/kota se-DIY.',
      sumber_resmi: 'Dokumen Kerja Sama Satpol PP DIY',
    },
    {
      id: 'c2',
      provinsi: 'Jawa Barat',
      kabupaten_kota: 'Provinsi Jawa Barat',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Jawa Barat (Provinsi)',
      nomor_kontak: 'Hotline 0812-2230-9591',
      whatsapp_digits: '6281222309591',
      keterangan: 'Hotline pengaduan layanan masyarakat tingkat Provinsi Jawa Barat.',
      sumber_resmi: 'Layanan Satpol PP Jawa Barat',
    },
    {
      id: 'c3',
      provinsi: 'Jawa Tengah',
      kabupaten_kota: 'Kota Semarang',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Kota Semarang',
      nomor_kontak: 'Telepon (024) 7604689',
      whatsapp_digits: '',
      keterangan: 'Saluran telepon resmi layanan pengaduan Kota Semarang.',
      sumber_resmi: 'Direktori Satpol PP Jawa Tengah',
    },
    {
      id: 'c4',
      provinsi: 'Jawa Tengah',
      kabupaten_kota: 'Kabupaten Grobogan',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Kabupaten Grobogan',
      nomor_kontak: 'Telepon (0292) 421040',
      whatsapp_digits: '',
      keterangan: 'Saluran telepon resmi layanan pengaduan Kabupaten Grobogan.',
      sumber_resmi: 'Direktori Satpol PP Jawa Tengah',
    },
    {
      id: 'c5',
      provinsi: 'Jawa Barat',
      kabupaten_kota: 'Kabupaten Ciamis',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Kabupaten Ciamis',
      nomor_kontak: 'Telepon (0265) 7576546',
      whatsapp_digits: '',
      keterangan: 'Saluran telepon resmi pengaduan ketertiban umum Kabupaten Ciamis.',
      sumber_resmi: 'Pengaduan Satpol PP Ciamis',
    },
    {
      id: 'c6',
      provinsi: 'DI Yogyakarta',
      kabupaten_kota: 'Kabupaten Bantul',
      instansi: 'Satpol PP',
      nama_layanan: 'Satpol PP Kabupaten Bantul',
      nomor_kontak: 'Telepon (0274) 367509',
      whatsapp_digits: '',
      keterangan: 'Layanan standar pengaduan masyarakat Kabupaten Bantul.',
      sumber_resmi: 'Standar Pelayanan Satpol PP Bantul',
    },
    {
      id: 'c7',
      provinsi: 'DI Yogyakarta',
      kabupaten_kota: 'Kota Yogyakarta',
      instansi: 'Dinas Perhubungan',
      nama_layanan: 'Dishub Kota Yogyakarta',
      nomor_kontak: 'Telepon (0274) 515865',
      whatsapp_digits: '',
      keterangan: 'Pengaduan lalu lintas, rambu, dan parkir liar wilayah Kota Yogyakarta.',
      sumber_resmi: 'Portal Dishub Kota Yogyakarta',
    },
    {
      id: 'c8',
      provinsi: 'Jawa Barat',
      kabupaten_kota: 'Kota Bandung',
      instansi: 'Dinas Perhubungan',
      nama_layanan: 'Dishub Kota Bandung',
      nomor_kontak: 'Telepon (022) 7207257',
      whatsapp_digits: '',
      keterangan: 'Layanan pengaduan parkir liar dan fasilitas lalu lintas Kota Bandung.',
      sumber_resmi: 'Portal Dishub Kota Bandung',
    },
  ];

  const SEED_DEMO_REPORTS = [
    {
      id: 'rep-demo-1',
      report_code: 'RJK-001',
      user_id: 'demo-pelapor',
      pelapor_name: 'Warga Pelapor (Contoh)',
      jenis_pelanggaran: 'Parkir liar di trotoar',
      lokasi: 'Trotoar Jl. Malioboro dekat halte',
      provinsi: 'DI Yogyakarta',
      kabupaten_kota: 'Kota Yogyakarta',
      koordinat_maps: '-7.792560, 110.365840',
      waktu_kejadian: new Date().toISOString(),
      instansi_tujuan: 'Keduanya',
      catatan_kronologi: 'Beberapa motor dan gerobak menutup jalur pejalan kaki dan guiding block.',
      foto_url: '',
      foto_name: '',
      status: 'Menunggu tindak lanjut',
      admin_note: 'Laporan telah diverifikasi kelengkapan lokasinya dan diteruskan untuk pengecekan petugas.',
      handled_by_role: 'admin_satpol_pp',
      created_at: new Date().toISOString(),
    },
  ];

  const STATUS_STEPS = [
    { key: 'Laporan diterima', desc: 'Laporan berhasil masuk ke website.' },
    { key: 'Laporan diperiksa', desc: 'Admin memeriksa kelengkapan informasi.' },
    { key: 'Diteruskan ke instansi', desc: 'Laporan disampaikan kepada pihak terkait.' },
    { key: 'Menunggu tindak lanjut', desc: 'Menunggu informasi dari instansi penerima.' },
  ];

  const ALL_STATUS_OPTIONS = [
    'Laporan diterima',
    'Laporan diperiksa',
    'Diteruskan ke instansi',
    'Menunggu tindak lanjut',
    'Selesai ditindaklanjuti',
  ];

  function readConfig() {
    let cfg = { url: SUPABASE_CONFIG.url, anonKey: SUPABASE_CONFIG.anonKey };
    try {
      const saved = global.localStorage.getItem(STORAGE_CFG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.url && parsed.anonKey) cfg = parsed;
      }
    } catch (err) {}
    return cfg;
  }

  function isValidConfig(cfg) {
    return (
      cfg &&
      cfg.url &&
      cfg.anonKey &&
      cfg.url.startsWith('https://') &&
      !cfg.url.includes('ISI_SUPABASE_URL') &&
      !cfg.anonKey.includes('ISI_SUPABASE_ANON_KEY')
    );
  }

  function getRememberMe() {
    try {
      return global.localStorage.getItem(REMEMBER_FLAG_KEY) !== 'false';
    } catch (err) {
      return true;
    }
  }

  function setRememberMe(remember, email) {
    try {
      global.localStorage.setItem(REMEMBER_FLAG_KEY, remember ? 'true' : 'false');
      if (remember && email) {
        global.localStorage.setItem(REMEMBER_EMAIL_KEY, String(email).trim());
      } else if (!remember) {
        global.localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
    } catch (err) {}
  }

  function getRememberedEmail() {
    try {
      return getRememberMe() ? (global.localStorage.getItem(REMEMBER_EMAIL_KEY) || '') : '';
    } catch (err) {
      return '';
    }
  }

  const authStorageAdapter = {
    getItem: function (key) {
      try {
        if (getRememberMe()) {
          return global.localStorage.getItem(key) || global.sessionStorage.getItem(key);
        }
        return global.sessionStorage.getItem(key) || global.localStorage.getItem(key);
      } catch (err) {
        return null;
      }
    },
    setItem: function (key, value) {
      try {
        if (getRememberMe()) {
          global.localStorage.setItem(key, value);
          global.sessionStorage.removeItem(key);
        } else {
          global.sessionStorage.setItem(key, value);
          global.localStorage.removeItem(key);
        }
      } catch (err) {}
    },
    removeItem: function (key) {
      try {
        global.localStorage.removeItem(key);
        global.sessionStorage.removeItem(key);
      } catch (err) {}
    },
  };

  function initSupabase() {
    const cfg = readConfig();
    if (isValidConfig(cfg) && global.supabase && typeof global.supabase.createClient === 'function') {
      try {
        const client = global.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim(), {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            storage: authStorageAdapter,
          },
        });
        return { client: client, isLive: true, config: cfg };
      } catch (err) {}
    }
    return { client: null, isLive: false, config: cfg };
  }

  function muatDemoDb() {
    try {
      const raw = global.localStorage.getItem(DEMO_DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.contacts) && Array.isArray(parsed.reports)) return parsed;
      }
    } catch (err) {}
    return {
      contacts: SEED_CONTACTS.slice(),
      reports: SEED_DEMO_REPORTS.slice(),
      users: [
        { id: 'demo-pelapor', email: 'pelapor@demo.id', full_name: 'Budi Santoso (Pelapor)', role: 'pelapor' },
        { id: 'demo-satpol', email: 'satpolpp@demo.id', full_name: 'Admin Satpol PP', role: 'admin_satpol_pp' },
        { id: 'demo-dishub', email: 'dishub@demo.id', full_name: 'Admin Dinas Perhubungan', role: 'admin_dishub' },
      ],
    };
  }

  function simpanDemoDb(db) {
    try {
      global.localStorage.setItem(DEMO_DB_KEY, JSON.stringify(db));
    } catch (err) {}
  }

  async function getActiveUser(client, isLive) {
    if (isLive && client) {
      const sess = await client.auth.getSession();
      maskAddressBarToRoot();
      const authUser = sess && sess.data && sess.data.session ? sess.data.session.user : null;
      if (!authUser) return null;

      const profRes = await client
        .from('profiles')
        .select('id, email, full_name, role, agency_region, created_at')
        .eq('id', authUser.id)
        .maybeSingle();

      const meta = authUser.user_metadata || {};

      if (profRes && profRes.data) {
        const merged = Object.assign({}, profRes.data, {
          email: authUser.email || profRes.data.email || '',
          phone: meta.phone || '',
          address: meta.address || '',
          unit_kerja: meta.unit_kerja || '',
          bio: meta.bio || '',
        });
        if (authUser.email && profRes.data.email !== authUser.email) {
          client.from('profiles').update({ email: authUser.email }).eq('id', authUser.id).then(function () {});
        }
        return merged;
      }
      if (profRes && profRes.error) {
        console.warn('Supabase profiles error:', profRes.error.message);
      }
      return {
        id: authUser.id,
        email: authUser.email,
        full_name: meta.full_name || (authUser.email ? authUser.email.split('@')[0] : 'Pelapor'),
        role: 'pelapor',
        agency_region: meta.agency_region || '',
        phone: meta.phone || '',
        address: meta.address || '',
        unit_kerja: meta.unit_kerja || '',
        bio: meta.bio || '',
        _profileError: profRes && profRes.error ? profRes.error.message : 'Profil tidak ditemukan di tabel public.profiles.',
      };
    }

    try {
      const raw = global.sessionStorage.getItem(DEMO_SESSION_KEY) || global.localStorage.getItem(DEMO_SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.id) return parsed;
      }
    } catch (err) {}
    return null;
  }

  async function logoutUser(client, isLive) {
    if (isLive && client) {
      await client.auth.signOut();
    } else {
      try {
        global.localStorage.removeItem(DEMO_SESSION_KEY);
        global.sessionStorage.removeItem(DEMO_SESSION_KEY);
      } catch (err) {}
    }
  }

  function isAdminRole(role) {
    return role === 'admin_satpol_pp' || role === 'admin_dishub';
  }

  function formatRoleLabel(role) {
    if (role === 'admin_satpol_pp') return 'Admin Satpol PP';
    if (role === 'admin_dishub') return 'Admin Dishub';
    return 'Pelapor';
  }

  function getInitSearch() {
    if (global.__RJK_INIT_LOC && typeof global.__RJK_INIT_LOC.search === 'string') {
      return global.__RJK_INIT_LOC.search;
    }
    return global.location ? (global.location.search || '') : '';
  }

  function getInitHash() {
    if (global.__RJK_INIT_LOC && typeof global.__RJK_INIT_LOC.hash === 'string') {
      return global.__RJK_INIT_LOC.hash;
    }
    return global.location ? (global.location.hash || '') : '';
  }

  function maskAddressBarToRoot() {
    if (!global.location || !global.location.protocol || !global.location.protocol.startsWith('http')) return;
    if (global.location.pathname !== '/' || global.location.search || global.location.hash) {
      try {
        global.history.replaceState(null, '', '/');
      } catch (e) {}
    }
  }

  function isCleanUrlHost() {
    const proto = global.location && global.location.protocol;
    const host = global.location && global.location.hostname;
    if (proto === 'file:') return false;
    if (host === 'localhost' || host === '127.0.0.1') return false;
    return true;
  }

  function pageUrl(cleanPath) {
    const raw = String(cleanPath || '/');
    if (isCleanUrlHost()) return raw;
    if (raw === '/' || raw.startsWith('/#') || raw.startsWith('/?')) {
      return 'index.html' + raw.slice(1);
    }
    const m = raw.match(/^\/([a-z0-9-]+)([?#].*)?$/i);
    if (m) {
      let rest = m[2] || '';
      if (rest.includes('next=')) {
        rest = rest.replace(/next=([^&]+)/g, function (_, encVal) {
          try {
            const decoded = decodeURIComponent(encVal);
            if (decoded.startsWith('/')) {
              return 'next=' + encodeURIComponent(pageUrl(decoded));
            }
          } catch (e) {}
          return 'next=' + encVal;
        });
      }
      return m[1] + '.html' + rest;
    }
    return raw;
  }

  function getDashboardUrl(role) {
    if (role === 'admin_satpol_pp') return pageUrl('/dashboard-satpolpp');
    if (role === 'admin_dishub') return pageUrl('/dashboard-dishub');
    return pageUrl('/dashboard');
  }

  function navigateTo(targetUrl) {
    const raw = String(targetUrl || '/');
    const homeMatch = raw.match(/^(?:\/|index\.html)(?:#([A-Za-z0-9_-]+))?$/i);
    if (homeMatch) {
      try {
        if (homeMatch[1]) global.sessionStorage.setItem('rjk_scroll_to', homeMatch[1]);
        else global.sessionStorage.removeItem('rjk_scroll_to');
      } catch (err) {}
      global.location.assign(pageUrl('/'));
      return;
    }
    global.location.assign(raw);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function normalizeIndoPhone(raw) {
    const cleaned = String(raw || '').replace(/[^\d+]/g, '');
    if (!cleaned) return '';
    if (cleaned.startsWith('+62')) return '0' + cleaned.slice(3);
    if (cleaned.startsWith('62') && cleaned.length >= 10) return '0' + cleaned.slice(2);
    return cleaned;
  }

  function extractMapsCoords(raw) {
    const val = String(raw || '').trim();
    if (!val) return null;
    const direct = val.match(/(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/);
    if (direct) {
      const lat = parseFloat(direct[1]);
      const lng = parseFloat(direct[2]);
      if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        return { lat: lat.toFixed(6), lng: lng.toFixed(6), url: 'https://www.google.com/maps?q=' + encodeURIComponent(lat.toFixed(6) + ',' + lng.toFixed(6)) };
      }
    }
    if (/^https?:\/\/(www\.)?(google\.com\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.com)/i.test(val)) {
      return { lat: null, lng: null, url: val };
    }
    return null;
  }

  function calcPasswordStrength(pw) {
    const val = String(pw || '');
    if (!val) return { score: 0, label: '', colorClass: 'bg-slate-200', textClass: 'text-slate-500' };
    let score = 0;
    if (val.length >= 6) score += 1;
    if (val.length >= 10) score += 1;
    if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score += 1;
    if (/\d/.test(val)) score += 1;
    if (/[^A-Za-z0-9]/.test(val)) score += 1;

    if (val.length < 6 || score <= 1) {
      return { score: 1, label: 'Lemah (minimal 6 karakter)', colorClass: 'bg-red-500', textClass: 'text-red-600' };
    }
    if (score <= 3) {
      return { score: 2, label: 'Sedang (tambahkan huruf besar/angka/simbol)', colorClass: 'bg-amber-500', textClass: 'text-amber-700' };
    }
    return { score: 3, label: 'Kuat (aman)', colorClass: 'bg-emerald-500', textClass: 'text-emerald-700' };
  }

  function setFieldValidationState(inputEl, hintEl, state, message) {
    if (!inputEl) return;
    inputEl.classList.remove('rjk-is-valid', 'rjk-is-invalid');
    if (state === 'valid') inputEl.classList.add('rjk-is-valid');
    else if (state === 'invalid') inputEl.classList.add('rjk-is-invalid');

    if (hintEl) {
      hintEl.classList.remove('hidden', 'text-red-600', 'text-emerald-700', 'text-slate-500');
      if (!message) {
        hintEl.classList.add('hidden');
        hintEl.textContent = '';
      } else {
        hintEl.textContent = message;
        if (state === 'invalid') hintEl.classList.add('text-red-600');
        else if (state === 'valid') hintEl.classList.add('text-emerald-700');
        else hintEl.classList.add('text-slate-500');
      }
    }
  }

  let toastTimer = null;
  function showToast(pesan, tipe) {
    const toastNotif = document.getElementById('toastNotif');
    const toastInner = document.getElementById('toastInner');
    if (!toastNotif || !toastInner) return;

    toastInner.className = 'pointer-events-auto rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold shadow-lg border';
    if (tipe === 'error') {
      toastInner.classList.add('bg-red-900', 'text-white', 'border-red-700');
    } else if (tipe === 'success') {
      toastInner.classList.add('bg-emerald-900', 'text-white', 'border-emerald-700');
    } else {
      toastInner.classList.add('bg-brandNavy-950', 'text-white', 'border-slate-700');
    }

    toastInner.textContent = pesan;
    toastNotif.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
    toastNotif.classList.add('opacity-100', 'translate-y-0');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastNotif.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      toastNotif.classList.remove('opacity-100', 'translate-y-0');
    }, 3200);
  }

  function showInlineBanner(el, tipe, pesan) {
    if (!el) return;
    el.classList.remove(
      'hidden',
      'bg-red-50', 'text-red-800', 'border-red-200',
      'bg-emerald-50', 'text-emerald-900', 'border-emerald-200',
      'bg-amber-50', 'text-amber-950', 'border-amber-300'
    );
    if (tipe === 'error') el.classList.add('bg-red-50', 'text-red-800', 'border-red-200');
    else if (tipe === 'success') el.classList.add('bg-emerald-50', 'text-emerald-900', 'border-emerald-200');
    else el.classList.add('bg-amber-50', 'text-amber-950', 'border-amber-300');
    el.textContent = pesan;
  }

  function copyToClipboard(teks, pesanSukses) {
    if (!teks) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks)
        .then(function () { showToast(pesanSukses, 'success'); })
        .catch(function () { fallbackCopy(teks, pesanSukses); });
    } else {
      fallbackCopy(teks, pesanSukses);
    }
  }

  function fallbackCopy(teks, pesanSukses) {
    const ta = document.createElement('textarea');
    ta.value = teks;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(pesanSukses, 'success');
    } catch (err) {
      showToast('Gagal menyalin otomatis.', 'error');
    } finally {
      document.body.removeChild(ta);
    }
  }

  global.RJK = {
    SUPABASE_CONFIG: SUPABASE_CONFIG,
    NOMOR_WA_DEFAULT: NOMOR_WA_DEFAULT,
    STORAGE_CFG_KEY: STORAGE_CFG_KEY,
    DEMO_SESSION_KEY: DEMO_SESSION_KEY,
    SEED_CONTACTS: SEED_CONTACTS,
    SEED_DEMO_REPORTS: SEED_DEMO_REPORTS,
    STATUS_STEPS: STATUS_STEPS,
    ALL_STATUS_OPTIONS: ALL_STATUS_OPTIONS,
    initSupabase: initSupabase,
    getRememberMe: getRememberMe,
    setRememberMe: setRememberMe,
    getRememberedEmail: getRememberedEmail,
    muatDemoDb: muatDemoDb,
    simpanDemoDb: simpanDemoDb,
    getActiveUser: getActiveUser,
    logoutUser: logoutUser,
    isAdminRole: isAdminRole,
    formatRoleLabel: formatRoleLabel,
    getInitSearch: getInitSearch,
    getInitHash: getInitHash,
    maskAddressBarToRoot: maskAddressBarToRoot,
    isCleanUrlHost: isCleanUrlHost,
    pageUrl: pageUrl,
    navigateTo: navigateTo,
    getDashboardUrl: getDashboardUrl,
    escapeHtml: escapeHtml,
    isValidEmail: isValidEmail,
    normalizeIndoPhone: normalizeIndoPhone,
    extractMapsCoords: extractMapsCoords,
    calcPasswordStrength: calcPasswordStrength,
    setFieldValidationState: setFieldValidationState,
    showToast: showToast,
    showInlineBanner: showInlineBanner,
    copyToClipboard: copyToClipboard,
  };

  if (global.document) {
    global.document.addEventListener('DOMContentLoaded', function () {
      if (!isCleanUrlHost()) {
        global.document.querySelectorAll('a[href^="/"]').forEach(function (a) {
          const href = a.getAttribute('href');
          if (href && !href.startsWith('//')) {
            a.setAttribute('href', pageUrl(href));
          }
        });
      }

      const initPath = (global.__RJK_INIT_LOC && global.__RJK_INIT_LOC.path) || (global.location && global.location.pathname) || '/';
      const onHomePage = initPath === '/' || /\/index\.html$/i.test(initPath);
      if (!onHomePage) {
        global.document.addEventListener('click', function (ev) {
          const anchor = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
          if (!anchor) return;
          const href = anchor.getAttribute('href') || '';
          const match = href.match(/^(?:\/|index\.html)(?:#([A-Za-z0-9_-]+))?$/i);
          if (!match) return;

          ev.preventDefault();
          const sectionId = match[1] || '';
          try {
            if (sectionId) global.sessionStorage.setItem('rjk_scroll_to', sectionId);
            else global.sessionStorage.removeItem('rjk_scroll_to');
          } catch (err) {}
          global.location.assign(pageUrl('/'));
        });
      }
    });
  }
})(window);
