# BUKU PANDUAN PENGGUNAAN & DOKUMENTASI SISTEM
## **RUANG JALAN KITA**
### *Platform Edukasi Hukum Tata Ruang, Direktori Kontak Instansi & Pelaporan Penyalahgunaan Trotoar*

> **Dokumen Akademik & Panduan Sistem**  
> Bidang Kajian: Hukum Tata Ruang, Hukum Lalu Lintas & Ketertiban Umum (Fakultas Hukum)  
> Website: *Ruang Jalan Kita*

---

## DAFTAR ISI
1. **Bab I** — Pendahuluan & Tujuan Pembuatan Website  
2. **Bab II** — Landasan Hukum & Pembagian Kewenangan Instansi  
3. **Bab III** — Aktor Pengguna & Keamanan Akses  
4. **Bab IV** — Alur Kerja Lengkap (*End-to-End Flow*) & 5 Tahap Progres  
5. **Bab V** — Panduan Penggunaan per Aktor  
6. **Bab VI** — Ringkasan Arsitektur File Proyek  
7. **Bab VII** — Poin Penting Presentasi (Fakultas Hukum)

---

## BAB I — PENDAHULUAN & TUJUAN PEMBUATAN WEBSITE

### 1.1 Latar Belakang Masalah Hukum & Ruang Publik
Trotoar merupakan bagian dari ruang manfaat jalan yang secara khusus diperuntukkan bagi keselamatan, kelancaran, dan aksesibilitas pejalan kaki—termasuk anak-anak, lansia, serta penyandang disabilitas pengguna ubin pemandu (*guiding block*) dan kursi roda.

Dalam praktik di lapangan, trotoar sering mengalami alih fungsi secara tidak sah, seperti:
1. **Parkir liar kendaraan bermotor** (roda dua maupun roda empat) yang menutup jalur pejalan kaki.
2. **Penempatan lapak dagang / PKL** (gerobak, meja, tenda) yang mengurangi lebar efektif trotoar.
3. **Penumpukan material bangunan dan penghalang fisik** (pot besar, papan reklame, rantai privat) yang memaksa pejalan kaki turun ke badan jalan dan meningkatkan risiko kecelakaan lalu lintas.

Di sisi lain, masyarakat sering tidak mengetahui dasar hukum yang melindungi hak pejalan kaki, bingung harus melapor ke instansi mana (**Satpol PP** atau **Dinas Perhubungan**), tidak memiliki kontak resmi daerah setempat, serta tidak dapat memantau sejauh mana aduan mereka diproses secara transparan.

### 1.2 Tujuan Pembuatan Website *Ruang Jalan Kita*
Platform **Ruang Jalan Kita** dibangun sebagai solusi digital berbasis kajian **Hukum Tata Ruang, Hukum Lalu Lintas, dan Ketertiban Umum** dengan tujuan utama:
1. **Memberikan Edukasi Hukum yang Mudah Dipahami Masyarakat**  
   Menyajikan ringkasan regulasi nasional terkait hak pejalan kaki dan pemetaan kewenangan antara **Satpol PP** dan **Dinas Perhubungan** secara ringkas dan terbuka tanpa wajib login.
2. **Menyediakan Direktori Kontak Resmi Satpol PP & Dishub Daerah**  
   Membantu warga menemukan nomor telepon, hotline, atau WhatsApp instansi pengaduan berdasarkan provinsi dan kabupaten/kota kejadian, disertai sumber resmi instansi dan tautan ke **SP4N-LAPOR!**.
3. **Menjembatani Pelaporan Warga yang Terstruktur & Dapat Dilacak**  
   Warga yang login dapat menyusun laporan lengkap (jenis pelanggaran, lokasi/patokan, koordinat GPS atau tautan Google Maps, foto bukti, kronologi) yang tercatat di database dengan **nomor tiket resmi** (contoh: `RJK-001`) sekaligus dapat dikirim melalui WhatsApp.
4. **Mewujudkan Transparansi Tindak Lanjut oleh Instansi Terkait**  
   Admin **Satpol PP** dan **Dinas Perhubungan** memiliki dashboard kerja terpisah untuk memeriksa laporan masuk sesuai kewenangannya, memperbarui status progres secara nyata (Tahap 1–5), mencatat keterangan lapangan, serta menyusun **Rekap Laporan** (unduh CSV/Excel dan cetak PDF).

