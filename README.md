# Smart Child — Website Publik Bimbingan Belajar

Website publik **Smart Child — Bimbingan Belajar** (PAUD, TK, dan SD kelas 1–6) yang dibangun menggunakan **Laravel 12 + React 19 + Inertia.js + Tailwind CSS v4 + MySQL**.

## Halaman Utama

1. **Beranda** (`/`) — Hero section, keunggulan, program PAUD/TK/SD, ringkasan 5 pengajar & jam mengajar, visi & misi, testimoni, CTA pendaftaran.
2. **Program Belajar** (`/program-belajar`) — Rincian kurikulum PAUD, TK, dan SD (kapasitas maks. 5 anak/sesi).
3. **Pengajar dan Jadwal** (`/pengajar`) — Profil 5 pengajar beserta matriks jadwal sore 60 menit:
   - **Bu Deasy**: 16.00–20.00 WIB
   - **Bu Ika**: 16.00–20.00 WIB
   - **Bu Sindy**: 16.00–20.00 WIB
   - **Bu Nisa**: 16.00–20.00 WIB
   - **Bu Silfi**: 18.00–20.00 WIB *(hanya dua slot terakhir)*
   - Pembagian sesi: `16.00–17.00`, `17.00–18.00`, `18.00–19.00`, `19.00–20.00` (maks. 5 anak per pengajar/sesi).
4. **Tentang Kami** (`/tentang-kami`) — Profil lembaga, visi, dan misi.
5. **Kontak** (`/kontak`) — Alamat, jam operasional, WhatsApp, dan email.
6. **Pendaftaran Siswa** (`/pendaftaran`) — Formulir pendaftaran publik terhubung dengan ketersediaan slot sesi (`GET /jadwal-tersedia`) dan validasi kapasitas backend (`status = pending`).

## Menjalankan Secara Lokal

```bash
composer install
npm install
npm run build
php artisan serve
```

## Pengujian

```bash
php artisan test
```
