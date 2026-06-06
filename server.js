// ============================================================
// Server Entry Point — PetaAdventure Backend
// ============================================================
// Titik masuk utama aplikasi. Memuat environment variables,
// mengimpor app dari src/app.js, lalu menjalankan server
// di port yang ditentukan.
//
// Jalankan: npm run dev  (development dengan auto-restart)
//           npm start    (production)
// ============================================================

// Load environment variables SEBELUM import apa pun
require('dotenv').config();

const app = require('./src/app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('');
  console.log('🏔️  ======================================');
  console.log(`🚀  PetaAdventure Backend is running!`);
  console.log(`📡  Server : http://localhost:${PORT}`);
  console.log(`❤️   Health : http://localhost:${PORT}/api/health`);
  console.log(`📦  Products: http://localhost:${PORT}/api/products`);
  console.log('🏔️  ======================================');
  console.log('');
});