---

## BAB II — LANDASAN HUKUM & PEMBAGIAN KEWENANGAN

### 2.1 Dasar Hukum yang Dimuat di Platform
Website ini merangkum tiga peraturan utama sebagai landasan normatif hak pejalan kaki:
1. **Undang-Undang Nomor 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan**  
   Menegaskan bahwa pejalan kaki berhak atas ketersediaan fasilitas pendukung berupa trotoar dan tempat penyeberangan. Setiap orang dilarang menggunakan atau mengganggu fungsi perlengkapan jalan serta ruang pejalan kaki.
2. **Peraturan Pemerintah Nomor 34 Tahun 2006 tentang Jalan**  
   Mengatur bahwa trotoar merupakan bagian dari ruang manfaat jalan yang dikhususkan untuk lalu lintas pejalan kaki, bukan untuk lahan parkir kendaraan, penumpukan material bangunan, atau tempat usaha permanen.
3. **Peraturan Pemerintah Nomor 79 Tahun 2013 tentang Jaringan Lalu Lintas dan Angkutan Jalan**  
   Mengatur standar penyediaan fasilitas pejalan kaki, termasuk aksesibilitas bagi penyandang disabilitas seperti ubin pemandu (*guiding block*) dan kelandaian trotoar agar aman bagi seluruh pengguna jalan.

### 2.2 Pemetaan Kewenangan Instansi Penanganan
| Instansi | Fokus Kewenangan Hukum | Contoh Jenis Pelanggaran yang Ditangani |
| :--- | :--- | :--- |
| **Satpol PP** *(Satuan Polisi Pamong Praja)* | Penegakan Peraturan Daerah (Perda) tentang ketentraman, ketertiban umum, dan perlindungan masyarakat. | Lapak jualan / PKL di trotoar, reklame liar, penumpukan material bangunan & penghalang fisik, serta laporan gabungan (`Keduanya`). |
| **Dinas Perhubungan (Dishub)** | Penyelenggaraan lalu lintas dan angkutan jalan, pengelolaan rambu, serta pengawasan perparkiran. | Parkir liar kendaraan roda 2 dan roda 4 di atas trotoar/bahu jalan, gangguan fasilitas keselamatan jalan, serta laporan gabungan (`Keduanya`). |

---

## BAB III — AKTOR PENGGUNA & KEAMANAN AKSES

Website **Ruang Jalan Kita** membedakan hak akses menjadi 4 tingkatan aktor:

1. **Pengunjung Publik (Tanpa Login)**
   - Bebas mengakses beranda (`index.html`), membaca dasar hukum, mencari kontak daerah di Direktori Satpol PP & Dishub, dan melacak status pengaduan menggunakan nomor tiket (`RJK-001`, dst.).
2. **User Pelapor (Warga Terdaftar)**
   - Mendaftar secara mandiri melalui `register.html` (registrasi publik hanya membuat akun dengan peran `pelapor`).
   - Wajib login saat ingin mengirim laporan baru agar laporan valid, memperoleh nomor tiket resmi, dan tersimpan di database.
   - Memiliki `dashboard.html` untuk memantau progres seluruh laporan miliknya serta `akun.html` untuk mengubah profil, email, dan kata sandi.
3. **Admin Satpol PP (`admin_satpol_pp`)**
   - Akun disiapkan langsung di database Supabase (tidak tersedia di form pendaftaran umum demi keamanan sistem).
   - Masuk melalui satu portal login tunggal (`login.html`) dan diarahkan otomatis ke `dashboard-satpolpp.html` (tema Navy/Amber).
   - Hanya dapat melihat dan memproses laporan yang ditujukan ke **Satpol PP** atau **Keduanya**.
4. **Admin Dinas Perhubungan (`admin_dishub`)**
   - Akun disiapkan langsung di database Supabase.
   - Masuk melalui `login.html` dan diarahkan otomatis ke `dashboard-dishub.html` (tema Deep Teal/Emerald).
   - Hanya dapat melihat dan memproses laporan yang ditujukan ke **Dinas Perhubungan** atau **Keduanya**.

> **Keamanan Sistem:** Halaman `login.html` memakai satu form login tunggal tanpa tombol pintas kredensial admin dan tanpa pilihan peran manual di layar masuk. Hak akses dideteksi otomatis dari tabel `profiles` di Supabase yang dilindungi kebijakan **Row Level Security (RLS)** serta trigger database pencegah perubahan `role` secara ilegal.

