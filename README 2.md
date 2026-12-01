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
3. Tidak ada `.env` yang perlu disiapkan: data disimpan di peramban (lihat "Menjalankan aplikasi").
4. Kerjakan satu fitur per prompt. Contoh prompt ada di `project/prompt-log.md`.

## Menjalankan aplikasi

1. `npm install`, lalu `npm run dev`, dan buka http://localhost:3000. Tidak perlu database atau file `.env`.
2. `npm run build` membuat versi produksi; semua halaman statis, jadi bisa langsung di-deploy ke Vercel.
3. `npm run test` menjalankan uji unit penyimpanan (`shared/local-db.test.mjs`).

Cara kerja data (tanpa server):
- `shared/local-db.ts` menyimpan akun, sesi, dan data dashboard per akun (kasus, laporan triage, booking advokat, pengaturan) di `localStorage` dengan kunci `le_insure_db`. Saat pertama dibuka, data contoh (advokat mitra, kategori Legal Triage) diisi otomatis.
- Berkas LE-DOCS disimpan di IndexedDB peramban (`le_insure_files`), maksimal 15 MB per berkas. Unduhan memberi berkas aslinya.
- Kata sandi dan kode OTP hanya disimpan sebagai hash. Kode OTP tampil di layar registrasi; `123456` juga diterima selama masa percobaan.

Batasan (versi demo):
- Data hanya ada di peramban yang dipakai. Peramban atau perangkat lain tidak melihat akun yang sama, dan menghapus data situs menghapus semuanya.
- Data bisa dibaca lewat DevTools di komputer yang sama, dan berkas LE-DOCS tidak dienkripsi. Sebelum dipakai pengguna sungguhan, pindahkan ke backend dengan penyimpanan terenkripsi (AGENTS.md, UU PDP).
- Foto dokumen memakai bingkai sesuai bentuk dokumen, tetapi isinya tidak diperiksa.
- Kamera untuk foto dokumen hanya berjalan di `localhost` atau HTTPS (aturan browser).
