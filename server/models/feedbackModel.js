// models/feedbackModel.js
// Database queries for the feedbacks table

const db = require('../config/db');

/**
 * Retrieve all feedback entries ordered by newest first
 */
const getAllFeedback = async () => {
  const [rows] = await db.query(
    'SELECT * FROM feedbacks ORDER BY created_at DESC'
  );
  return rows;
};

/**
 * Insert a new feedback entry into the database
 * @param {Object} data - Feedback data object
 */
const createFeedback = async ({ name, email, rating, category, feedback }) => {
  const [result] = await db.query(
    'INSERT INTO feedbacks (name, email, rating, category, feedback) VALUES (?, ?, ?, ?, ?)',
    [name, email, rating, category, feedback]
  );
  return result;
};

/**
 * Delete a feedback entry by ID
 * @param {number} id - Feedback ID
 */
const deleteFeedbackById = async (id) => {
  const [result] = await db.query(
    'DELETE FROM feedbacks WHERE id = ?',
    [id]
  );
  return result;
};

/**
 * Find a feedback entry by ID
 * @param {number} id - Feedback ID
 */
const getFeedbackById = async (id) => {
  const [rows] = await db.query(
    'SELECT * FROM feedbacks WHERE id = ?',
    [id]
  );
  return rows[0];
};

module.exports = {
  getAllFeedback,
  createFeedback,
  deleteFeedbackById,
  getFeedbackById,
};