---

## BAB IV — ALUR KERJA LENGKAP WEBSITE (END-TO-END FLOW)

### 4.1 Alur Utama dari Pengunjung Hingga Tindak Lanjut Selesai

```text
[1] PENGUNJUNG MEMBUKA WEBSITE (index.html)
      ├── Membaca Edukasi & Dasar Hukum (UU 22/2009, PP 34/2006, PP 79/2013)
      ├── Mencari Kontak Satpol PP / Dishub Daerah di Direktori
      └── Melacak Status Pengaduan via Nomor Tiket (mis. RJK-001)
                │
                ▼ (Jika ingin mengirim laporan baru)
[2] DAFTAR / LOGIN PELAPOR (register.html -> login.html)
      ├── Registrasi hanya tersedia untuk peran Pelapor
      └── Login terpadu dengan opsi "Ingat Saya" (Remember Me)
                │
                ▼
[3] PENGISIAN FORM LAPORAN (index.html#lapor)
      ├── Pilih Instansi Tujuan (saran otomatis sesuai jenis pelanggaran)
      ├── Isi Jenis Pelanggaran, Provinsi/Kota, Lokasi (min. 8 karakter)
      ├── Ambil Koordinat GPS otomatis / tempel tautan Google Maps
      ├── Unggah Foto Bukti (maks. 5 MB, opsional) & Kronologi (chip cepat)
      └── Simpan ke Database -> Terbit Nomor Tiket Resmi (RJK-xxx) + Tautan WhatsApp
                │
                ▼
[4] PEMERIKSAAN & PENANGANAN OLEH ADMIN INSTANSI
      ├── Admin Satpol PP -> dashboard-satpolpp.html (tujuan: Satpol PP / Keduanya)
      ├── Admin Dishub    -> dashboard-dishub.html   (tujuan: Dishub / Keduanya)
      └── Admin memeriksa lokasi, peta, foto bukti -> memilih Tahap Progres (1-5) + Catatan
                │
                ▼
[5] PELAPOR & PUBLIK MELIHAT PROGRES + ADMIN MEREKAP DATA
      ├── Pelapor memantau timeline 1-5 & riwayat log di dashboard.html
      ├── Publik mengecek status tiket (tanpa data pribadi pelapor) di index.html#status-laporan
      └── Admin menyusun Rekap Laporan (filter periode, CSV/Excel, Cetak PDF)
```

### 4.2 Penjelasan 5 Tahap Progres Pengaduan
Status laporan tidak boleh dimanipulasi seolah-olah sudah ditangani apabila belum dilakukan pemeriksaan nyata. Alur progres resmi terdiri dari:
1. **Tahap 1 — `Laporan diterima`**: Laporan berhasil masuk dan tercatat dengan nomor tiket di sistem.
2. **Tahap 2 — `Laporan diperiksa`**: Admin instansi memeriksa kelengkapan informasi lokasi, foto, dan kronologi.
3. **Tahap 3 — `Diteruskan ke instansi`**: Laporan disampaikan kepada unit/regu pelaksana terkait di lapangan.
4. **Tahap 4 — `Menunggu tindak lanjut`**: Menunggu informasi hasil pengecekan atau penindakan dari petugas lapangan.
5. **Tahap 5 — `Selesai ditindaklanjuti`**: Penanganan laporan di lapangan telah selesai dicatat oleh admin instansi.

---

## BAB V — PANDUAN PENGGUNAAN PER AKTOR

### 5.1 Panduan untuk Pengunjung Umum (Tanpa Login)
1. Buka halaman utama website (`index.html`).
2. **Mencari Kontak Instansi (`#direktori`)**:
   - Pilih filter **Instansi** (`Satpol PP` / `Dinas Perhubungan` / `Semua`), **Provinsi**, dan **Kabupaten/Kota**, atau langsung klik baris daerah pada tabel **Data Kontak Daerah & Sumber Resmi**.
   - Klik **Salin Nomor WhatsApp / Kontak** atau **Chat WA ↗** (jika tersedia nomor WhatsApp).
