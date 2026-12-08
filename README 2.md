# Le-Insure

**Digital Protection for Your Rights & Legacy**

Repositori proyek Le-Insure, Kelompok 4 KIKD 2026 (Abian Nurakram Suwasono; Dzamar Widianto; Erlangga Wirapati Chandranaya; Silvia Dara Santi; Wira Jati Susanto).

Struktur mengikuti materi Vibe Coding Bagian 2: dokumen di `product/`, kode di `modules/`, dengan nama folder fitur yang sama.

```
le-insure/
├── CLAUDE.md          pintu masuk Claude Code (mengimpor AGENTS.md)
├── GEMINI.md          pintu masuk Antigravity / Gemini CLI
├── AGENTS.md          aturan untuk semua agent
├── product/           dokumen: apa yang dibangun
│   ├── _general/      prd.md, brand-guideline.md, tech-stack.md
│   └── <fitur>/       us, uf, wf, mo, dt per fitur (16 fitur)
├── modules/<fitur>/   kode, satu folder per fitur (masih kosong)
├── db/                schema.prisma dan migrasi (belum ada)
├── shared/            komponen bersama + logo SVG
└── project/           status.md, prompt-log.md
```

## Mulai

1. Baca `project/status.md`. Lingkup MVP belum ditetapkan.
2. Setelah lingkup disepakati, buat aplikasi Next.js di folder ini (lihat `product/_general/tech-stack.md`).
3. Siapkan `.env` dan database (lihat "Menjalankan aplikasi").
4. Kerjakan satu fitur per prompt. Contoh prompt ada di `project/prompt-log.md`.

## Menjalankan aplikasi

Data disimpan di Postgres (Neon di Vercel). Lokal:

1. Salin `.env.example` menjadi `.env`, lalu isi `JWT_SECRET` dan `DOCS_ENC_KEY` (perintah pembuatnya ada di file itu).
2. Isi `DATABASE_URL`: URL Neon (Neon > Connection string), atau jalankan `npx prisma dev` untuk Postgres lokal dan salin URL yang dicetaknya.
3. `npm install`, lalu `npx prisma migrate deploy` (membuat tabel), lalu `npm run dev`, dan buka http://localhost:3000.
4. `npm run test` menjalankan uji unit (cek jenis berkas, pembacaan kolom OCR, enkripsi).

Deploy ke Vercel dengan Neon:

1. Vercel > proyek > **Storage** > Connect Database > **Neon** (buat baru atau pilih yang sudah ada), centang Production dan Preview. Ini mengisi `DATABASE_URL` dan `DATABASE_URL_UNPOOLED`.
2. Vercel > Settings > **Environment Variables**, untuk Production: `JWT_SECRET` dan `DOCS_ENC_KEY` (32 byte base64), `OTP_MASTER_CODE` = `123456` selama masa percobaan (hapus sebelum pengguna sungguhan mendaftar).
3. Deployments > ⋯ > **Redeploy**. Script `vercel-build` menjalankan `prisma migrate deploy`, jadi tabel dibuat otomatis.

Cara kerja data:
- `app/api/*` adalah backend; `shared/api-client.ts` memasangnya sebagai `window.leDB` untuk `public/le-insure/app.js`.
- Tabel: `User`, `OtpCode`, `Document`, `DocumentShare`, `Dashboard` (kasus, laporan triage, booking advokat, pengaturan per akun). Skema: `db/schema.prisma`.
- Kata sandi dan OTP hanya disimpan sebagai hash bcrypt. Kode OTP tampil di layar registrasi (tidak ada pengirim email/SMS).
- Berkas LE-DOCS disimpan terenkripsi AES-256-GCM di database, maksimal 4 MB (batas body Vercel).
- OCR (tesseract.js): foto dokumen dibaca di server. Foto yang bukan dokumen yang dipilih ditolak. Kolom yang terbaca (mis. NIK, Nama) disimpan terenkripsi dan ditampilkan lewat tombol "Data OCR" di LE-DOCS.

Batasan (versi demo):
- OCR mencocokkan kata kunci dan membaca baris "Label : nilai". Ini tidak membuktikan dokumen asli dan bisa salah baca; untuk e-KYC sungguhan pakai vendor (status.md).
- Unggahan foto pertama setelah server dingin lebih lama karena data bahasa OCR diunduh dulu.
- Kamera untuk foto dokumen hanya berjalan di `localhost` atau HTTPS (aturan browser).
