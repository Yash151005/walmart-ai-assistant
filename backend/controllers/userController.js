// backend/controllers/userController.js

const db = require('../config/db');

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const userDoc = await db.collection('users').doc(userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ id: userDoc.id, ...userDoc.data() });
  } catch (error) {
    console.error('User Controller Error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
};

// Create or update user preferences
const updateUserPreferences = async (req, res) => {
  try {
    const userId = req.params.id;
    const preferences = req.body;

    await db.collection('users').doc(userId).set(preferences, { merge: true });

    res.json({ message: 'User preferences updated' });
  } catch (error) {
    console.error('User Controller Error:', error);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
};

module.exports = {
  getUserProfile,
  updateUserPreferences,
};