3. **Membaca Dasar Hukum (`#hukum`)**:
   - Gulir ke bagian **Informasi Hukum** untuk membaca ringkasan UU No. 22 Tahun 2009, PP No. 34 Tahun 2006, PP No. 79 Tahun 2013, serta tugas Satpol PP dan Dishub.
4. **Mengecek Status Tiket (`#status-laporan`)**:
   - Masukkan nomor tiket (contoh: `RJK-001`) pada kotak pencarian lalu klik **Cek Status** untuk melihat posisi tahapan pengaduan saat ini.

---

### 5.2 Panduan untuk Warga Pelapor
1. **Mendaftar Akun (`register.html`)**:
   - Klik tombol **Daftar** di kanan navbar, isi Nama Lengkap, Email, Password (perhatikan indikator kekuatan kata sandi), dan Ulangi Password.
2. **Masuk ke Akun (`login.html`)**:
   - Klik **Login** di kanan navbar. Masukkan Email dan Password.
   - Centang **Ingat saya** jika memakai perangkat pribadi agar tetap masuk, atau hapus centang di perangkat umum agar sesi otomatis berakhir saat browser ditutup.
3. **Mengirim Laporan Baru (`index.html#lapor`)**:
   - Setelah login, buka bagian **Lapor Trotoar**.
   - Pilih **Jenis Pelanggaran** (sistem otomatis memberi saran instansi tujuan yang sesuai, namun tetap dapat Anda ubah).
   - Isi **Provinsi & Kabupaten/Kota** (tersedia saran otomatis *datalist* maupun tombol 1-klik **Isi wilayah dari Direktori**).
   - Isi **Lokasi / Patokan Jalan** minimal 8 karakter. Perhatikan indikator hijau validasi real-time dan meteran **Kelengkapan Data Laporan (0%–100%)** di panel pratinjau.
   - Klik **Ambil Lokasi Saat Ini** (GPS) atau tempel tautan Google Maps—sistem akan memvalidasi format koordinat secara otomatis.
   - Unggah foto bukti jika ada (maks. 5 MB) dan lengkapi kronologi (bisa memakai tombol chip cepat).
   - Klik **Simpan & Kirim Laporan** untuk menyimpan ke database dan mendapatkan nomor tiket resmi (`RJK-xxx`). Anda juga dapat menekan tombol **Buka WhatsApp** untuk meneruskan teks laporan ke WhatsApp instansi.
4. **Memantau Laporan & Kembali ke Dashboard (`dashboard.html`)**:
   - Dari halaman utama (`index.html`), klik tombol **`← Dashboard`** atau **`Dashboard Saya`** di navbar (atau tombol **`← Kembali ke Dashboard Laporan`** di atas form laporan) untuk kembali ke dashboard pribadi Anda.
   - Di `dashboard.html`, gunakan kolom pencarian/filter untuk menyaring laporan Anda, lalu klik salah satu laporan untuk melihat detail, foto bukti, catatan petugas, progres tahap 1–5, serta riwayat log pembaruan.
5. **Mengubah Profil, Email, & Password (`akun.html`)**:
   - Klik **Pengaturan Akun** (atau **Akun**) di navbar `dashboard.html` untuk memperbarui nama, nomor HP/WA, kota domisili, alamat, email login, maupun kata sandi (dengan verifikasi kata sandi lama).

---

### 5.3 Panduan untuk Admin Instansi (Satpol PP & Dinas Perhubungan)
1. **Masuk ke Dashboard Instansi (`login.html`)**:
   - Masukkan email dan password resmi akun instansi pada form login tunggal. Sistem otomatis mengarahkan:
     - Akun Satpol PP → `dashboard-satpolpp.html`
     - Akun Dinas Perhubungan → `dashboard-dishub.html`
2. **Memeriksa & Memperbarui Progres Laporan**:
   - Gunakan filter pencarian (nomor tiket, nama jalan, nama pelapor), filter status progres, dan filter kategori fokus instansi.
   - Klik salah satu laporan di daftar antrean untuk membuka rincian lengkap pelapor (jenis pelanggaran, wilayah, lokasi, tautan Google Maps, kronologi, dan foto bukti).
   - Pada bagian **Pilih Progres Laporan**, klik salah satu dari **5 tombol tahap progres (`1` s.d. `5`)**.
   - Isi **Catatan Petugas untuk Pelapor** (bisa memilih templat cepat satu klik), lalu tekan **Simpan & Kabari Progres ke Pelapor**. Status terbaru dan riwayat log langsung tersimpan dan terlihat oleh pelapor.
