# Moodchi

![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.13-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=061A2B)
![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-003B57?logo=sqlite&logoColor=white)

Moodchi adalah aplikasi web self-care yang menggabungkan to-do harian, daily quiz, mood check-in, dan virtual pet. Semua data disimpan secara lokal menggunakan SQLite, lalu disajikan lewat server Express.

## Fitur

- **Virtual pet** dengan beberapa jenis: kucing, anjing, hamster, dan gecko.
- **Mood harian** dengan rekomendasi aktivitas dan pengaruh terhadap kondisi pet.
- **To-do harian** dengan hadiah poin dan batas tugas berpoin.
- **Daily quiz** dengan bank soal 100+ pertanyaan, hadiah poin, dan streak.
- **Badge** Wood, Bronze, Silver, Gold, Platinum, dan Diamond.
- **Toko aksesori** dengan kombinasi headwear, facewear, neckwear, dan backwear.
- **Pemakaian dan pelepasan aksesori** tanpa mengganggu slot lain.
- **Pertemanan**, notifikasi, bantuan revive pet beku, dan fitur darurat.
- **Profil pengguna** dengan foto, verifikasi sandi, dan pengaturan akun.
- **Responsive mobile**, dukungan reduced motion, dan animasi interaktif.

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Frontend | React 18, Vite 6, Tailwind CSS 4 |
| Backend | Express 4, Node.js |
| Database | SQLite melalui `node:sqlite` |
| Autentikasi | Token acak dan hash scrypt |
| Testing | `node:test` dan Chrome DevTools Protocol |

## Kebutuhan

- Node.js **22.13+**
- npm
- Chrome atau Chromium (hanya untuk E2E test)

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env
```

Buka `.env`, sesuaikan nilainya, lalu jalankan:

```bash
npm run dev
```

Aplikasi tersedia di:

```text
http://localhost:3001
```

Untuk mengakses dari HP di WiFi yang sama, gunakan `http://IP-laptop:3001`.

Database `moodchi.db` dibuat otomatis saat server pertama kali berjalan. File `.env` dan database lokal tidak ikut Git.

## Environment Variables

Salin `.env.example` menjadi `.env`. Jangan commit file `.env`.

| Variable | Wajib | Default | Keterangan |
| --- | --- | --- | --- |
| `PORT` | Tidak | `3001` | Port server lokal |
| `DB_PATH` | Tidak | `moodchi.db` | Lokasi file SQLite |
| `DEMO_NAME` | Tidak | `Demo Moodchi` | Nama akun demo |
| `DEMO_EMAIL` | Ya, untuk seed | - | Email akun demo |
| `DEMO_PASSWORD` | Ya, untuk seed | - | Sandi akun demo, gunakan yang kuat |
| `DEMO_CODE` | Tidak | `DEMO01` | Kode undangan akun demo |

## Akun Demo

Jalankan seeder:

```bash
npm run seed
```

Seeder menggunakan `DEMO_EMAIL` dan `DEMO_PASSWORD` dari `.env`. Akun demo memiliki semua item toko dan saldo poin besar.

Jangan gunakan akun demo dengan sandi lemah di production.

## Scripts

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Build frontend lalu jalankan server |
| `npm run build` | Build frontend ke folder `dist/` |
| `npm start` | Jalankan server production |
| `npm run seed` | Buat atau reset akun demo |
| `npm test` | Build, unit/API test, dan E2E test |
| `npm run test:unit` | Jalankan unit test |
| `npm run test:api` | Jalankan API test |
| `npm run test:e2e` | Build lalu jalankan E2E test |

Test menggunakan database sementara dan tidak mengubah `moodchi.db` lokal.

## Struktur Proyek

```text
.
├── public/              # Aset SVG badge dan aksesori
├── src/
│   ├── components/      # Komponen React
│   ├── pages/           # Halaman aplikasi
│   ├── lib/             # Helper frontend
│   ├── constants.js     # Data aksesori, badge, dan konstanta
│   ├── petArt.js        # SVG karakter pet
│   └── main.jsx
├── tests/               # Unit, API, dan E2E test
├── seed-quiz.js         # Bank soal + seeder quiz (idempotent)
├── seed.js              # Seeder akun demo
├── server.js            # Server Express dan API
├── .env.example         # Template environment variables
├── .gitignore
└── package.json
```

## Deployment ke Railway

Karena aplikasi memakai SQLite, Railway **wajib memakai Volume** agar database tidak hilang setiap deploy.

1. Push repository ke GitHub.
2. Di Railway, buat **New Project** lalu pilih **Deploy from GitHub repo**.
3. Atur build command:

   ```text
   npm ci && npm run build
   ```

4. Atur start command:

   ```text
   npm start
   ```

   `npm start` otomatis menjalankan `node seed-quiz.js` dulu (idempotent) lalu start server, jadi bank quiz terisi di volume.

5. Tambahkan **Volume** dengan mount path:

   ```text
   /data
   ```

6. Tambahkan environment variables:

   ```env
   DB_PATH=/data/moodchi.db
   NODE_ENV=production
   DEMO_EMAIL=demo@moodchi.app
   DEMO_PASSWORD=sandi-demo-yang-kuat
   DEMO_CODE=DEMO01
   ```

7. (Opsional) Seed akun demo sekali lewat Railway service shell:

   ```bash
   npm run seed
   ```

8. Generate domain di **Settings → Networking**.
9. Pastikan service hanya memakai **1 replica** karena SQLite dan volume tidak mendukung scaling horizontal.

Jangan mengatur `PORT` secara manual. Railway menyediakannya otomatis dan server membaca `process.env.PORT`.

Vercel dan Netlify tidak disarankan untuk konfigurasi saat ini karena SQLite membutuhkan filesystem persisten.

## Keamanan

- File `.env` dan `moodchi.db` sudah masuk `.gitignore`.
- Sandi disimpan sebagai hash scrypt dengan salt acak.
- Token sesi dibuat menggunakan `crypto.randomBytes`.
- Gunakan `DEMO_PASSWORD` yang kuat atau lewati seeding demo di production.
- Backup file SQLite secara rutin. Volume bukan pengganti backup.

## Catatan Teknis

- Frontend di-build ke `dist/` dan disajikan oleh Express.
- Foto profil disimpan sebagai data URL di SQLite.
- Aturan poin dan badge berada di `server.js`.
- Bank soal quiz berada di `quizBank.js`.
- Pengujian E2E membutuhkan Chrome atau Chromium yang terpasang.
