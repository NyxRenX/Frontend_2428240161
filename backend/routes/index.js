const express = require("express");
const controller = require("../controllers/motorcycleController");
const motorcycleRoutes = require("./motorcycleRoutes");
const { verifyToken, adminOnly } = require("../middlewares/auth");

const router = express.Router();

// Informasi API
router.get("/", controller.getInfo);

// Melihat daftar merek motor
router.get("/brands", controller.getBrands);

// Hanya admin yang dapat menambahkan merek motor
router.post("/brands", verifyToken, adminOnly, controller.createBrand);

// Rute data motor
router.use("/motorcycles", motorcycleRoutes);

module.exports = router;