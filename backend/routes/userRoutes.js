// backend/routes/userRoutes.js

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET /api/users/:id
router.get('/:id', userController.getUserProfile);

// PUT /api/users/:id/preferences
router.put('/:id/preferences', userController.updateUserPreferences);

module.exports = router;
