// ============================================================
// Error Handler Middleware — Global Error Catcher
// ============================================================
// Middleware terakhir di chain Express yang menangkap semua
// error yang tidak ter-handle di controller/service.
// Memetakan error Prisma ke HTTP status code yang tepat.
//
// ANALOGI: Ini seperti "safety net" di bawah trapeze.
// Kalau ada akrobat (request) yang jatuh dari trapeze (error),
// safety net menangkapnya dengan aman, bukan membiarkan crash.
// ============================================================

const { Prisma } = require('@prisma/client');
const { sendError } = require('../utils/response');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, _next) => {
  console.error('❌ Error:', err.message);

  // Prisma: Record not found
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2025') {
      return sendError(res, 'Data tidak ditemukan', 404);
    }
    if (err.code === 'P2002') {
      return sendError(res, 'Data sudah ada (duplikat)', 409);
    }
  }

  // Prisma: Validation error
  if (err instanceof Prisma.PrismaClientValidationError) {
    return sendError(res, 'Data tidak valid. Periksa kembali input Anda.', 400);
  }

  // Default: Internal Server Error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Terjadi kesalahan pada server';
  return sendError(res, message, statusCode);
};

module.exports = errorHandler;
