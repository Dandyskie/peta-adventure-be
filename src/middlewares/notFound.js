// ============================================================
// Not Found Middleware — 404 Catch-All
// ============================================================
// Menangkap request ke route yang tidak terdaftar dan
// mengembalikan response 404 yang informatif.
// ============================================================

const { sendError } = require('../utils/response');

const notFound = (req, res) => {
  sendError(res, `Route tidak ditemukan: ${req.method} ${req.originalUrl}`, 404);
};

module.exports = notFound;
