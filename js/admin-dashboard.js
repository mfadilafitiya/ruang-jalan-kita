/* ==========================================================================
   RUANG JALAN KITA — Shared Admin Dashboard Controller (Satpol PP & Dishub)
   Mendukung tampilan & warna berbeda per instansi + tombol opsi progres 1-5
   ========================================================================== */
(function (global) {
  'use strict';

  const PROGRESS_OPTIONS = [
    {
      step: 1,
      status: 'Laporan diterima',
      desc: 'Laporan berhasil masuk ke website.',
    },
    {
      step: 2,
      status: 'Laporan diperiksa',
      desc: 'Admin memeriksa kelengkapan informasi.',
    },
    {
      step: 3,
      status: 'Diteruskan ke instansi',
      desc: 'Laporan disampaikan kepada pihak terkait.',
    },
    {
      step: 4,
      status: 'Menunggu tindak lanjut',
      desc: 'Menunggu informasi dari instansi penerima.',
    },
    {
      step: 5,
      status: 'Selesai ditindaklanjuti',
      desc: 'Penanganan laporan di lapangan telah selesai.',
    },
  ];

  function buildMapsLink(raw) {
    const val = (raw || '').trim();
    if (!val) return '';
    if (val.startsWith('http://') || val.startsWith('https://')) return val;
    const m = val.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (m) return 'https://www.google.com/maps?q=' + encodeURIComponent(m[1] + ',' + m[2]);
    return '';
  }

  function initAdminDashboard(options) {
    const expectedRole = options.expectedRole;
    const agencyName = options.agencyName;
    const pageFile = options.pageFile;
    const accent = options.accent || 'amber'; // 'amber' | 'emerald'
    const quickTemplates = Array.isArray(options.quickTemplates) ? options.quickTemplates : [];

    const { client, isLive } = RJK.initSupabase();
    let currentUser = null;
    let scopedReports = [];
    let selectedReportId = null;
    let draftSelectedStatus = null;

    const dashContent = document.getElementById('dashContent');
    const footerMode = document.getElementById('footerMode');
    const btnMobileMenu = document.getElementById('btnMobileMenu');
    const mobileNav = document.getElementById('mobileNav');
    const iconHamburger = document.getElementById('iconHamburger');
    const iconClose = document.getElementById('iconClose');
    const btnLogout = document.getElementById('btnLogout');

    if (footerMode) {
      footerMode.textContent = isLive ? 'Backend: Supabase Live' : 'Backend: Mode Demo Lokal';
    }

    if (btnMobileMenu && mobileNav) {
      btnMobileMenu.addEventListener('click', function () {
        const isOpen = !mobileNav.classList.contains('hidden');
        mobileNav.classList.toggle('hidden', isOpen);
        iconHamburger.classList.toggle('hidden', !isOpen);
        iconClose.classList.toggle('hidden', isOpen);
        btnMobileMenu.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    if (btnLogout) {
      btnLogout.addEventListener('click', async function () {
        await RJK.logoutUser(client, isLive);
        window.location.href = RJK.pageUrl('/');
      });
    }

    async function fetchAndRender(showListSkeleton) {
      if (showListSkeleton) {
        const listEl = document.getElementById('adminReportsList');
        if (listEl) {
          listEl.innerHTML =
            '<div class="rjk-card-light p-4 space-y-2"><div class="rjk-skeleton h-4 w-24"></div><div class="rjk-skeleton h-4 w-3/4"></div><div class="rjk-skeleton h-3 w-1/2"></div></div>' +
            '<div class="rjk-card-light p-4 space-y-2"><div class="rjk-skeleton h-4 w-24"></div><div class="rjk-skeleton h-4 w-2/3"></div><div class="rjk-skeleton h-3 w-1/2"></div></div>';
        }
      }
      let allReports = [];
      if (isLive && client) {
        const res = await client.from('reports').select('*').order('created_at', { ascending: false });
        allReports = Array.isArray(res.data) ? res.data : [];
      } else {
        allReports = RJK.muatDemoDb().reports || [];
      }

      const allowed = [agencyName, 'Keduanya'];
      scopedReports = allReports.filter(function (r) {
        return allowed.includes(r.instansi_tujuan);
      });

      const doneCount = scopedReports.filter(function (r) {
        return r.status === 'Selesai ditindaklanjuti';
      }).length;
      const newCount = scopedReports.filter(function (r) {
        return r.status === 'Laporan diterima';
      }).length;
      const activeCount = scopedReports.length - doneCount;

      document.getElementById('statTotal').textContent = String(scopedReports.length);
      document.getElementById('statDone').textContent = String(doneCount);
      document.getElementById('statProcess').textContent = String(activeCount);
      const statNewEl = document.getElementById('statNew');
      if (statNewEl) statNewEl.textContent = String(newCount);

      renderReportsMasterDetail();
      renderRecapSection();
    }

    // =========================================================================
    // REKAP LAPORAN INSTANSI (RINGKASAN, DISTRIBUSI, TABEL, CSV & CETAK)
    // =========================================================================
    function getRecapPeriodLabel(val) {
      if (val === 'TODAY') return 'Hari Ini';
      if (val === '7D') return '7 Hari Terakhir';
      if (val === '30D') return '30 Hari Terakhir';
      if (val === 'MONTH') return 'Bulan Ini';
      return 'Semua Waktu';
    }

    function getRecapFilteredReports() {
      const periodEl = document.getElementById('recapPeriodFilter');
      const statusEl = document.getElementById('recapStatusFilter');
      const period = periodEl ? periodEl.value : 'ALL';
      const stGroup = statusEl ? statusEl.value : 'ALL';

      const now = new Date();
      const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const startMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

      return scopedReports.filter(function (r) {
        if (stGroup === 'DONE' && r.status !== 'Selesai ditindaklanjuti') return false;
        if (stGroup === 'PENDING' && r.status === 'Selesai ditindaklanjuti') return false;

        if (period !== 'ALL') {
          const ts = new Date(r.created_at || r.waktu_kejadian || 0).getTime();
          if (!ts || Number.isNaN(ts)) return false;
          if (period === 'TODAY' && ts < startToday) return false;
          if (period === '7D' && ts < now.getTime() - 7 * 86400000) return false;
          if (period === '30D' && ts < now.getTime() - 30 * 86400000) return false;
          if (period === 'MONTH' && ts < startMonth) return false;
        }
        return true;
      });
    }

    function pickTopKey(items, getter) {
      const counts = {};
      items.forEach(function (item) {
        const key = (getter(item) || '').trim();
        if (!key) return;
        counts[key] = (counts[key] || 0) + 1;
      });
      let bestKey = '-';
      let bestVal = 0;
      Object.keys(counts).forEach(function (k) {
        if (counts[k] > bestVal) {
          bestVal = counts[k];
          bestKey = k + ' (' + counts[k] + ')';
        }
      });
      return bestKey;
    }

    function renderRecapSection() {
      const tableBody = document.getElementById('recapTableBody');
      if (!tableBody) return;

      const list = getRecapFilteredReports();
      const total = list.length;
      const doneCount = list.filter(function (r) { return r.status === 'Selesai ditindaklanjuti'; }).length;
      const rate = total > 0 ? Math.round((doneCount / total) * 100) : 0;

      const periodEl = document.getElementById('recapPeriodFilter');
      const periodLabel = getRecapPeriodLabel(periodEl ? periodEl.value : 'ALL');
      const dateInfoEl = document.getElementById('recapDateInfo');
      if (dateInfoEl) {
        dateInfoEl.textContent =
          'Periode: ' + periodLabel + ' • Dicetak/Diperbarui: ' +
          new Date().toLocaleDateString('id-ID', { dateStyle: 'medium' });
      }

      document.getElementById('recapTotal').textContent = String(total);
      document.getElementById('recapRate').textContent = rate + '%';
      document.getElementById('recapTopType').textContent = pickTopKey(list, function (r) { return r.jenis_pelanggaran; });
      document.getElementById('recapTopRegion').textContent = pickTopKey(list, function (r) { return r.kabupaten_kota || r.provinsi; });

      const barColor = accent === 'emerald' ? 'bg-emerald-500' : 'bg-amber-400';

      const byStatusEl = document.getElementById('recapByStatus');
      if (byStatusEl) {
        byStatusEl.innerHTML = PROGRESS_OPTIONS.map(function (opt) {
          const cnt = list.filter(function (r) { return r.status === opt.status; }).length;
          const pct = total > 0 ? Math.round((cnt / total) * 100) : 0;
          return (
            '<div class="space-y-1">' +
            '<div class="flex items-center justify-between gap-2">' +
            '<span class="font-semibold text-slate-700 truncate">' + opt.step + '. ' + RJK.escapeHtml(opt.status) + '</span>' +
            '<span class="font-bold text-slate-900 shrink-0">' + cnt + ' (' + pct + '%)</span>' +
            '</div>' +
            '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full ' + barColor + ' rounded-full" style="width:' + pct + '%"></div></div>' +
            '</div>'
          );
        }).join('');
      }

      const byTypeEl = document.getElementById('recapByType');
      if (byTypeEl) {
        const typeCounts = {};
        list.forEach(function (r) {
          const k = r.jenis_pelanggaran || 'Lainnya';
          typeCounts[k] = (typeCounts[k] || 0) + 1;
        });
        const entries = Object.keys(typeCounts)
          .map(function (k) { return { name: k, count: typeCounts[k] }; })
          .sort(function (a, b) { return b.count - a.count; });

        if (entries.length === 0) {
          byTypeEl.innerHTML = '<p class="text-slate-500">Belum ada data pada periode ini.</p>';
        } else {
          byTypeEl.innerHTML = entries.map(function (item) {
            const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
            return (
              '<div class="space-y-1">' +
              '<div class="flex items-center justify-between gap-2">' +
              '<span class="font-semibold text-slate-700 truncate">' + RJK.escapeHtml(item.name) + '</span>' +
              '<span class="font-bold text-slate-900 shrink-0">' + item.count + ' (' + pct + '%)</span>' +
              '</div>' +
              '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-brandNavy-800 rounded-full" style="width:' + pct + '%"></div></div>' +
              '</div>'
            );
          }).join('');
        }
      }

      const emptyEl = document.getElementById('recapEmpty');
      if (list.length === 0) {
        tableBody.innerHTML = '';
        if (emptyEl) emptyEl.classList.remove('hidden');
        return;
      }
      if (emptyEl) emptyEl.classList.add('hidden');

      tableBody.innerHTML = list.map(function (r) {
        const dt = r.created_at
          ? new Date(r.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
          : '-';
        const regionLoc = [r.kabupaten_kota, r.lokasi].filter(Boolean).join(' — ');
        const pillCls = r.status === 'Selesai ditindaklanjuti'
          ? 'bg-emerald-100 text-emerald-900'
          : r.status === 'Laporan diterima'
            ? 'bg-amber-100 text-amber-900'
            : 'bg-sky-100 text-sky-900';

        return (
          '<tr data-recap-id="' + RJK.escapeHtml(r.id) + '" class="hover:bg-slate-50 cursor-pointer transition-colors">' +
          '<td class="py-2.5 px-3.5 font-extrabold text-brandNavy-900 whitespace-nowrap">' + RJK.escapeHtml(r.report_code || '-') + '</td>' +
          '<td class="py-2.5 px-3.5 whitespace-nowrap text-slate-600">' + RJK.escapeHtml(dt) + '</td>' +
          '<td class="py-2.5 px-3.5 font-medium">' + RJK.escapeHtml(r.pelapor_name || 'Anonim') + '</td>' +
          '<td class="py-2.5 px-3.5 font-semibold text-slate-900">' + RJK.escapeHtml(r.jenis_pelanggaran || '-') + '</td>' +
          '<td class="py-2.5 px-3.5 text-slate-700 max-w-[260px] wrap-anywhere">' + RJK.escapeHtml(regionLoc || '-') + '</td>' +
          '<td class="py-2.5 px-3.5 whitespace-nowrap">' + RJK.escapeHtml(r.instansi_tujuan || '-') + '</td>' +
          '<td class="py-2.5 px-3.5 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full text-[11px] font-bold ' + pillCls + '">' + RJK.escapeHtml(r.status) + '</span></td>' +
          '<td class="py-2.5 px-3.5 text-slate-600 max-w-[220px] wrap-anywhere">' + RJK.escapeHtml(r.admin_note || '-') + '</td>' +
          '</tr>'
        );
      }).join('');

      tableBody.querySelectorAll('[data-recap-id]').forEach(function (tr) {
        tr.addEventListener('click', function () {
          const rid = tr.getAttribute('data-recap-id');
          const found = scopedReports.find(function (x) { return x.id === rid; });
          if (found) {
            const sInput = document.getElementById('adminSearchInput');
            const stSel = document.getElementById('adminFilterStatus');
            const catSel = document.getElementById('adminCategoryFilter');
            if (sInput) sInput.value = '';
            if (stSel) stSel.value = 'ALL';
            if (catSel) catSel.value = 'ALL';
            selectedReportId = found.id;
            draftSelectedStatus = found.status;
            renderReportsMasterDetail();
            const detailCard = document.getElementById('adminDetailContent');
            if (detailCard) detailCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }

    function exportRecapCsv() {
      const list = getRecapFilteredReports();
      if (list.length === 0) {
        RJK.showToast('Tidak ada data laporan untuk diekspor.', 'error');
        return;
      }

      function csvCell(val) {
        const s = String(val == null ? '' : val).replace(/"/g, '""');
        return '"' + s + '"';
      }

      const headers = ['No Tiket', 'Tanggal Masuk', 'Pelapor', 'Jenis Pelanggaran', 'Provinsi', 'Kabupaten/Kota', 'Lokasi', 'Koordinat/Maps', 'Instansi Tujuan', 'Status Progres', 'Catatan Petugas'];
      const rows = list.map(function (r) {
        const dt = r.created_at ? new Date(r.created_at).toLocaleString('id-ID') : '';
        return [
          r.report_code,
          dt,
          r.pelapor_name || 'Anonim',
          r.jenis_pelanggaran,
          r.provinsi || '',
          r.kabupaten_kota || '',
          r.lokasi,
          r.koordinat_maps || '',
          r.instansi_tujuan,
          r.status,
          r.admin_note || '',
        ].map(csvCell).join(',');
      });

      const csvContent = '\uFEFF' + headers.map(csvCell).join(',') + '\r\n' + rows.join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const slug = agencyName.toLowerCase().replace(/\s+/g, '-');
      const today = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = 'rekap-laporan-' + slug + '-' + today + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      RJK.showToast('File CSV rekap laporan berhasil diunduh.', 'success');
    }

    function copyRecapSummary() {
      const list = getRecapFilteredReports();
      const total = list.length;
      const done = list.filter(function (r) { return r.status === 'Selesai ditindaklanjuti'; }).length;
      const periodEl = document.getElementById('recapPeriodFilter');
      const periodLabel = getRecapPeriodLabel(periodEl ? periodEl.value : 'ALL');

      const lines = [
        'REKAP LAPORAN PENYALAHGUNAAN TROTOAR — ' + agencyName.toUpperCase(),
        'Periode: ' + periodLabel,
        'Total Laporan: ' + total + ' | Selesai: ' + done + ' | Dalam Proses: ' + (total - done),
        '----------------------------------------',
      ];
      list.slice(0, 20).forEach(function (r, idx) {
        lines.push((idx + 1) + '. [' + (r.report_code || '-') + '] ' + (r.jenis_pelanggaran || '-') + ' — ' + (r.lokasi || '-') + ' (' + r.status + ')');
      });
      if (list.length > 20) {
        lines.push('... dan ' + (list.length - 20) + ' laporan lainnya.');
      }
      RJK.copyToClipboard(lines.join('\n'), 'Ringkasan rekap laporan berhasil disalin.');
    }

    function getFilteredReports() {
      const q = document.getElementById('adminSearchInput').value.trim().toLowerCase();
      const stFilter = document.getElementById('adminFilterStatus').value;
      const catEl = document.getElementById('adminCategoryFilter');
      const catFilter = catEl ? catEl.value : 'ALL';

      return scopedReports.filter(function (r) {
        const matchSt = stFilter === 'ALL' || r.status === stFilter;
        const matchQ =
          !q ||
          (r.report_code || '').toLowerCase().includes(q) ||
          (r.lokasi || '').toLowerCase().includes(q) ||
          (r.jenis_pelanggaran || '').toLowerCase().includes(q) ||
          (r.pelapor_name || '').toLowerCase().includes(q);

        let matchCat = true;
        const jenisLower = (r.jenis_pelanggaran || '').toLowerCase();
        if (catFilter === 'PARKIR') matchCat = jenisLower.includes('parkir');
        else if (catFilter === 'PKL') matchCat = jenisLower.includes('lapak') || jenisLower.includes('pkl');
        else if (catFilter === 'MATERIAL') matchCat = jenisLower.includes('penghalang') || jenisLower.includes('material');
        else if (catFilter === 'GABUNGAN') matchCat = r.instansi_tujuan === 'Keduanya';

        return matchSt && matchQ && matchCat;
      });
    }

    function renderReportsMasterDetail() {
      const listEl = document.getElementById('adminReportsList');
      const emptyEl = document.getElementById('adminReportsEmpty');
      const detailBox = document.getElementById('adminDetailContent');
      const detailEmpty = document.getElementById('adminDetailEmpty');

      const filtered = getFilteredReports();

      if (filtered.length === 0) {
        emptyEl.classList.remove('hidden');
        listEl.innerHTML = '';
        detailBox.classList.add('hidden');
        detailEmpty.classList.remove('hidden');
        return;
      }

      emptyEl.classList.add('hidden');
      if (!selectedReportId || !filtered.some(function (r) { return r.id === selectedReportId; })) {
        selectedReportId = filtered[0].id;
        draftSelectedStatus = filtered[0].status;
      }

      const activeRingClass = accent === 'emerald'
        ? 'bg-[#082f36] text-white border-emerald-500 shadow-md'
        : 'bg-brandNavy-950 text-white border-amber-400 shadow-md';

      const codeColorActive = accent === 'emerald' ? 'text-emerald-300' : 'text-amber-300';
      const codeColorIdle = accent === 'emerald' ? 'text-teal-800' : 'text-brandNavy-800';

      listEl.innerHTML = filtered.map(function (r) {
        const isSelected = r.id === selectedReportId;
        const badgeBg = r.status === 'Selesai ditindaklanjuti'
          ? 'bg-emerald-100 text-emerald-900'
          : r.status === 'Laporan diterima'
            ? 'bg-amber-100 text-amber-900'
            : 'bg-sky-100 text-sky-900';

        return (
          '<button type="button" data-select-report="' + RJK.escapeHtml(r.id) + '" class="w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ' +
          (isSelected ? activeRingClass : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-50') + '">' +
          '<div class="flex items-center justify-between gap-2 mb-1.5">' +
          '<span class="text-xs font-extrabold ' + (isSelected ? codeColorActive : codeColorIdle) + '">' + RJK.escapeHtml(r.report_code) + '</span>' +
          '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold ' + (isSelected ? 'bg-white/15 text-white' : badgeBg) + '">' + RJK.escapeHtml(r.status) + '</span>' +
          '</div>' +
          '<p class="text-sm font-bold truncate">' + RJK.escapeHtml(r.jenis_pelanggaran) + '</p>' +
          '<p class="text-xs truncate mt-0.5 ' + (isSelected ? 'text-slate-300' : 'text-slate-600') + '">' + RJK.escapeHtml(r.lokasi) + '</p>' +
          '<div class="mt-2 flex items-center justify-between text-[11px] ' + (isSelected ? 'text-slate-300' : 'text-slate-500') + '">' +
          '<span>Pelapor: ' + RJK.escapeHtml(r.pelapor_name) + '</span>' +
          '<span>' + RJK.escapeHtml(r.instansi_tujuan) + '</span>' +
          '</div>' +
          '</button>'
        );
      }).join('');

      listEl.querySelectorAll('[data-select-report]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedReportId = btn.getAttribute('data-select-report');
          const found = scopedReports.find(function (x) { return x.id === selectedReportId; });
          draftSelectedStatus = found ? found.status : 'Laporan diterima';
          renderReportsMasterDetail();
          if (window.innerWidth < 1024 && detailBox) {
            detailBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      const currentReport = filtered.find(function (r) { return r.id === selectedReportId; });
      renderSelectedDetail(currentReport);
    }

    async function renderSelectedDetail(report) {
      const detailBox = document.getElementById('adminDetailContent');
      const detailEmpty = document.getElementById('adminDetailEmpty');
      if (!report) {
        detailBox.classList.add('hidden');
        detailEmpty.classList.remove('hidden');
        return;
      }

      detailEmpty.classList.add('hidden');
      detailBox.classList.remove('hidden');

      if (!draftSelectedStatus) draftSelectedStatus = report.status;

      document.getElementById('detailCode').textContent = report.report_code;
      document.getElementById('detailStatusNow').textContent = report.status;
      document.getElementById('detailJenis').textContent = report.jenis_pelanggaran;
      document.getElementById('detailPelapor').textContent = report.pelapor_name || 'Anonim';
      document.getElementById('detailInstansi').textContent = report.instansi_tujuan;
      document.getElementById('detailWilayah').textContent = [report.kabupaten_kota, report.provinsi].filter(Boolean).join(', ') || '-';
      document.getElementById('detailLokasi').textContent = report.lokasi;
      document.getElementById('detailWaktu').textContent = report.waktu_kejadian
        ? new Date(report.waktu_kejadian).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
        : '-';
      document.getElementById('detailKronologi').textContent = report.catatan_kronologi || 'Tidak ada catatan kronologi tambahan.';

      const mapsEl = document.getElementById('detailMapsLink');
      const rawCoord = report.koordinat_maps || '';
      const mapsUrl = buildMapsLink(rawCoord);
      if (mapsUrl) {
        mapsEl.innerHTML = '<a href="' + RJK.escapeHtml(mapsUrl) + '" target="_blank" rel="noopener noreferrer" class="underline font-semibold text-emerald-700 hover:text-emerald-900 wrap-anywhere">' + RJK.escapeHtml(rawCoord) + ' (Buka Maps ↗)</a>';
      } else {
        mapsEl.textContent = rawCoord || '-';
      }

      const fotoWrap = document.getElementById('detailFotoWrap');
      const fotoImg = document.getElementById('detailFotoImg');
      if (report.foto_url) {
        fotoImg.src = report.foto_url;
        fotoWrap.classList.remove('hidden');
      } else {
        fotoImg.src = '';
        fotoWrap.classList.add('hidden');
      }

      const noteInput = document.getElementById('detailAdminNote');
      noteInput.value = report.admin_note || '';

      renderProgressButtons(report.status, draftSelectedStatus);
      renderQuickTemplates();
      await loadAndRenderLogs(report.id);
    }

    function renderProgressButtons(savedStatus, selectedStatus) {
      const container = document.getElementById('adminProgressOptions');
      const currentSavedStep = PROGRESS_OPTIONS.find(function (p) { return p.status === savedStatus; });
      const savedIdx = currentSavedStep ? currentSavedStep.step : 1;

      const selectedBtnStyle = accent === 'emerald'
        ? 'bg-emerald-600 text-white border-emerald-500 ring-2 ring-emerald-300'
        : 'bg-brandNavy-950 text-white border-amber-400 ring-2 ring-amber-300';
      const selectedBadgeStyle = accent === 'emerald'
        ? 'bg-white text-emerald-900'
        : 'bg-amber-400 text-slate-950';

      container.innerHTML = PROGRESS_OPTIONS.map(function (opt) {
        const isSelected = opt.status === selectedStatus;
        const isAlreadyPassed = opt.step <= savedIdx;
        return (
          '<button type="button" data-progress-status="' + RJK.escapeHtml(opt.status) + '" class="w-full text-left rounded-xl p-3 border transition-all flex items-start gap-3 cursor-pointer ' +
          (isSelected ? selectedBtnStyle : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-200') + '">' +
          '<span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ' +
          (isSelected ? selectedBadgeStyle : isAlreadyPassed ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700') + '">' +
          opt.step + '</span>' +
          '<div class="min-w-0 flex-1">' +
          '<div class="flex flex-wrap items-center justify-between gap-1">' +
          '<span class="text-xs sm:text-sm font-bold">' + RJK.escapeHtml(opt.status) + '</span>' +
          (opt.status === savedStatus ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ' + (isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800') + '">Status Saat Ini</span>' : '') +
          '</div>' +
          '<p class="text-[11px] sm:text-xs mt-0.5 ' + (isSelected ? 'text-slate-200' : 'text-slate-600') + '">' + RJK.escapeHtml(opt.desc) + '</p>' +
          '</div>' +
          '</button>'
        );
      }).join('');

      container.querySelectorAll('[data-progress-status]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          draftSelectedStatus = btn.getAttribute('data-progress-status');
          renderProgressButtons(savedStatus, draftSelectedStatus);
        });
      });
    }

    function renderQuickTemplates() {
      const wrap = document.getElementById('adminQuickTemplates');
      if (!wrap) return;
      if (quickTemplates.length === 0) {
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      wrap.innerHTML = quickTemplates.map(function (txt) {
        return '<button type="button" data-tpl="' + RJK.escapeHtml(txt) + '" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[11px] font-semibold text-slate-700 cursor-pointer">+ ' + RJK.escapeHtml(txt) + '</button>';
      }).join('');

      wrap.querySelectorAll('[data-tpl]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.getElementById('detailAdminNote').value = btn.getAttribute('data-tpl');
        });
      });
    }

    async function loadAndRenderLogs(reportId) {
      const logsEl = document.getElementById('adminDetailLogs');
      if (!logsEl) return;

      logsEl.innerHTML =
        '<li class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 space-y-1.5"><div class="rjk-skeleton h-3.5 w-40"></div><div class="rjk-skeleton h-3 w-3/4"></div></li>' +
        '<li class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 space-y-1.5"><div class="rjk-skeleton h-3.5 w-36"></div><div class="rjk-skeleton h-3 w-2/3"></div></li>';

      let logs = [];
      if (isLive && client) {
        const res = await client
          .from('report_status_logs')
          .select('status, note, updated_by_role, created_at')
          .eq('report_id', reportId)
          .order('created_at', { ascending: false });
        if (Array.isArray(res.data)) logs = res.data;
      }

      if (logs.length === 0) {
        logsEl.innerHTML = '<li class="text-xs text-slate-500">Belum ada riwayat perubahan status tambahan.</li>';
        return;
      }

      logsEl.innerHTML = logs.map(function (l) {
        const t = l.created_at ? new Date(l.created_at).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }) : '';
        return (
          '<li class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs space-y-0.5">' +
          '<div class="flex items-center justify-between gap-2">' +
          '<strong class="text-slate-900">' + RJK.escapeHtml(l.status) + '</strong>' +
          '<span class="text-[11px] text-slate-500">' + RJK.escapeHtml(t) + '</span>' +
          '</div>' +
          (l.note ? '<p class="text-slate-600 wrap-anywhere">' + RJK.escapeHtml(l.note) + '</p>' : '') +
          '</li>'
        );
      }).join('');
    }

    document.getElementById('btnSaveProgress').addEventListener('click', async function () {
      if (!selectedReportId || !draftSelectedStatus) return;
      const btn = document.getElementById('btnSaveProgress');
      const note = document.getElementById('detailAdminNote').value.trim();

      btn.disabled = true;
      btn.textContent = 'Menyimpan Progres...';

      if (isLive && client) {
        const up = await client
          .from('reports')
          .update({
            status: draftSelectedStatus,
            admin_note: note,
            handled_by_role: currentUser.role,
          })
          .eq('id', selectedReportId);

        if (up.error) {
          RJK.showToast('Gagal menyimpan: ' + up.error.message, 'error');
        } else {
          await client.from('report_status_logs').insert({
            report_id: selectedReportId,
            status: draftSelectedStatus,
            note: note || ('Status diperbarui ke: ' + draftSelectedStatus),
            updated_by: currentUser.id,
            updated_by_role: currentUser.role,
          });
          RJK.showToast('Progres laporan diperbarui ke "' + draftSelectedStatus + '".', 'success');
        }
      } else {
        const db = RJK.muatDemoDb();
        const idx = db.reports.findIndex(function (x) { return x.id === selectedReportId; });
        if (idx >= 0) {
          db.reports[idx].status = draftSelectedStatus;
          db.reports[idx].admin_note = note;
          db.reports[idx].handled_by_role = currentUser.role;
          RJK.simpanDemoDb(db);
          RJK.showToast('Progres diperbarui ke "' + draftSelectedStatus + '" (Mode Demo).', 'success');
        }
      }

      btn.disabled = false;
      btn.textContent = 'Simpan & Kabari Progres ke Pelapor';
      await fetchAndRender();
    });

    document.getElementById('adminSearchInput').addEventListener('input', renderReportsMasterDetail);
    document.getElementById('adminFilterStatus').addEventListener('change', renderReportsMasterDetail);
    const catEl = document.getElementById('adminCategoryFilter');
    if (catEl) catEl.addEventListener('change', renderReportsMasterDetail);
    document.getElementById('btnRefreshData').addEventListener('click', function () {
      fetchAndRender(true);
    });

    const recapPeriodEl = document.getElementById('recapPeriodFilter');
    const recapStatusEl = document.getElementById('recapStatusFilter');
    const btnRecapCsv = document.getElementById('btnRecapCsv');
    const btnRecapPrint = document.getElementById('btnRecapPrint');
    const btnRecapCopy = document.getElementById('btnRecapCopy');
    if (recapPeriodEl) recapPeriodEl.addEventListener('change', renderRecapSection);
    if (recapStatusEl) recapStatusEl.addEventListener('change', renderRecapSection);
    if (btnRecapCsv) btnRecapCsv.addEventListener('click', exportRecapCsv);
    if (btnRecapPrint) btnRecapPrint.addEventListener('click', function () { window.print(); });
    if (btnRecapCopy) btnRecapCopy.addEventListener('click', copyRecapSummary);

    const addContactForm = document.getElementById('adminAddContactForm');
    if (addContactForm) {
      ['newContactProv', 'newContactCity', 'newContactNama', 'newContactNomor', 'newContactSumber'].forEach(function (fid) {
        const el = document.getElementById(fid);
        if (!el) return;
        el.addEventListener('input', function () {
          const val = el.value.trim();
          RJK.setFieldValidationState(el, null, val.length >= 2 ? 'valid' : (val.length ? 'invalid' : ''));
        });
      });

      addContactForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        const rawDigits = document.getElementById('newContactNomor').value.replace(/\D/g, '');
        const waDigits = rawDigits.startsWith('0') ? '62' + rawDigits.slice(1) : rawDigits;
        const item = {
          provinsi: document.getElementById('newContactProv').value.trim(),
          kabupaten_kota: document.getElementById('newContactCity').value.trim(),
          instansi: document.getElementById('newContactInstansi').value,
          nama_layanan: document.getElementById('newContactNama').value.trim(),
          nomor_kontak: document.getElementById('newContactNomor').value.trim(),
          whatsapp_digits: waDigits,
          sumber_resmi: document.getElementById('newContactSumber').value.trim(),
          keterangan: document.getElementById('newContactKet').value.trim() || 'Kontak resmi ditambahkan oleh ' + agencyName + '.',
        };

        if (!item.provinsi || !item.kabupaten_kota || !item.nama_layanan || !item.nomor_kontak || !item.sumber_resmi) {
          RJK.showToast('Lengkapi semua kolom kontak wajib terlebih dahulu.', 'error');
          return;
        }

        if (isLive && client) {
          const ins = await client.from('agency_contacts').insert(item);
          if (ins.error) {
            RJK.showToast('Gagal tambah kontak: ' + ins.error.message, 'error');
            return;
          }
        } else {
          const db = RJK.muatDemoDb();
          db.contacts.push(Object.assign({ id: 'c-' + Date.now() }, item));
          RJK.simpanDemoDb(db);
        }

        addContactForm.reset();
        ['newContactProv', 'newContactCity', 'newContactNama', 'newContactNomor', 'newContactSumber'].forEach(function (fid) {
          RJK.setFieldValidationState(document.getElementById(fid), null, '');
        });
        const instSelect = document.getElementById('newContactInstansi');
        if (instSelect) instSelect.value = agencyName;
        RJK.showToast('Kontak daerah berhasil ditambahkan ke direktori.', 'success');
      });
    }

    (async function boot() {
      currentUser = await RJK.getActiveUser(client, isLive);
      if (!currentUser) {
        window.location.href = RJK.pageUrl('/login?next=' + encodeURIComponent(pageFile));
        return;
      }
      if (currentUser.role !== expectedRole) {
        window.location.href = RJK.getDashboardUrl(currentUser.role);
        return;
      }

      const nameText = currentUser.full_name || currentUser.email || agencyName;
      const namaUserHeader = document.getElementById('namaUserHeader');
      const namaUserMobile = document.getElementById('namaUserMobile');
      if (namaUserHeader) namaUserHeader.textContent = nameText;
      if (namaUserMobile) namaUserMobile.textContent = nameText;
      await fetchAndRender(false);
      const dashSkel = document.getElementById('dashSkeleton');
      if (dashSkel) dashSkel.classList.add('hidden');
      dashContent.classList.remove('hidden');
    })();
  }

  global.initAdminDashboard = initAdminDashboard;
})(window);
