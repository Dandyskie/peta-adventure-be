// ============================================================
// Database Configuration — Prisma Client Singleton
// ============================================================
// Menggunakan pola singleton agar hanya ada SATU instance
// PrismaClient di seluruh aplikasi. Ini mencegah koneksi
// database yang berlebihan saat development (nodemon restart).
//
// ANALOGI: Ini seperti kartu akses tunggal ke ruang server database.
// Semua departemen (service) menggunakan kartu akses yang sama,
// bukan masing-masing bikin kartu baru.
// ============================================================

const { PrismaClient } = require('@prisma/client');

// Simpan instance di global agar tidak dibuat ulang saat hot-reload
const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

module.exports = prisma;
