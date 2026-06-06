// ============================================================
// Product Service — Business Logic Layer
// ============================================================
// Berisi semua logika bisnis terkait produk.
// Service ini berinteraksi langsung dengan Prisma Client
// dan dipanggil oleh controller. Controller TIDAK boleh
// mengakses Prisma secara langsung.
//
// ANALOGI: Ini seperti "Manajer Gudang" yang tahu cara
// mengambil, menambah, mengubah, dan membuang barang.
// Controller (kasir) hanya menyampaikan permintaan pelanggan
// ke manajer gudang, lalu manajer gudang yang bekerja.
// ============================================================

const prisma = require('../config/database');

/**
 * Ambil semua produk dengan filter opsional.
 * @param {Object} filters - Filter pencarian
 * @param {string} [filters.category] - Filter berdasarkan kategori
 * @param {string} [filters.search] - Pencarian berdasarkan nama produk
 * @returns {Promise<Array>} Daftar produk
 */
const getAllProducts = async (filters = {}) => {
  const { category, search } = filters;

  // Bangun where clause secara dinamis
  const where = {};

  if (category && category !== 'all') {
    where.category = category;
  }

  if (search) {
    where.name = {
      contains: search
    };
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  });

  return products;
};

/**
 * Ambil satu produk berdasarkan ID.
 * @param {number} id - ID produk
 * @returns {Promise<Object>} Detail produk
 * @throws {Error} Jika produk tidak ditemukan
 */
const getProductById = async (id) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(id) }
  });

  if (!product) {
    const error = new Error('Produk tidak ditemukan');
    error.statusCode = 404;
    throw error;
  }

  return product;
};

/**
 * Buat produk baru.
 * @param {Object} data - Data produk
 * @param {string} data.name - Nama produk
 * @param {number} data.price - Harga sewa per hari (Rupiah)
 * @param {string} data.category - Kategori produk
 * @param {string} data.description - Deskripsi produk
 * @param {string} data.image - URL gambar produk
 * @param {string} [data.status] - Status produk (default: "available")
 * @returns {Promise<Object>} Produk yang baru dibuat
 */
const createProduct = async (data) => {
  const { name, price, category, description, image, status } = data;

  // Validasi field wajib
  if (!name || price === undefined || !category || !description || !image) {
    const error = new Error('Field name, price, category, description, dan image wajib diisi');
    error.statusCode = 400;
    throw error;
  }

  const product = await prisma.product.create({
    data: {
      name,
      price: parseInt(price),
      category,
      description,
      image,
      status: status || 'available'
    }
  });

  return product;
};

/**
 * Update produk berdasarkan ID.
 * @param {number} id - ID produk
 * @param {Object} data - Data yang akan diupdate (partial)
 * @returns {Promise<Object>} Produk yang sudah diupdate
 */
const updateProduct = async (id, data) => {
  // Pastikan produk ada
  await getProductById(id);

  // Bersihkan data — hanya field yang dikirim yang diupdate
  const updateData = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.price !== undefined) updateData.price = parseInt(data.price);
  if (data.category !== undefined) updateData.category = data.category;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.image !== undefined) updateData.image = data.image;
  if (data.status !== undefined) updateData.status = data.status;

  const product = await prisma.product.update({
    where: { id: parseInt(id) },
    data: updateData
  });

  return product;
};

/**
 * Hapus produk berdasarkan ID.
 * @param {number} id - ID produk
 * @returns {Promise<Object>} Produk yang dihapus
 */
const deleteProduct = async (id) => {
  // Pastikan produk ada
  await getProductById(id);

  const product = await prisma.product.delete({
    where: { id: parseInt(id) }
  });

  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
