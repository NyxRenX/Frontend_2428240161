
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
const register = async (req, res) => {
  try {
    const { nama, name, email, password, alamat } = req.body;

    const namaPengguna = nama || name;

    if (!namaPengguna || !email || !password) {
      return res.status(400).json({
        message: 'Nama, email, dan password wajib diisi.'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password minimal 8 karakter.'
      });
    }

    const emailBersih = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: emailBersih
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email sudah terdaftar.'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nama: namaPengguna,
      email: emailBersih,
      password: hashedPassword,
      alamat: {
        jalan: alamat?.jalan || '',
        kota: alamat?.kota || '',
        provinsi: alamat?.provinsi || ''
      },
      role: 'user'
    });

    return res.status(201).json({
      message: 'Registrasi berhasil.',
      user: {
        id: user._id,
        nama: user.nama,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({
      message: 'Terjadi kesalahan saat registrasi.'
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email dan password wajib diisi.'
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Email atau password salah.'
      });
    }

    const passwordCocok = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordCocok) {
      return res.status(401).json({
        message: 'Email atau password salah.'
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.status(200).json({
      message: 'Login berhasil.',
      token,
      user: {
        id: user._id,
        nama: user.nama,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      message: 'Terjadi kesalahan saat login.'
    });
  }
};

module.exports = {
  register,
  login
};
