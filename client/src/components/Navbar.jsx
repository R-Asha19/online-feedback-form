// components/Navbar.jsx
// Responsive navigation bar with logo and links

import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Add shadow to navbar when user scrolls down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        {/* Logo */}
        <a
          href="#"
          className="navbar-logo"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          aria-label="Online Feedback Form — Home"
        >
          <span className="navbar-logo-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="currentColor" opacity="0.15"/>
              <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="currentColor"/>
              <path d="M7 9H17M7 13H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="navbar-logo-text">Online Feedback Form</span>
        </a>

        {/* Desktop links */}
        <ul className="navbar-links" role="list">
          <li>
            <button className="navbar-link" onClick={() => scrollToSection('home')}>
              Home
            </button>
          </li>
          <li>
            <button className="navbar-link" onClick={() => scrollToSection('feedback-form')}>
              Feedback Form
            </button>
          </li>
          <li>
            <button className="navbar-link" onClick={() => scrollToSection('recent-feedback')}>
              Recent Feedback
            </button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className={`navbar-hamburger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="navbar-mobile-menu" role="menu">
          <button className="navbar-mobile-link" onClick={() => scrollToSection('home')}>🏠 Home</button>
          <button className="navbar-mobile-link" onClick={() => scrollToSection('feedback-form')}>📝 Feedback Form</button>
          <button className="navbar-mobile-link" onClick={() => scrollToSection('recent-feedback')}>💬 Recent Feedback</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
