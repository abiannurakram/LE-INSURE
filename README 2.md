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
3. Salin `.env.example` ke `.env`.
4. Kerjakan satu fitur per prompt. Contoh prompt ada di `project/prompt-log.md`.

## Menjalankan aplikasi (backend: login + LE-DOCS)

1. `npm install` (otomatis menjalankan `prisma generate`).
2. Salin `.env.example` menjadi `.env`, lalu isi `JWT_SECRET` dan `DOCS_ENC_KEY` (perintah pembuatnya ada di file tersebut).
3. `npx prisma migrate dev` untuk membuat database SQLite di `db/dev.db`.
4. `npm run dev`, lalu buka http://localhost:3000.
5. `npm run test` menjalankan uji unit LE-DOCS.

Catatan:
- Selama vendor OTP belum dipilih, kode OTP selalu tampil di layar registrasi (matikan dengan `OTP_PREVIEW="false"`). `OTP_PREVIEW="true"` juga menulisnya ke log server. `OTP_MASTER_CODE` (misalnya `123456`) memverifikasi akun apa pun selama testing.
- Berkas LE-DOCS disimpan terenkripsi (AES-256-GCM) di database, maksimal 4 MB per berkas. Data bahasa OCR diunduh sekali ke folder sementara saat foto dokumen pertama diperiksa (butuh internet).
- Kamera untuk foto dokumen hanya berjalan di `localhost` atau HTTPS (aturan browser).
- Fitur selain login dan LE-DOCS masih simulasi di browser.

## Catatan Vercel

Database SQLite hanya berjalan di komputer sendiri. Di Vercel, tampilan web berjalan, tetapi registrasi, login, dan LE-DOCS tidak bisa menyimpan data, karena Vercel tidak menyediakan disk yang bisa ditulis. Untuk itu nanti perlu database online.
