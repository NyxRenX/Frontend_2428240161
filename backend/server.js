
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const routes = require("./routes");
const authRoutes = require("./routes/authRoutes");
const logger = require("./middlewares/logger");
const { errorHandler, notFound } = require("./middlewares/errorHandler");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ]
}));

app.use(express.json());
app.use(logger);

// Route autentikasi JWT
app.use("/auth", authRoutes);

// Route API Tugas 3
app.use("/", routes);

app.use(notFound);
app.use(errorHandler);

async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD belum diatur di .env");
  }

  const existingAdmin = await User.findOne({
    email: email.toLowerCase().trim()
  });

  if (existingAdmin) {
    console.log("Akun admin sudah tersedia");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    nama: "Administrator Dealer",
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role: "admin"
  });

  console.log("Akun admin berhasil dibuat");
}

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI belum diatur pada file .env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET belum diatur pada file .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB berhasil terhubung");

    await ensureAdmin();

    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
      console.log("Route Register: POST /auth/register");
      console.log("Route Login: POST /auth/login");
    });
  } catch (error) {
    console.error("Gagal menjalankan server:", error.message);
    process.exit(1);
  }
}

if (require.main === module) startServer();

module.exports = app;
