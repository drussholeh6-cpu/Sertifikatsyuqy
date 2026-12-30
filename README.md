# E-Sertifikat SYAUQY XVII (React + Vite + Google Apps Script)

Urutan: **Google Drive → Apps Script → GitHub → Vercel**. Semua akunnya gratis.

## 1. Siapkan folder sertifikat di Google Drive
1. Buat folder baru, misalnya `Sertifikat SYAUQY XVII`.
2. Upload sertifikat (PDF/PNG/JPG, maks 10 MB). **Nama file = nama peserta**, contoh
   `Ahmad Fulan.pdf` atau `Sertifikat - Ahmad Fulan.pdf`.
3. Taruh file langsung di folder itu, jangan di subfolder. Folder tidak perlu dibagikan publik.
4. Buka foldernya, salin ID di URL: `drive.google.com/drive/folders/`**`INI_ID_NYA`**

## 2. Pasang Apps Script (backend)
1. Buka https://script.google.com > **Project baru**.
2. Hapus isi `Code.gs`, tempel seluruh isi file `apps-script/Code.gs`, lalu Simpan.
3. Ikon gerigi (**Setelan project**) > **Properti skrip** > tambah properti
   `FOLDER_ID` dengan nilai ID folder tadi.
4. Kembali ke editor, pilih fungsi `cekSetup` > **Jalankan** > izinkan akses.
   Kalau muncul "Google belum memverifikasi aplikasi ini": **Lanjutan** > **Buka (nama project)**.
   Ini skrip milikmu sendiri. Log harus menampilkan jumlah dan nama sertifikat.
5. **Deploy** > **Deployment baru** > jenis **Aplikasi web**.
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
6. Salin URL yang berakhiran `/exec`.

Cek cepat: buka `URL_EXEC?q=ahm` di browser. Harus muncul `{"ok":true,"results":[...]}`.

## 3. Upload ke GitHub
1. Ekstrak ZIP. Buat akun di https://github.com, lalu **New repository**.
2. Klik **uploading an existing file**, lalu seret **isi** folder `Sertifikat-SYAUQY-XVII`
   (bukan foldernya). `package.json` harus berada di halaman depan repository.
3. **Commit changes**.

## 4. Deploy ke Vercel
1. Buka https://vercel.com > daftar/masuk dengan **GitHub**.
2. **Add New** > **Project** > **Import** repository tadi.
3. Framework Preset otomatis **Vite** (build `npm run build`, output `dist`).
4. Buka **Environment Variables**, isi:

| Name | Value |
|---|---|
| `VITE_API_URL` | URL `/exec` dari langkah 2 |
| `VITE_EMAIL` | email panitia (opsional) |

5. **Deploy**. Website aktif di `https://nama-project.vercel.app`.

Kalau variabel diubah setelah deploy: **Deployments** > titik tiga > **Redeploy**.

## Mengubah sesuatu
| Yang diubah | Caranya |
|---|---|
| Tambah sertifikat | Upload ke folder Drive, terbaca paling lambat 5 menit |
| `apps-script/Code.gs` | Deploy > Kelola deployment > Edit > Versi: **Versi baru** |
| Nama acara, tema, tanggal, Instagram | `src/config.js` |
| Warna dan tata letak | `src/styles.css` |
| Logo dan ornamen | ganti file di `public/` dengan nama yang sama |

Edit file di GitHub langsung membuat Vercel deploy ulang.

## Mode demo
Kalau `VITE_API_URL` kosong, website menampilkan label "Mode demo", hanya berisi nama contoh
(ketik `contoh`), dan sertifikatnya dibuat otomatis. `VITE_TANGGAL`, `VITE_PENANDATANGAN`, dan
`VITE_JABATAN` hanya dipakai di sertifikat contoh ini. Sertifikat asli diambil dari Drive.

## Coba di komputer (opsional, Node.js 22.13+)
    npm install
    npm run dev

## Sebelum dibagikan ke peserta
- [ ] Label "Mode demo" sudah hilang.
- [ ] Email dan akun Instagram di footer benar.
- [ ] Coba cari, Lihat, dan Unduh dari HP.

## Privasi
Tanpa login, siapa pun yang tahu nama peserta bisa mengunduh sertifikatnya.
Jangan cantumkan data sensitif (NIM, nomor HP) di sertifikat.
