// routes/feedbackRoutes.js
// Defines all API routes for the feedback resource

const express = require('express');
const router = express.Router();
const {
  getFeedbacks,
  addFeedback,
  removeFeedback,
} = require('../controllers/feedbackController');

// GET    /api/feedback       - Retrieve all feedbacks
router.get('/', getFeedbacks);

// POST   /api/feedback       - Submit a new feedback
router.post('/', addFeedback);

// DELETE /api/feedback/:id   - Delete a feedback by ID
router.delete('/:id', removeFeedback);

module.exports = router;
