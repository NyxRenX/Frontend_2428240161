# Patch backend Tugas 3 agar mendukung JWT

Backend awal pada ZIP Tugas 3 hanya memakai `x-api-key` untuk operasi tulis dan belum mempunyai login, user, JWT, maupun role. Frontend tidak dapat membuat JWT sendiri. Patch ini menambahkan autentikasi pada backend.

## Instalasi
1. Salin file `models/User.js`, `controllers/authController.js`, `middlewares/auth.js`, dan `routes/authRoutes.js` ke folder yang sesuai pada project API Tugas 3.
2. Ganti `server.js`, `routes/index.js`, dan `routes/motorcycleRoutes.js` dengan versi patch di folder ini.
3. Jalankan `npm install bcryptjs jsonwebtoken` pada project backend.
4. Tambahkan ke `.env` backend (jangan upload ke GitHub):
```env
JWT_SECRET=ganti_dengan_string_rahasia_panjang
JWT_EXPIRES_IN=1d
ADMIN_EMAIL=admin@dealer.local
ADMIN_PASSWORD=Admin12345!
```
5. Jalankan backend `npm run dev`.
6. Buat akun admin satu kali melalui `POST http://localhost:3000/auth/bootstrap-admin` dengan header `x-bootstrap-key` bernilai sama dengan `JWT_SECRET`. Endpoint hanya membuat admin jika belum ada admin dengan email itu. Hapus endpoint bootstrap dari routes setelah admin berhasil dibuat (atau minimal jangan publikasikan JWT_SECRET).
7. Daftar akun biasa dari halaman Register.

**Role:** register publik selalu membuat role `user`; role admin hanya dari bootstrap. Semua POST/PUT motor butuh JWT login. DELETE motor membutuhkan JWT role `admin`.

Catatan: API key Tugas 3 tidak lagi digunakan pada endpoint CRUD motor setelah route diganti. Simpan cadangan backend asli sebelum mengganti file.
