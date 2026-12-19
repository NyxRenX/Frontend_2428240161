# 2428240161-frontend — Kuis 2, Kuis 3, Tugas 4 PAW II

Frontend React untuk API Tugas 3 (Dealer Motor / Motorcycles) milik NPM 2428240161.

## Prasyarat
- Node.js dan npm
- API Tugas 3 berjalan pada `http://localhost:3000`
- MongoDB aktif

## Menjalankan frontend
1. Ekstrak folder ini dan buka terminal pada folder `2428240161-frontend`.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env` (PowerShell: `Copy-Item .env.example .env`).
4. Pastikan `.env` berisi `VITE_API_URL=http://localhost:3000` dan `VITE_NPM=2428240161`.
5. Jalankan `npm run dev` dan buka `http://localhost:5173`.
6. Untuk memastikan build: `npm run build`.

## Keterkaitan tugas
- **Kuis 2:** Vite, React, konfigurasi `vite.config.js`, `.env`, React Router, Axios instance, daftar motor dan brand dari API.
- **Kuis 3:** Form register dengan validasi client-side; objek alamat bersarang (`alamat.kota`); form motor dengan validasi dan spesifikasi bersarang (`spesifikasi.kapasitasCc`, `transmisi`, `bahanBakar`).
- **Tugas 4:** Axios interceptor mengirim `Authorization: Bearer <token>`, login, simpan JWT di localStorage, halaman terlindungi, tambah/ubah/hapus. Tombol hapus hanya tampil untuk role admin.

## PENTING: penyesuaian API untuk JWT
API Tugas 3 asli yang disertakan dosen belum memiliki endpoint `/auth/login`, `/auth/register`, JWT, dan role. Agar login dan CRUD aman berjalan, terapkan patch backend di folder `backend-jwt-patch` pada project API Tugas 3. Ikuti `backend-jwt-patch/README.md`. Jangan mengira login berhasil sebelum backend patch dipasang dan diuji.

## Akun admin
Admin dibuat lewat endpoint bootstrap satu kali yang dijelaskan pada README patch. Atur `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `JWT_SECRET` pada `.env` backend. Jangan commit `.env`.

## Endpoint yang dipakai frontend
- `GET /motorcycles`, `GET /motorcycles/:id`
- `GET /brands`
- `POST /auth/register`, `POST /auth/login`
- `POST /motorcycles`, `PUT /motorcycles/:id`, `DELETE /motorcycles/:id` (JWT)

## Screenshot penilaian
Ambil screenshot asli di browser setelah menjalankan aplikasi. Pastikan label **NPM: 2428240161** terlihat pada setiap screenshot. Ambil: beranda + data API, filter, register (validasi), login, halaman protected saat logout/login, tambah motor, edit motor, hapus sebagai admin, dan penolakan hapus sebagai user. Screenshot tidak disertakan sebagai bukti palsu; hasilnya harus berasal dari praktik di laptop sendiri.

## GitHub
Buat repository bernama `2428240161-frontend`, lalu:
```bash
git init
git add .
git commit -m "Kuis 2, Kuis 3, Tugas 4 PAW II"
git branch -M main
git remote add origin https://github.com/USERNAME/2428240161-frontend.git
git push -u origin main
```
Pastikan `.env`, `node_modules`, dan `dist` tidak ikut terunggah.
