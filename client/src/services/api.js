// services/api.js
// Centralized Axios API configuration and request methods

import axios from 'axios';

// Base API instance — uses Vite's proxy so no need to hardcode the server URL
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Fetch all feedback entries from the server
 * @returns {Promise<Array>} Array of feedback objects
 */
export const fetchAllFeedback = async () => {
  const response = await api.get('/feedback');
  return response.data;
};

/**
 * Submit a new feedback entry
 * @param {Object} feedbackData - { name, email, rating, category, feedback }
 * @returns {Promise<Object>} Server response
 */
export const submitFeedback = async (feedbackData) => {
  const response = await api.post('/feedback', feedbackData);
  return response.data;
};

/**
 * Delete a feedback entry by ID
 * @param {number} id - Feedback ID
 * @returns {Promise<Object>} Server response
 */
export const deleteFeedback = async (id) => {
  const response = await api.delete(`/feedback/${id}`);
  return response.data;
};

export default api;
