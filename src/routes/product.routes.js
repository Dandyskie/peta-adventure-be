// ============================================================
// Product Routes — URL Endpoint Definitions
// ============================================================
// Mendefinisikan URL endpoint untuk modul Product.
// Setiap route hanya mengarahkan ke fungsi controller,
// tidak ada logika di sini.
//
// Base path: /api/products (dimount di routes/index.js)
// ============================================================

const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// GET    /api/products          → Daftar semua produk
router.get('/', productController.getAll);

// GET    /api/products/:id      → Detail satu produk
router.get('/:id', productController.getById);

// POST   /api/products          → Tambah produk baru
router.post('/', productController.create);

// PUT    /api/products/:id      → Update produk
router.put('/:id', productController.update);

// DELETE /api/products/:id      → Hapus produk
router.delete('/:id', productController.remove);

module.exports = router;
