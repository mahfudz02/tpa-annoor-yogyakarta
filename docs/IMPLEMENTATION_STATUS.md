# Catatan Implementasi — Portal TPA AN-NOOR

## Status artefak

| Area | Status |
|---|---|
| Website publik | Kerangka frontend tersedia |
| PSB mandiri | Form demo/validasi browser; belum menyimpan data |
| Login pengelola | Placeholder; belum ada autentikasi |
| Login wali | Placeholder; belum ada autentikasi |
| Dashboard pengelola | Data simulasi |
| Dashboard wali | Data simulasi |
| Supabase client | Adapter disiapkan, belum dikonfigurasi |
| Database / migrasi SQL | Menunggu konfirmasi kebijakan bisnis dan skema final |
| Notifikasi WhatsApp/email | Belum diintegrasikan |
| Pembayaran online | Tidak termasuk implementasi saat ini |
| Hosting/domain | Belum dikonfigurasi |

## Keputusan yang masih terbuka sebelum backend

1. Apakah SPP bulan pertama dibayar bersamaan dengan biaya PSB Rp50.000.
2. Makna/manfaat perbedaan pilihan SPP Rp20.000 dan Rp30.000.
3. Jatuh tempo, denda (jika ada), dispensasi, dan mekanisme tunggakan.
4. Detail persyaratan dokumen PSB dan aturan penempatan semua jenjang.
5. Format NIS serta aturan unik dan penerbitannya.
6. Persetujuan konten publik dan izin dokumentasi foto anak.
7. Alur aktivasi akun wali (tautan, OTP, atau undangan manual) dan proses pemulihan akun.
8. Persetujuan akhir skema database dan RLS.

## Keamanan

Jangan mengimpor data santri asli ke demo. Jangan menyimpan password sendiri. Gunakan Supabase Auth atau penyedia identitas yang dipilih, pakai RLS untuk semua tabel privat, dan gunakan Edge Function/server untuk operasi istimewa seperti penerbitan NIS, verifikasi peran, dan proses sensitif.