3. **Menggunakan Tempat Rekap Laporan (`#recapSection`)**:
   - Gulir ke bagian **Rekap Laporan Masuk** di dashboard masing-masing instansi.
   - Pilih **Periode Rekap** (`Semua Waktu`, `Hari Ini`, `7 Hari Terakhir`, `30 Hari Terakhir`, `Bulan Ini`) dan **Kelompok Status** (`Semua Status`, `Belum Selesai`, `Selesai Ditindaklanjuti`).
   - Pantau 4 ringkasan metrik (**Total Direkap**, **Tingkat Penyelesaian %**, **Pelanggaran Terbanyak**, **Wilayah Terbanyak**), grafik distribusi status/jenis, dan tabel rekap interaktif (klik baris tabel untuk langsung membuka detail tiketnya).
   - Gunakan tombol ekspor sesuai kebutuhan laporan:
     - **Unduh CSV (Excel)** untuk mengolah data di Microsoft Excel / Google Sheets.
     - **Cetak / PDF** untuk mencetak laporan rekap yang bersih tanpa elemen tombol navigasi.
     - **Salin Ringkasan** untuk menyalin teks rekap laporan ke WhatsApp/dokumen.
4. **Menambah Kontak Resmi Direktori & Pengaturan Akun**:
   - Gunakan form **Tambah Kontak Resmi Daerah** di bagian bawah dashboard untuk menambah kontak Satpol PP/Dishub baru ke halaman publik.
   - Klik **Pengaturan Akun** (`akun.html`) di pojok kanan atas header untuk memperbarui data pos/wilayah tugas, email, atau kata sandi akun admin, dan klik **Keluar** setelah selesai bertugas.

---

## BAB VI — RINGKASAN ARSITEKTUR FILE PROYEK

| Nama File | Fungsi Utama |
| :--- | :--- |
| `index.html` | Halaman utama publik: Hero, Direktori Kontak, Tabel Daerah, Informasi Hukum, Form Laporan Warga (login gate, validasi real-time, smart input), dan Lacak Status Tiket. |
| `login.html` | Halaman masuk tunggal untuk seluruh aktor dengan fitur *Ingat Saya (Remember Me)* dan deteksi peran otomatis. |
| `register.html` | Halaman pendaftaran khusus warga **Pelapor** dengan validasi real-time dan indikator kekuatan password. |
| `dashboard.html` | Dashboard **Pelapor** untuk melihat ringkasan, memfilter laporan pribadi, memantau timeline tahap 1–5, dan membaca catatan petugas. |
| `dashboard-satpolpp.html` | Dashboard khusus **Admin Satpol PP** (tema Navy/Amber, master-detail inspeksi, tombol progres 1–5, rekap laporan, tambah kontak). |
| `dashboard-dishub.html` | Dashboard khusus **Admin Dinas Perhubungan** (tema Deep Teal/Emerald, tata letak khusus Dishub, tombol progres 1–5, rekap laporan, tambah kontak). |
| `akun.html` | Halaman **Pengaturan Akun** untuk seluruh aktor (ubah profil/data diri, email, dan kata sandi). |
| `css/style.css` | Stylesheet eksternal: desain responsif (HP, tablet, laptop, PC), style validasi input, animasi *Skeleton Screen*, dan layout cetak `@media print`. |
| `js/supabase-client.js` | Integrasi Supabase Live + fallback Demo Lokal, penyimpanan sesi *Remember Me*, serta helper validasi dan smart input. |
| `js/admin-dashboard.js` | Pengendali bersama dashboard Admin Satpol PP & Dishub (filter, inspeksi, pembaruan progres 1–5, log status, dan rekap CSV/cetak). |
| `supabase-schema.sql` | Struktur tabel PostgreSQL (`profiles`, `agency_contacts`, `reports`, `report_status_logs`), bucket foto bukti, fungsi RPC pelacakan publik, dan aturan keamanan RLS. |
| `supabase-seed-admins.sql` | Script SQL untuk menyiapkan akun awal Admin Satpol PP dan Admin Dishub di Supabase. |
| `supabase-fix-permissions.sql` | Script SQL pemberian hak akses (`GRANT`) schema, tabel, sequence, dan fungsi untuk role Supabase API. |
| `logo.jpg` | Logo resmi platform *Ruang Jalan Kita* untuk ikon title tab browser dan header seluruh halaman. |

