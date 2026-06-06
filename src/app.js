// ============================================================
// Express App Configuration — PetaAdventure Backend
// ============================================================
// Mengkonfigurasi Express app dengan seluruh middleware global
// (CORS, logging, JSON parser) dan mount routes.
// File ini TIDAK menjalankan server — hanya mengekspor app.
// Server dijalankan di server.js.
//
// ANALOGI: Ini seperti "Blueprint Gedung" yang menentukan
// layout ruangan, pintu masuk, jalur koridor, dan sistem
// keamanan. Tapi gedungnya belum "dibuka" sampai server.js
// memanggil app.listen().
// ============================================================

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Import routes & middlewares
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

// Inisialisasi Express app
const app = express();

// ---- GLOBAL MIDDLEWARES ----

// CORS — izinkan request dari frontend (Vite dev server)
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Request Logging — tampilkan log HTTP request di console
app.use(morgan('dev'));

// JSON Body Parser — parse request body sebagai JSON
app.use(express.json());

// URL-encoded Parser — parse form data
app.use(express.urlencoded({ extended: true }));

// ---- ROUTES ----

// Mount semua route dengan prefix /api
app.use('/api', routes);

// ---- ERROR HANDLING ----

// 404 — route tidak ditemukan (harus setelah semua route)
app.use(notFound);

// Global Error Handler (harus paling terakhir)
app.use(errorHandler);

module.exports = app;
