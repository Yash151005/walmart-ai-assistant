// backend/controllers/productController.js

const db = require('../config/db');

// Get all products
const getAllProducts = async (req, res) => {
  try {
    const productsRef = db.collection('products');
    const snapshot = await productsRef.get();

    const products = [];
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });

    res.json(products);
  } catch (error) {
    console.error('Product Controller Error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// Get product by ID
const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    const productDoc = await db.collection('products').doc(productId).get();

    if (!productDoc.exists) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ id: productDoc.id, ...productDoc.data() });
  } catch (error) {
    console.error('Product Controller Error:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
};
