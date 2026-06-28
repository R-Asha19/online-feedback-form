// components/FeedbackList.jsx
// Full feedback list with statistics, search, filter, sort, pagination, skeletons, and empty state

import { useState, useMemo } from 'react';
import FeedbackCard from './FeedbackCard';
import './FeedbackList.css';

const ITEMS_PER_PAGE = 5;

/* ── Statistics Cards ───────────────────────────────── */
const StatsSection = ({ feedbacks }) => {
  const stats = useMemo(() => {
    const total = feedbacks.length;
    const avgRating = total > 0
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1)
      : '0.0';
    const fiveStars = feedbacks.filter((f) => f.rating === 5).length;
    const today = new Date().toDateString();
    const todayCount = feedbacks.filter(
      (f) => new Date(f.created_at).toDateString() === today
    ).length;
    return { total, avgRating, fiveStars, todayCount };
  }, [feedbacks]);

  const cards = [
    { icon: '💬', label: 'Total Feedback', value: stats.total, accent: '#2563EB' },
    { icon: '⭐', label: 'Average Rating', value: stats.avgRating, accent: '#F59E0B' },
    { icon: '🏆', label: '5 Star Reviews', value: stats.fiveStars, accent: '#22C55E' },
    { icon: '📅', label: "Today's Feedback", value: stats.todayCount, accent: '#7C3AED' },
  ];

  return (
    <div className="stats-grid" aria-label="Statistics">
      {cards.map(({ icon, label, value, accent }) => (
        <div className="stat-card" key={label}>
          <div className="stat-icon" style={{ background: `${accent}18`, color: accent }}>
            {icon}
          </div>
          <div className="stat-body">
            <span className="stat-value" style={{ color: accent }}>{value}</span>
            <span className="stat-label">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ── Skeleton Loader ────────────────────────────────── */
const SkeletonCard = () => (
  <div className="skeleton-card" aria-hidden="true">
    <div className="skeleton-header">
      <div className="skeleton skeleton-avatar" />
      <div className="skeleton-meta">
        <div className="skeleton skeleton-name" />
        <div className="skeleton skeleton-email" />
      </div>
    </div>
    <div className="skeleton skeleton-stars" />
    <div className="skeleton skeleton-text" />
    <div className="skeleton skeleton-text-sm" />
    <div className="skeleton skeleton-date" />
  </div>
);

/* ── Empty State ────────────────────────────────────── */
const EmptyState = ({ hasFilters }) => (
  <div className="empty-state">
    <div className="empty-illustration" aria-hidden="true">
      {hasFilters ? (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" fill="#EEF2F7"/>
          <text x="40" y="52" textAnchor="middle" fontSize="32">🔍</text>
        </svg>
      ) : (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" fill="#EFF6FF"/>
          <rect x="20" y="24" width="40" height="30" rx="4" fill="#BFDBFE"/>
          <rect x="26" y="30" width="28" height="3" rx="2" fill="#2563EB"/>
          <rect x="26" y="37" width="20" height="3" rx="2" fill="#93C5FD"/>
          <rect x="26" y="44" width="24" height="3" rx="2" fill="#93C5FD"/>
          <circle cx="52" cy="54" r="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2"/>
          <text x="52" y="58" textAnchor="middle" fontSize="12">💬</text>
        </svg>
      )}
    </div>
    <h3 className="empty-title">
      {hasFilters ? 'No results found' : 'No Feedback Yet'}
    </h3>
    <p className="empty-desc">
      {hasFilters
        ? 'Try adjusting your search or filter criteria.'
        : 'Be the first to share your thoughts! Submit feedback using the form.'}
    </p>
  </div>
);

/* ── Main Component ─────────────────────────────────── */
const FeedbackList = ({ feedbacks, loading, error, onDelete }) => {
  const [search, setSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  /* ── Filtered + Sorted Data ──────────────────── */
  const processed = useMemo(() => {
    let result = [...feedbacks];

    // Search by name or email
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.email.toLowerCase().includes(q)
      );
    }

    // Filter by rating
    if (ratingFilter !== 'all') {
      result = result.filter((f) => f.rating === parseInt(ratingFilter, 10));
    }

    // Sort
    switch (sortBy) {
      case 'oldest':
        result.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        break;
      case 'highest':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        result.sort((a, b) => a.rating - b.rating);
        break;
      default: // newest
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    return result;
  }, [feedbacks, search, ratingFilter, sortBy]);

  // Reset to page 1 when filters change
  const totalPages = Math.ceil(processed.length / ITEMS_PER_PAGE);
  const safePage = Math.min(page, Math.max(1, totalPages));
  const paginated = processed.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const handleFilterChange = (setter) => (val) => {
    setter(val);
    setPage(1);
  };

  const hasFilters = search.trim() !== '' || ratingFilter !== 'all';

  return (
    <section id="recent-feedback" aria-labelledby="recent-feedback-title">
      {/* ── Statistics ─────────────────────────── */}
      {!loading && !error && <StatsSection feedbacks={feedbacks} />}

      {/* ── Section Header ─────────────────────── */}
      <div className="section-header">
        <div>
          <h2 className="section-title" id="recent-feedback-title">
            Recent Feedback
          </h2>
          <p className="section-subtitle">
            {processed.length} of {feedbacks.length} entries
          </p>
        </div>
      </div>

      {/* ── Controls ───────────────────────────── */}
      <div className="controls-bar">
        {/* Search */}
        <div className="search-wrapper">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            className="search-input"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => handleFilterChange(setSearch)(e.target.value)}
            aria-label="Search feedback"
          />
          {search && (
            <button
              className="search-clear"
              onClick={() => handleFilterChange(setSearch)('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter + Sort */}
        <div className="controls-right">
          <div className="select-control-wrapper">
            <label htmlFor="rating-filter" className="sr-only">Filter by rating</label>
            <select
              id="rating-filter"
              className="control-select"
              value={ratingFilter}
              onChange={(e) => handleFilterChange(setRatingFilter)(e.target.value)}
            >
              <option value="all">⭐ All Ratings</option>
              <option value="5">★★★★★ 5 Stars</option>
              <option value="4">★★★★☆ 4 Stars</option>
              <option value="3">★★★☆☆ 3 Stars</option>
              <option value="2">★★☆☆☆ 2 Stars</option>
              <option value="1">★☆☆☆☆ 1 Star</option>
            </select>
          </div>

          <div className="select-control-wrapper">
            <label htmlFor="sort-by" className="sr-only">Sort by</label>
            <select
              id="sort-by"
              className="control-select"
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
            >
              <option value="newest">🕐 Newest First</option>
              <option value="oldest">🕐 Oldest First</option>
              <option value="highest">📈 Highest Rating</option>
              <option value="lowest">📉 Lowest Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Error State ────────────────────────── */}
      {error && (
        <div className="error-banner" role="alert">
          <span className="error-icon">⚠️</span>
          <div>
            <p className="error-title">Unable to load feedback</p>
            <p className="error-desc">{error}</p>
          </div>
        </div>
      )}

      {/* ── Loading Skeletons ───────────────────── */}
      {loading && !error && (
        <div className="feedback-grid" aria-busy="true" aria-label="Loading feedback">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* ── Empty State ─────────────────────────── */}
      {!loading && !error && processed.length === 0 && (
        <EmptyState hasFilters={hasFilters} />
      )}

      {/* ── Feedback Cards ──────────────────────── */}
      {!loading && !error && processed.length > 0 && (
        <>
          <div className="feedback-grid">
            {paginated.map((item) => (
              <FeedbackCard key={item.id} item={item} onDelete={onDelete} />
            ))}
          </div>

          {/* ── Pagination ─────────────────────── */}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Feedback pagination">
              <button
                className="page-btn"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
              >
                ‹ Prev
              </button>

              <div className="page-numbers">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const p = i + 1;
                  // Show first, last, current ± 1, and ellipses
                  const show =
                    p === 1 || p === totalPages || Math.abs(p - safePage) <= 1;
                  if (!show) {
                    const prev = i > 0 && Math.abs(i - safePage + 1) <= 2;
                    if (!prev) return null;
                    return <span key={`e${i}`} className="page-ellipsis">…</span>;
                  }
                  return (
                    <button
                      key={p}
                      className={`page-num${p === safePage ? ' active' : ''}`}
                      onClick={() => setPage(p)}
                      aria-label={`Page ${p}`}
                      aria-current={p === safePage ? 'page' : undefined}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>

              <button
                className="page-btn"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                aria-label="Next page"
              >
                Next ›
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
};

export default FeedbackList;
