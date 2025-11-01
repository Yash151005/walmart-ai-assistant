import axios from 'axios';

// Create base Axios instance with configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens or other headers
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Product API functions
export const getProducts = async () => {
  try {
    const response = await api.get('/api/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch products');
  }
};

export const getProductById = async (id) => {
  try {
    if (!id) {
      throw new Error('Product ID is required');
    }
    const response = await api.get(`/api/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch product');
  }
};

// AI Chat API function
export const sendAIMessage = async (userMessage) => {
  try {
    if (!userMessage || typeof userMessage !== 'string') {
      throw new Error('Valid user message is required');
    }
    const response = await api.post('/api/ai/chat', { userMessage });
    return response.data;
  } catch (error) {
    console.error('Error sending AI message:', error.message);
    throw new Error(error.response?.data?.message || 'Failed to send message to AI');
  }
};

// User API functions
export const getUserProfile = async (userId) => {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    const response = await api.get(`/api/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching user profile ${userId}:`, error.message);
    throw new Error(error.response?.data?.message || 'Failed to fetch user profile');
  }
};

export const updateUserPreferences = async (userId, preferences) => {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    if (!preferences || typeof preferences !== 'object') {
      throw new Error('Valid preferences object is required');
    }
    const response = await api.put(`/api/users/${userId}/preferences`, preferences);
    return response.data;
  } catch (error) {
    console.error(`Error updating user preferences ${userId}:`, error.message);
    throw new Error(error.response?.data?.message || 'Failed to update user preferences');
  }
};

// Utility function to check API health
export const checkAPIHealth = async () => {
  try {
    const response = await api.get('/api/health');
    return response.data;
  } catch (error) {
    console.error('API health check failed:', error.message);
    throw new Error('API is not available');
  }
};

// Export the configured axios instance for custom requests
export { api };

// Default export with all API functions
export default {
  getProducts,
  getProductById,
  sendAIMessage,
  getUserProfile,
  updateUserPreferences,
  checkAPIHealth,
};