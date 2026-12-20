const express = require("express");
const controller = require("../controllers/motorcycleController");
const { verifyToken, adminOnly } = require("../middlewares/auth");

const router = express.Router();

// Semua pengguna dapat melihat data motor
router.get("/", controller.getAll);
router.get("/:id", controller.getById);

// Pengguna yang sudah login dapat menambah dan mengubah data motor
router.post("/", verifyToken, controller.create);
router.put("/:id", verifyToken, controller.update);

// Hanya admin yang dapat menghapus data motor
router.delete("/:id", verifyToken, adminOnly, controller.remove);

module.exports = router;