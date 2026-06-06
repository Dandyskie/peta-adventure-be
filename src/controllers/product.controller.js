// ============================================================
// Product Controller — Request/Response Handler
// ============================================================
// Menerima HTTP request, mengekstrak parameter/body,
// memanggil service, lalu mengembalikan HTTP response.
// Controller TIDAK berisi logika bisnis — hanya "translator"
// antara HTTP dan service layer.
//
// ANALOGI: Controller adalah "Kasir Toko". Kasir menerima
// pesanan pelanggan (request), menyampaikan ke manajer gudang
// (service), lalu mengembalikan barang ke pelanggan (response).
// ============================================================

const productService = require('../services/product.service');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * GET /api/products
 * Ambil daftar semua produk dengan filter opsional.
 */
const getAll = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const products = await productService.getAllProducts({ category, search });
    sendSuccess(res, 'Daftar produk berhasil dimuat', products);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/:id
 * Ambil detail satu produk berdasarkan ID.
 */
const getById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    sendSuccess(res, 'Detail produk berhasil dimuat', product);
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/products
 * Buat produk baru.
 */
const create = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    sendSuccess(res, 'Produk berhasil ditambahkan', product, 201);
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/products/:id
 * Update produk berdasarkan ID.
 */
const update = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    sendSuccess(res, 'Produk berhasil diperbarui', product);
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/products/:id
 * Hapus produk berdasarkan ID.
 */
const remove = async (req, res, next) => {
  try {
    const product = await productService.deleteProduct(req.params.id);
    sendSuccess(res, 'Produk berhasil dihapus', product);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
