// components/FeedbackForm.jsx
// Complete feedback submission form with validation, star rating, and loading state

import { useState, useCallback } from 'react';
import { submitFeedback } from '../services/api';
import './FeedbackForm.css';

/* ── Constants ──────────────────────────────────────── */
const CATEGORIES = ['Website', 'Service', 'Support', 'Suggestion', 'Other'];
const MAX_CHARS = 500;
const MIN_CHARS = 10;

/* ── Initial form state ─────────────────────────────── */
const initialForm = {
  name: '',
  email: '',
  category: '',
  rating: 0,
  feedback: '',
};

/* ── StarRating sub-component ───────────────────────── */
const StarRating = ({ value, hovered, onChange, onHover, onLeave }) => {
  return (
    <div className="star-rating" role="group" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-btn${star <= (hovered || value) ? ' active' : ''}`}
          onClick={() => onChange(star)}
          onMouseEnter={() => onHover(star)}
          onMouseLeave={onLeave}
          aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
          aria-pressed={star === value}
        >
          ★
        </button>
      ))}
      {value > 0 && (
        <span className="star-label">
          {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][value]}
        </span>
      )}
    </div>
  );
};

/* ── Main Component ─────────────────────────────────── */
const FeedbackForm = ({ onSuccess }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [hovered, setHovered] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* ── Validation ─────────────────────────────────── */
  const validate = useCallback((fields = form) => {
    const e = {};
    if (!fields.name.trim()) e.name = 'Full name is required.';
    if (!fields.email.trim()) {
      e.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!fields.category) e.category = 'Please select a category.';
    if (!fields.rating) e.rating = 'Please select a rating.';
    if (!fields.feedback.trim()) {
      e.feedback = 'Feedback message is required.';
    } else if (fields.feedback.trim().length < MIN_CHARS) {
      e.feedback = `Feedback must be at least ${MIN_CHARS} characters.`;
    } else if (fields.feedback.length > MAX_CHARS) {
      e.feedback = `Feedback cannot exceed ${MAX_CHARS} characters.`;
    }
    return e;
  }, [form]);

  const isFormValid = Object.keys(validate()).length === 0;

  /* ── Handlers ───────────────────────────────────── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleRating = (star) => {
    setForm((prev) => ({ ...prev, rating: star }));
    if (errors.rating) setErrors((prev) => { const n = { ...prev }; delete n.rating; return n; });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldErrors = validate();
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await submitFeedback({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        rating: form.rating,
        category: form.category,
        feedback: form.feedback.trim(),
      });
      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
      setHovered(0);
      onSuccess?.();
      // Reset success state after 4s
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      const msg = err?.response?.data?.message || 'Something went wrong. Please try again.';
      setErrors({ submit: msg });
    } finally {
      setLoading(false);
    }
  };

  const charsLeft = MAX_CHARS - form.feedback.length;

  return (
    <div className="feedback-form-card" id="feedback-form">
      <div className="feedback-form-header">
        <div className="feedback-form-icon" aria-hidden="true">📝</div>
        <div>
          <h2 className="feedback-form-title">Share Your Feedback</h2>
          <p className="feedback-form-subtitle">Your thoughts help us improve</p>
        </div>
      </div>

      {/* ── Success Banner ────────────────────────── */}
      {submitted && (
        <div className="form-success-banner" role="alert">
          <span className="form-success-icon">✅</span>
          <div>
            <p className="form-success-title">Thank you for your feedback!</p>
            <p className="form-success-desc">Your response has been recorded successfully.</p>
          </div>
        </div>
      )}

      {/* ── Submit Error Banner ───────────────────── */}
      {errors.submit && (
        <div className="form-error-banner" role="alert">
          <span>⚠️</span>
          <p>{errors.submit}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="feedback-form">
        {/* Name */}
        <div className={`form-group${errors.name ? ' has-error' : ''}`}>
          <label className="form-label" htmlFor="name">
            Full Name <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            placeholder="e.g. Jane Smith"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p className="form-error" id="name-error" role="alert">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div className={`form-group${errors.email ? ' has-error' : ''}`}>
          <label className="form-label" htmlFor="email">
            Email Address <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            placeholder="e.g. jane@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            maxLength={150}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p className="form-error" id="email-error" role="alert">{errors.email}</p>
          )}
        </div>

        {/* Category */}
        <div className={`form-group${errors.category ? ' has-error' : ''}`}>
          <label className="form-label" htmlFor="category">
            Category <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <div className="select-wrapper">
            <select
              id="category"
              name="category"
              className="form-select"
              value={form.category}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? 'category-error' : undefined}
            >
              <option value="">— Select a category —</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <span className="select-arrow" aria-hidden="true">▾</span>
          </div>
          {errors.category && (
            <p className="form-error" id="category-error" role="alert">{errors.category}</p>
          )}
        </div>

        {/* Rating */}
        <div className={`form-group${errors.rating ? ' has-error' : ''}`}>
          <label className="form-label">
            Rating <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <StarRating
            value={form.rating}
            hovered={hovered}
            onChange={handleRating}
            onHover={setHovered}
            onLeave={() => setHovered(0)}
          />
          {errors.rating && (
            <p className="form-error" role="alert">{errors.rating}</p>
          )}
        </div>

        {/* Feedback textarea */}
        <div className={`form-group${errors.feedback ? ' has-error' : ''}`}>
          <label className="form-label" htmlFor="feedback">
            Feedback <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <textarea
            id="feedback"
            name="feedback"
            className="form-textarea"
            placeholder="Write your feedback here (min 10 characters)…"
            value={form.feedback}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={MAX_CHARS}
            rows={5}
            aria-invalid={!!errors.feedback}
            aria-describedby="feedback-counter"
          />
          <div className="textarea-footer">
            {errors.feedback ? (
              <p className="form-error" role="alert">{errors.feedback}</p>
            ) : (
              <span />
            )}
            <span
              id="feedback-counter"
              className={`char-counter${charsLeft < 50 ? ' char-counter--warn' : ''}`}
              aria-live="polite"
            >
              {charsLeft} / {MAX_CHARS}
            </span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="submit-btn"
          disabled={!isFormValid || loading}
          aria-busy={loading}
        >
          {loading ? (
            <span className="submit-btn-inner">
              <span className="spinner" aria-hidden="true" />
              Submitting…
            </span>
          ) : (
            <span className="submit-btn-inner">
              <span aria-hidden="true">🚀</span>
              Submit Feedback
            </span>
          )}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
