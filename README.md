# Portal TPA AN-NOOR — Frontend Starter

Starter frontend modular untuk proyek Portal TPA AN-NOOR.

## Status saat ini

Ini adalah **starter frontend / prototype**, belum merupakan sistem produksi. Halaman menggunakan data contoh dan belum menyimpan pendaftaran, mengautentikasi pengguna, atau memproses transaksi.

Yang sudah tersedia:
- Website publik: beranda, profil, program, kegiatan, layanan.
- Form PSB tiga langkah dengan validasi sisi browser dan rekomendasi awal kelas TK → Ibtida'.
- Login placeholder untuk Pengelola dan Wali Santri.
- Dashboard contoh Pengelola dan Wali Santri.
- Design tokens hijau-emas dan layout responsif untuk perangkat mobile.
- Supabase client opsional yang tetap `null` sampai environment variables disediakan.

## Persyaratan lokal

- Node.js **22.12+** (sesuai `engines` proyek dan kebutuhan Vite 8).
- Versi paket saat starter disusun: Vite 8.4.6, `@vitejs/plugin-react` 6.4.0, React 19.3.1, React Router DOM 7.18.8, TypeScript 7.1.2, Lucide React 1.96.0, dan Supabase JS 2.121.0. Periksa pembaruan keamanan sebelum produksi.
- npm.

## Menjalankan proyek

1. Ekstrak folder proyek.
2. Buka terminal pada folder `portal-tpa-annoor`.
3. Jalankan:

   ```bash
   npm install
   npm run dev
   ```

4. Buka alamat lokal yang muncul di terminal (umumnya `http://localhost:5173`).

Konfigurasi `public/_redirects` dan `public/_headers` disertakan untuk opsi deployment SPA ke Cloudflare Pages. Catatan: dokumentasi Cloudflare terbaru mengarahkan proyek React + Vite baru ke Cloudflare Workers; Pages tetap relevan untuk situs Pages yang sudah ada. Pilihan deployment final perlu ditinjau kembali saat konfigurasi domain. Hosting produksi tetap perlu peninjauan cache, CSP, dan header keamanan.

## Pemeriksaan sebelum build

```bash
npm run typecheck
npm run build
npm run preview
```

## Konfigurasi Supabase (belum diaktifkan)

1. Buat project Supabase setelah desain database dan kebijakan akses disetujui.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` dari project Supabase.
4. Restart dev server.

**Jangan pernah memasukkan `service_role` key atau secret key ke file frontend, GitHub, atau variabel yang diawali `VITE_`.**

Sebelum data asli digunakan, wajib dibuat dan diuji kebijakan Row Level Security (RLS), terutama relasi wali-santri, data anak, pembayaran, dokumen, dan catatan perkembangan.

## Mengganti aset sementara

- `public/assets/logo-konsep.png` — ganti dengan logo resmi TPA AN-NOOR setelah diunggah dan disetujui.
- `public/assets/ikon-konsep.png` — lembar referensi ikon, bukan paket ikon individual.

Logo sementara dipakai di komponen `src/components/Brand.tsx`. Foto kegiatan nantinya ditambahkan ke CMS/storage setelah izin publikasi dan aturan privasi dokumentasi ditetapkan.

## Struktur folder

```text
src/
  app/             routing dan komposisi aplikasi
  components/      komponen bersama
  lib/             integrasi layanan eksternal (Supabase)
  pages/           halaman berdasarkan fitur
  styles/          design tokens dan stylesheet global
  types/           tipe data TypeScript
public/assets/     aset statis/logo sementara
supabase/          tempat migrasi SQL setelah skema final disetujui
docs/              catatan implementasi
```

## Prinsip pengembangan

- Satu sumber data utama; tidak membuat database terpisah per portal.
- Hak akses wajib ditegakkan di server/database, bukan hanya dengan menyembunyikan menu.
- Akun wali hanya boleh melihat santri yang relasinya sudah diverifikasi.
- Pembayaran transfer harus diverifikasi Bendahara; status unggah bukti bukan berarti lunas.
- Nomor induk santri diterbitkan server setelah PSB lolos pemeriksaan dan pembayaran sesuai kebijakan.
- Data contoh di halaman demo tidak boleh dianggap sebagai data TPA yang sebenarnya.
