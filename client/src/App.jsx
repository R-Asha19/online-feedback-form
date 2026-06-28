// App.jsx
// Root application component — mounts Navbar, Home page, Footer, and Toast system

import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './App.css';

/* ── Toast System ───────────────────────────────────── */
let toastId = 0;
const TOAST_DURATION = 4500;

const Toast = ({ toast, onRemove }) => {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div className={`toast toast-${toast.type}`} role="alert" aria-live="polite">
      <span className="toast-icon" aria-hidden="true">{icons[toast.type]}</span>
      <span className="toast-message">{toast.message}</span>
      <button
        className="toast-close"
        onClick={() => onRemove(toast.id)}
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
};

/* ── App Component ──────────────────────────────────── */
const App = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Toast notifications */}
      <div className="toast-container" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="app-main">
        <Home addToast={addToast} />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-brand">Online Feedback Form</span>
          <span className="footer-copy">
            © {currentYear} — Built by Asha R❤️ with React, Node.js &amp; MySQL
          </span>
        </div>
      </footer>
    </>
  );
};

export default App;
