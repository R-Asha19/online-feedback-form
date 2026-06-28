// components/FeedbackCard.jsx
// Individual feedback card with avatar, stars, category badge, and delete button

import './FeedbackCard.css';

/* ── Helper: format date ────────────────────────────── */
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/* ── Helper: star display ───────────────────────────── */
const StarDisplay = ({ rating }) => {
  return (
    <div className="card-stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`card-star${s <= rating ? ' filled' : ''}`} aria-hidden="true">
          ★
        </span>
      ))}
      <span className="card-rating-text">{rating}.0</span>
    </div>
  );
};

/* ── Category color map ─────────────────────────────── */
const CATEGORY_COLORS = {
  Website:    { bg: '#EFF6FF', color: '#2563EB' },
  Service:    { bg: '#F0FDF4', color: '#16A34A' },
  Support:    { bg: '#FFF7ED', color: '#EA580C' },
  Suggestion: { bg: '#FAF5FF', color: '#7C3AED' },
  Other:      { bg: '#F1F5F9', color: '#475569' },
};

/* ── Avatar colors ──────────────────────────────────── */
const AVATAR_COLORS = [
  '#2563EB', '#7C3AED', '#DB2777', '#059669', '#EA580C',
  '#0891B2', '#9333EA', '#16A34A', '#DC2626', '#0369A1',
];

const getAvatarColor = (name) => {
  const code = name.charCodeAt(0) || 0;
  return AVATAR_COLORS[code % AVATAR_COLORS.length];
};

/* ── Main Component ─────────────────────────────────── */
const FeedbackCard = ({ item, onDelete }) => {
  const { id, name, email, category, rating, feedback, created_at } = item;

  const avatarColor = getAvatarColor(name);
  const initial = (name || '?').charAt(0).toUpperCase();
  const categoryStyle = CATEGORY_COLORS[category] || CATEGORY_COLORS.Other;

 

  return (
    <article className="feedback-card" aria-label={`Feedback from ${name}`}>
      {/* ── Card Header ──────────────────────────── */}
      <div className="card-header">
        <div className="card-avatar" style={{ background: avatarColor }} aria-hidden="true">
          {initial}
        </div>
        <div className="card-meta">
          <div className="card-name-row">
            <span className="card-name">{name}</span>
            <span
              className="card-category-badge"
              style={{ background: categoryStyle.bg, color: categoryStyle.color }}
            >
              {category}
            </span>
          </div>
          
        </div>
        
      </div>

      {/* ── Stars ────────────────────────────────── */}
      <StarDisplay rating={rating} />

      {/* ── Feedback text ────────────────────────── */}
      <p className="card-feedback">{feedback}</p>

      {/* ── Footer ───────────────────────────────── */}
      <div className="card-footer">
        <time className="card-date" dateTime={created_at}>
          📅 {formatDate(created_at)}
        </time>
      </div>
    </article>
  );
};

export default FeedbackCard;
