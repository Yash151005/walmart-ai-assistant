// backend/controllers/aiController.js

const openAIService = require('../services/openAIService');

// Handle AI request from frontend
const getAIResponse = async (req, res) => {
  try {
    const { userMessage } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: 'Missing userMessage' });
    }

    // Call OpenAI service
    const aiResponse = await openAIService.generateResponse(userMessage);

    res.json({
      response: aiResponse,
    });
  } catch (error) {
    console.error('AI Controller Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getAIResponse,
};
