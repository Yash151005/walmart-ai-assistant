// backend/services/recommender.js

const db = require('../config/db');

// Very basic recommender logic (you can improve this later)
const getRecommendations = async (userPreferences) => {
  try {
    const productsRef = db.collection('products');
    let recommended = [];

    // Simple filtering based on user preferences
    const snapshot = await productsRef.get();
    snapshot.forEach(doc => {
      const product = doc.data();
      if (userPreferences.includes(product.category)) {
        recommended.push({ id: doc.id, ...product });
      }
    });

    return recommended;
  } catch (error) {
    console.error('Recommender Service Error:', error);
    return [];
  }
};

module.exports = {
  getRecommendations,
};
