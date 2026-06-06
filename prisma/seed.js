// ============================================================
// Prisma Seed — Data Awal Produk PetaAdventure
// ============================================================
// Mengisi database dengan 10 produk rental outdoor yang sama
// dengan data hardcoded di frontend/src/data/products.js.
//
// Jalankan: npx prisma db seed
// ============================================================

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Data produk — diambil dari frontend/src/data/products.js
const products = [
  {
    name: 'Tenda Naturehike Mongar 2P',
    category: 'tenda',
    price: 60000,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80',
    description: 'Kapasitas 2 orang, double layer, ultralight (ringan), sangat tangguh menahan badai dan hujan deras.',
    status: 'available'
  },
  {
    name: 'Tenda Consina Magnum 4P',
    category: 'tenda',
    price: 80000,
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=600&q=80',
    description: 'Kapasitas 4 orang, double layer, teras depan luas untuk masak, sangat ideal untuk group atau keluarga kecil.',
    status: 'available'
  },
  {
    name: 'Carrier Eiger Excelsior 75L',
    category: 'tas',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    description: 'Kapasitas besar 75 liter, bahan premium nylon cordura tahan robek, sistem punggung sangat ergonomis.',
    status: 'available'
  },
  {
    name: 'Carrier Deuter Futura Pro 40L',
    category: 'tas',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=600&q=80',
    description: 'Kapasitas medium 40 liter, teknologi ventilasi punggung jaring anti-keringat berlebih, cocok untuk hiking 2 hari.',
    status: 'available'
  },
  {
    name: 'Sleeping Bag Deuter Orbit Synthetic',
    category: 'tidur',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=600&q=80',
    description: 'Menjaga kehangatan tidur hingga suhu ekstrem 0 derajat, tebal, empuk, dicuci antiseptik pasca sewa.',
    status: 'available'
  },
  {
    name: 'Kasur Angin Naturehike Single',
    category: 'tidur',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1596495573885-38b182744770?auto=format&fit=crop&w=600&q=80',
    description: 'Ketebalan 8cm, empuk, praktis dipompa cepat, sangat efektif memblokir hawa dingin menyengat dari tanah gunung.',
    status: 'available'
  },
  {
    name: 'Kompor Camping Portable Set & Windshield',
    category: 'masak',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    description: 'Kompor gas lipat dilengkapi tameng seng penahan angin agar api tetap stabil dan masakan cepat matang.',
    status: 'available'
  },
  {
    name: 'Nesting Cooking Set DS-308',
    category: 'masak',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&q=80',
    description: 'Satu set panci aluminium teflon anti-lengket, wajan penggorengan, mangkok sup plastik kecil, dan spons pembersih.',
    status: 'available'
  },
  {
    name: 'Meja Lipat Portable Dhaulagiri',
    category: 'pendukung',
    price: 10000,
    image: 'https://images.unsplash.com/photo-1617104424032-b9bd6972d0e4?auto=format&fit=crop&w=600&q=80',
    description: 'Rangka aluminium kokoh dan sangat ringan, praktis dilipat kecil untuk wadah makan bersama di tenda.',
    status: 'available'
  },
  {
    name: 'Lampu Camping LED Rechargeable USB',
    category: 'pendukung',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=600&q=80',
    description: 'Sangat terang, baterai tahan hingga 12 jam pemakaian konstan, dilengkapi gantungan kait praktis.',
    status: 'available'
  }
];

async function main() {
  console.log('🌱 Seeding database PetaAdventure...\n');

  for (const product of products) {
    const created = await prisma.product.upsert({
      where: { id: products.indexOf(product) + 1 },
      update: product,
      create: product
    });
    console.log(`  ✅ ${created.name} (ID: ${created.id})`);
  }

  console.log(`\n🎉 Seeding selesai! ${products.length} produk berhasil dimuat.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding gagal:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
