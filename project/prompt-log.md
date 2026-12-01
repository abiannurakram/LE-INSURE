# Prompt log

Catat setiap prompt penting ke agent: tanggal, siapa, agent yang dipakai, prompt, dan hasilnya.

| Tanggal | Anggota | Agent | Prompt (ringkas) | Hasil / file yang berubah |
|---|---|---|---|---|
| 25 Nov 2026 | Abian | Claude Code | Ubah prototipe `Le-Insure.html` (v29) menjadi Next.js: `globals.css`, `layout.tsx`, `page.tsx` | `app/globals.css`, `app/layout.tsx`, `app/page.tsx` (markup per bagian), `public/le-insure/app.js` (perilaku dari prototipe). `npm run build` lolos. |
| 25 Nov 2026 | Abian | Claude Code | Pastikan semua identitas merek di web mengikuti Brand Guideline v1.0 | Logo diganti artwork vektor resmi (Primary, Symbol Bar, Compact Mark, Reverse), warna di luar palet dipetakan ke palet, token light/dark sesuai tabel, skala tipografi, tombol 8 px, input 6 px, kartu 8 px dengan garis 1,5 px, chip status berikon, kaca hanya di nav/panel. File: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `public/le-insure/app.js`, `app/icon.svg` (baru), `app/favicon.ico` (dihapus). |
| 30 Nov 2026 | Abian | Claude Code | Backend belum jalan (unduhan jadi .txt); buat fitur berjalan + layout foto dokumen (KTP, KK, paspor, buku nikah, dll.) yang menolak dokumen lain | Tahap 1 disetujui: fondasi + LE-DOCS. `db/schema.prisma` (User, OtpCode, Document, DocumentShare) + migrasi `init_auth_docs`, `prisma.config.ts`, `shared/` (db, session JWT httpOnly, http), `modules/auth`, `modules/docs` (enkripsi AES-256-GCM, cek jenis berkas, OCR tesseract.js), `app/api/auth/*`, `app/api/docs/*`, `public/le-insure/app.js` tersambung ke API + layar unggah berbingkai, `globals.css`, `.env.example`, `npm run test`. Fitur lain masih simulasi. |
| 30 Nov 2026 | Abian | Claude Code | Perbaiki package.json karena deploy ke Vercel gagal | Penyebab: `postinstall` (`prisma generate`) gagal karena `prisma.config.ts` memakai `env("DATABASE_URL")` yang melempar error jika variabel belum diset. Diganti `process.env.DATABASE_URL ?? ""`. File: `prisma.config.ts`. |
| 30 Nov 2026 | Abian | Claude Code | Di Vercel registrasi dan buat akun gagal | Penyebab: SQLite (`db/dev.db`) tidak ada dan disk Vercel hanya-baca. Pindah ke Neon Postgres (`@prisma/adapter-pg`); migrasi SQLite diganti `init_postgres` (provider berubah); berkas LE-DOCS terenkripsi disimpan di kolom `Document.data`, maks 4 MB (batas body Vercel); cache OCR ke folder sementara; script `vercel-build` menjalankan `prisma migrate deploy`. File: `db/schema.prisma`, `db/migrations/`, `prisma.config.ts`, `shared/db.ts`, `modules/docs/{storage,service,check}.ts`, `modules/docs/check.test.mjs`, `modules/auth/service.ts`, `next.config.ts`, `package.json`, `public/le-insure/app.js`, `.env.example`, `README 2.md`. |
| 30 Nov 2026 | Abian | Claude Code | Deploy gagal di `npm run vercel-build` | Penyebab: `prisma migrate deploy` gagal karena Neon belum terhubung (`Connection url is empty`). `db/deploy.mjs` menjalankan migrasi hanya jika `DATABASE_URL` ada, jika tidak memberi peringatan. File: `db/deploy.mjs` (baru), `package.json`. |
| 30 Nov 2026 | Abian | Claude Code | Masukkan contoh kode Neon (form komentar) ke web | Halaman terpisah `/komentar` (bukan `app/page.tsx`, agar situs tidak tergantikan). `@neondatabase/serverless` 1.2.2; `sql(...)` diganti `sql.query(...)` (v1); input divalidasi. Tabel `comments` via model `Comment` + migrasi `add_comments`. File: `app/komentar/page.tsx` (baru), `db/schema.prisma`, `db/migrations/20261130150000_add_comments/`, `package.json`. |
| 30 Nov 2026 | Abian | Claude Code | Pasang OTP master `123456` untuk testing | `verifyOtp` menerima kode master hanya jika env `OTP_MASTER_CODE` diisi (tidak di-hardcode, agar bisa dimatikan tanpa ubah kode). File: `modules/auth/service.ts`, `.env.example`. Wajib dihapus dari Vercel sebelum pengguna sungguhan mendaftar. |
| 1 Des 2026 | Abian | Claude Code | Tampilkan kode OTP di layar registrasi (web masih percobaan) | Kode OTP kini tampil kecuali `OTP_PREVIEW="false"` (sebelumnya hanya jika `"true"`, dan variabel itu belum diisi di Vercel). File: `app/api/auth/register/route.ts`, `app/api/auth/otp/route.ts`, `.env.example`, `README 2.md`. |
| 1 Des 2026 | Abian | Claude Code | Verifikasi OTP di Vercel error "Something went wrong on our side" | Penyebab: `JWT_SECRET` belum diisi di Vercel. Verifikasi memanggil `startSession` yang butuh `JWT_SECRET` (minimal 32 karakter); tanpanya server error 500. Akun sudah terverifikasi sebelum error, jadi cukup login. Tidak ada perubahan kode; hanya variabel di Vercel + redeploy. Diuji ulang di localhost dengan `JWT_SECRET` kosong: verify dan login 500. |
| 1 Des 2026 | Abian | Claude Code | Hapus semua kode Neon, kembali ke setingan awal | Dipilih: kembali ke SQLite, backend tetap. Dihapus: `app/komentar/`, model `Comment`, `@prisma/adapter-pg`, `db/deploy.mjs`, script `vercel-build`, migrasi Postgres (diganti `init_sqlite` karena provider berubah). Dikembalikan: `@prisma/adapter-better-sqlite3`. Dipertahankan: OTP master, kode OTP di layar, berkas LE-DOCS terenkripsi di database. `db/dev.db` lama disimpan sebagai `db/dev-sebelum-neon.db` (diabaikan Git). File: `db/schema.prisma`, `db/migrations/`, `shared/db.ts`, `prisma.config.ts`, `next.config.ts`, `package.json`, `.env.example`, `README 2.md`. |

## Contoh prompt fitur pertama

```
Kerjakan fitur register Le-Insure.
Baca product/_general/ dan product/auth/
(us1, uf1, wf1, mo1, dt1-register).
Atur sendiri db/schema.prisma: normalisasi
tabel dari dt1-register.md, lalu migrasi.
Tulis kode di modules/auth/ sesuai wireframe.
Kata sandi di-hash (bcrypt), validasi Zod.
OTP: tampilkan di konsol dulu (simulasi).
```
