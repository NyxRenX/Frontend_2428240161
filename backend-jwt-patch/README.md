# Patch backend JWT untuk API Tugas 3

Patch ini menambahkan register/login JWT pada API Tugas 3. Salin file sesuai struktur berikut ke folder backend `tugas-3-main`:

- `models/User.js` → `models/User.js`
- `middlewares/auth.js` → `middlewares/auth.js`
- `controllers/authController.js` → `controllers/authController.js`
- `routes/authRoutes.js` → `routes/authRoutes.js`

## 1. Instal dependensi
Di terminal folder backend:

```bash
npm install bcryptjs jsonwebtoken
```

## 2. Tambahkan ke `.env` backend

```env
JWT_SECRET=ganti_dengan_string_rahasia_panjang_minimal_32_karakter
ADMIN_EMAIL=admin@dealer.local
ADMIN_PASSWORD=Admin12345!
CORS_ORIGIN=http://localhost:5173
```

Jangan unggah `.env` ke GitHub.

## 3. Ubah server.js
Tambahkan import di bagian atas:

```js
const authRoutes = require('./routes/authRoutes');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
```

Ganti `app.use(cors());` dengan:

```js
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
```

Setelah `app.use('/', routes);` tambahkan:

```js
app.use('/auth', authRoutes);
```

Di dalam `startServer`, setelah `await mongoose.connect(...)`, tambahkan bootstrap admin:

```js
if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
  const exists = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() });
  if (!exists) {
    const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    await User.create({ nama: 'Administrator Dealer', email: process.env.ADMIN_EMAIL, password, role: 'admin', alamat: { kota: 'Palembang' } });
    console.log('Akun admin awal berhasil dibuat');
  }
}
```

## 4. Lindungi endpoint CRUD
Edit `routes/motorcycleRoutes.js` menjadi:

```js
const express = require('express');
const controller = require('../controllers/motorcycleController');
const { auth, adminOnly } = require('../middlewares/auth');
const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', auth, controller.create);
router.put('/:id', auth, controller.update);
router.delete('/:id', auth, adminOnly, controller.remove);
module.exports = router;
```

Pada `routes/index.js`, ubah POST brand menjadi admin-only:

```js
const { auth, adminOnly } = require('../middlewares/auth');
router.post('/brands', auth, adminOnly, controller.createBrand);
```

Hapus penggunaan `cekApiKey` pada route POST/PUT/DELETE motorcycle. GET tetap publik.

## 5. Catatan keamanan
Registrasi publik selalu membuat role `user`. Role admin hanya dibuat dari kredensial `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `.env` backend. Jangan menambahkan pilihan role admin pada form register.
