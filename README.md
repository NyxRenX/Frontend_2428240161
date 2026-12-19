# 2428240161-frontend — PAW II Kuis 2, Kuis 3, Tugas 4

Frontend React + Vite untuk API Tugas 3 bertopik data sepeda motor (Dealer Motor). NPM ditampilkan di header konten setiap halaman.

## Fitur sesuai instruksi

### Kuis 2 — Build Tools (Vite)
- Proyek React menggunakan Vite dan `vite.config.js`.
- Routing menggunakan React Router.
- Konfigurasi API melalui `.env` (`VITE_API_URL`).
- Katalog mengambil data `/motorcycles` dan `/brands` dari API Tugas 3.
- Filter model/merek/rentang harga, pagination, sorting.

### Kuis 3 — Form & Validasi
- Form register dengan validasi nama, email, password, konfirmasi password, dan kota.
- Controlled form menggunakan React state.
- Nested state `alamat.kota`, `alamat.jalan`, `alamat.provinsi`.
- Form motor dengan validasi HTML dan state `spesifikasi.kapasitasCc`.

### Tugas 4 — Axios & JWT
- Axios instance dengan base URL dari `.env` dan interceptor Bearer token.
- Login, simpan token di localStorage, logout.
- Halaman dashboard dilindungi route.
- CRUD motor: create, read, update, delete. Penghapusan hanya ditampilkan untuk admin dan diverifikasi backend.

## Prasyarat
- Node.js 20.19+ atau 22.12+ (disarankan versi LTS).
- MongoDB lokal aktif.
- Backend Tugas 3 tersedia pada port 3000.

## Menjalankan backend
1. Ekstrak proyek Tugas 3.
2. Pastikan `.env` backend berisi `PORT=3000`, `MONGODB_URI=...`, `NPM=2428240161`, `CORS_ORIGIN=http://localhost:5173`, `JWT_SECRET=...`, `ADMIN_EMAIL=admin@dealer.local`, `ADMIN_PASSWORD=Admin12345!`.
3. Terapkan patch pada folder `backend-jwt-patch/README.md`.
4. Jalankan `npm install` lalu `npm run dev`.

Akun admin awal (ubah password sebelum penggunaan nyata): `admin@dealer.local` / `Admin12345!`.

## Menjalankan frontend
```bash
npm install
```
Salin `.env.example` menjadi `.env`, lalu:
```env
VITE_API_URL=http://localhost:3000
VITE_NPM=2428240161
```
Kemudian jalankan:
```bash
npm run dev
```
Buka `http://localhost:5173`.

## Build
```bash
npm run build
npm run preview
```

## Bukti screenshot yang perlu diambil sendiri
1. Beranda dan NPM terlihat.
2. Katalog data motor dari API.
3. Filter/pencarian/pagination/sorting.
4. Form register dan contoh validasi yang gagal.
5. Registrasi berhasil.
6. Login berhasil dan dashboard terproteksi.
7. Tambah motor dan hasilnya di daftar.
8. Edit motor dan hasil perubahan.
9. Login sebagai user lalu uji DELETE melalui DevTools/Postman: backend harus memberi 403.
10. Login sebagai admin lalu hapus motor: berhasil.

Jangan membuat screenshot palsu. Pastikan NPM 2428240161 terlihat pada semua screenshot browser. Jangan commit `node_modules`, `dist`, atau `.env`.

## Endpoint API yang dipakai
- `GET /brands`
- `GET /motorcycles`
- `POST /auth/register`
- `POST /auth/login`
- `POST /motorcycles` (JWT)
- `PUT /motorcycles/:id` (JWT)
- `DELETE /motorcycles/:id` (JWT admin)
