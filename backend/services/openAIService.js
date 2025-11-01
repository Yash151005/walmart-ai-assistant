// backend/services/openAIService.js

const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
});

const generateResponse = async (userMessage) => {
  try {
    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-4o', // Or 'gpt-4o' or 'gpt-4-turbo' depending on your subscription
      messages: [
        {
          role: 'system',
          content: 'You are a helpful Walmart Shopping Assistant. Help users find products, give recommendations, and provide smart shopping advice.',
        },
        {
          role: 'user',
          content: userMessage,
        },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const responseText = chatCompletion.choices[0].message.content;
    return responseText;

  } catch (error) {
    console.error('OpenAI Service Error:', error);
    return 'Sorry, I had trouble processing your request.';
  }
};

module.exports = {
  generateResponse,
};
