// ============================================================
// Route Aggregator — Central Route Registry
// ============================================================
// Menggabungkan semua route modul dan endpoint utilitas
// (seperti health check) ke satu tempat. File ini dimount
// di app.js dengan prefix /api.
//
// Tambahkan route modul baru di sini saat project berkembang.
// ============================================================

const express = require('express');
const router = express.Router();

// Import route modules
const productRoutes = require('./product.routes');

// Health Check — verifikasi server berjalan dan database terhubung
router.get('/health', async (req, res) => {
  try {
    const prisma = require('../config/database');
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      success: true,
      message: 'Server is running',
      data: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        database: 'connected'
      }
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Server is running but database is not connected',
      data: {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        database: 'disconnected'
      }
    });
  }
});

// Mount route modules
router.use('/products', productRoutes);

module.exports = router;
