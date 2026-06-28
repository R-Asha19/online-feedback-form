// pages/Home.jsx
// Main page layout that composes all sections

import { useState, useEffect, useCallback } from 'react';
import FeedbackForm from '../components/FeedbackForm';
import FeedbackList from '../components/FeedbackList';
import { fetchAllFeedback, deleteFeedback } from '../services/api';
import './Home.css';

const Home = ({ addToast }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ── Load feedbacks ──────────────────────────── */
  const loadFeedbacks = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchAllFeedback();
      setFeedbacks(data.data || []);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to load feedback. Please try again.';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    loadFeedbacks();
  }, [loadFeedbacks]);

  /* ── Handle new feedback submitted ──────────── */
  const handleSuccess = useCallback(() => {
    addToast('Feedback submitted successfully! 🎉', 'success');
    setLoading(true);
    loadFeedbacks();
  }, [addToast, loadFeedbacks]);

  /* ── Handle delete ───────────────────────────── */
  const handleDelete = useCallback(async (id) => {
    try {
      await deleteFeedback(id);
      setFeedbacks((prev) => prev.filter((f) => f.id !== id));
      addToast('Feedback deleted successfully.', 'info');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to delete feedback.';
      addToast(msg, 'error');
    }
  }, [addToast]);

  return (
    <div id="home" className="home">
      <div className="page-container">
        {/* ── Hero ───────────────────────────────── */}
        <header className="page-hero">
          <p className="page-hero-eyebrow">
            <span aria-hidden="true">💬</span>
            Customer Feedback Portal
          </p>
          <h1>
            Your Voice <span>Matters</span>
          </h1>
          <p>
            Help us improve by sharing your experience. Every piece of feedback is reviewed
            and used to make things better.
          </p>
        </header>

        {/* ── Two-column grid ──────────────────── */}
        <div className="page-grid">
          {/* Left — Form (sticky) */}
          <aside className="page-grid-left">
            <FeedbackForm onSuccess={handleSuccess} />
          </aside>

          {/* Right — Feedback list */}
          <main>
            <FeedbackList
              feedbacks={feedbacks}
              loading={loading}
              error={error}
              onDelete={handleDelete}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
