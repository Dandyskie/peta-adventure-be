// ============================================================
// Response Utility — Standardized JSON Responses
// ============================================================
// Semua endpoint menggunakan format response yang seragam.
// Ini memudahkan frontend untuk mem-parse response secara
// konsisten tanpa harus mengecek struktur data yang berbeda-beda.
//
// Format:
// { success: boolean, message: string, data: any }
// ============================================================

/**
 * Kirim response sukses.
 * @param {import('express').Response} res - Express response object
 * @param {string} message - Pesan sukses untuk ditampilkan
 * @param {any} data - Data yang dikembalikan
 * @param {number} statusCode - HTTP status code (default: 200)
 */
const sendSuccess = (res, message, data = null, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Kirim response error.
 * @param {import('express').Response} res - Express response object
 * @param {string} message - Pesan error untuk ditampilkan
 * @param {number} statusCode - HTTP status code (default: 500)
 */
const sendError = (res, message, statusCode = 500) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data: null
  });
};

module.exports = { sendSuccess, sendError };
