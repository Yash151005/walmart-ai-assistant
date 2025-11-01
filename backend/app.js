// backend/app.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Firebase DB connection
const db = require('./config/db');

// Import Routes
const aiRoutes = require('./routes/aiRoutes');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');

// Initialize Express App
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Test route to verify server is running
app.get('/', (req, res) => {
  res.send('Walmart AI Assistant Backend is running!');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
