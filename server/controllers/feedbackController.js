// controllers/feedbackController.js
// Handles business logic for all feedback-related API endpoints

const {
  getAllFeedback,
  createFeedback,
  deleteFeedbackById,
  getFeedbackById,
} = require('../models/feedbackModel');

/**
 * GET /api/feedback
 * Returns all feedback entries ordered by newest first
 */
const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await getAllFeedback();
    return res.status(200).json({
      success: true,
      count: feedbacks.length,
      data: feedbacks,
    });
  } catch (error) {
    console.error('Error fetching feedbacks:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching feedbacks.',
    });
  }
};

/**
 * POST /api/feedback
 * Creates a new feedback entry
 */
const addFeedback = async (req, res) => {
  try {
    const { name, email, rating, category, feedback } = req.body;

    // --- Validation ---
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Name is required.' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format.' });
    }
    if (!rating || isNaN(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ success: false, message: 'Category is required.' });
    }
    if (!feedback || feedback.trim().length < 10) {
      return res.status(400).json({ success: false, message: 'Feedback must be at least 10 characters.' });
    }
    if (feedback.trim().length > 500) {
      return res.status(400).json({ success: false, message: 'Feedback cannot exceed 500 characters.' });
    }

    const result = await createFeedback({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      rating: parseInt(rating, 10),
      category: category.trim(),
      feedback: feedback.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      insertId: result.insertId,
    });
  } catch (error) {
    console.error('Error creating feedback:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while submitting feedback.',
    });
  }
};

/**
 * DELETE /api/feedback/:id
 * Deletes a specific feedback entry by ID
 */
const removeFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID is a number
    if (!id || isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid feedback ID.' });
    }

    // Check if entry exists
    const existing = await getFeedbackById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found.',
      });
    }

    await deleteFeedbackById(id);

    return res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully.',
    });
  } catch (error) {
    console.error('Error deleting feedback:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting feedback.',
    });
  }
};

module.exports = { getFeedbacks, addFeedback, removeFeedback };