---

## BAB VII — POIN PENTING SAAT PRESENTASI (FAKULTAS HUKUM)

Jika website ini dipresentasikan atau diuji di hadapan dosen/penguji Fakultas Hukum, poin utama yang dapat ditekankan adalah:
1. **Keselarasan Hukum & Teknologi (*Legal Tech*)**: Website menerjemahkan norma abstrak di **UU No. 22/2009**, **PP No. 34/2006**, dan **PP No. 79/2013** menjadi layanan publik yang konkret dan mudah dipakai warga awam.
2. **Pemisahan Kewenangan Instansi yang Jelas**: Masyarakat tidak lagi salah sasaran saat melapor—parkir liar diarahkan ke **Dishub**, lapak/penghalang trotoar diarahkan ke **Satpol PP**, dan kasus gabungan dapat ditujukan ke **Keduanya**.
3. **Akuntabilitas & Transparansi Proses Penegakan Hukum**: Adanya nomor tiket (`RJK-xxx`), riwayat log pembaruan berjenjang (Tahap 1–5), lampiran bukti foto/koordinat peta, serta fitur **Rekap Laporan (CSV/PDF)** mendukung asas keterbukaan dan dokumentasi penertiban yang objektif.
4. **Privasi & Keamanan Data**: Pelacakan tiket publik (`track_report_by_code`) hanya menampilkan informasi status dan jenis pelanggaran tanpa membocorkan data identitas pribadi pelapor ke publik, serta pendaftaran admin dibatasi agar tidak disalahgunakan pihak luar.
5. **Keterbukaan Penggunaan AI & Identitas Penyusun (`tentang-kami.html`)**: Halaman **Tentang Kami** memuat nama kelompok, daftar anggota beserta NPM (**Viona Valensia — 250516010**, **Nelly Melati Putri — 250516026**), penyusunan website berbasis **Google Sites** tanpa koding manual dengan bantuan alat AI (**Claude** dan **ChatGPT**), serta komitmen pemeriksaan ulang isi hukum dan etika digital.

---

## BAB VIII — OUTLINE VIDEO PROMOSI & TUTORIAL PENGGUNAAN (3–5 MENIT)

Sesuai ketentuan tugas UAS bagian 2, kelompok dapat menyusun satu video berdurasi **3–5 menit** dengan alur berikut:
1. **00:00 – 00:45 (Promosi Masalah & Tujuan):** Tampilkan situasi nyata trotoar di sekitar kampus/jalan yang dipakai parkir liar atau lapak, jelaskan siapa yang dirugikan (mahasiswa, pejalan kaki, penyandang disabilitas), dan perkenalkan **Ruang Jalan Kita** sebagai solusi.
2. **00:45 – 01:40 (Edukasi Hukum & Direktori Publik):** Tunjukkan `index.html` bagian **Permasalahan Hukum**, **Informasi Hukum** (UU 22/2009 Pasal 45/131/275, PP 34/2006 Pasal 34, PP 79/2013 Pasal 54), **Checklist & FAQ**, serta **Direktori Kontak Satpol PP & Dishub**.
3. **01:40 – 02:50 (Tutorial Pelapor):** Tunjukkan cara daftar (`register.html`), login (`login.html`), mengisi **Form Laporan** (`#lapor` lengkap dengan GPS & foto bukti), menerbitkan tiket `RJK-xxx`, lalu memantau statusnya di `dashboard.html` dan `#status-laporan`.
4. **02:50 – 04:00 (Tutorial Admin Satpol PP & Dishub + Rekap):** Login sebagai admin instansi, tunjukkan perbedaan tampilan `dashboard-satpolpp.html` & `dashboard-dishub.html`, klik salah satu dari **5 tahap progres** + simpan catatan, lalu tunjukkan **Rekap Laporan** (unduh CSV / Cetak PDF).
5. **04:00 – 04:30 (Penutup, Tentang Kami & Etika AI):** Buka halaman `tentang-kami.html`, perkenalkan anggota kelompok beserta NPM, sebutkan penggunaan AI secara terbuka, dan ajak audiens menjaga hak pejalan kaki.
