import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

/**
 * Navbar.jsx
 * ----------
 * Top navigation bar with CineWorld logo, route links, watchlist counter,
 * dark/light theme toggle, and a responsive mobile menu.
 *
 * Props:
 * - watchlistCount: number of movies currently saved in watchlist
 * - theme: 'dark' | 'light'
 * - onToggleTheme: callback function to switch themes
 */
const Navbar = ({ watchlistCount, theme, onToggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm5.5 4.2v7.6L16.5 12 9.5 8.2z" />
            </svg>
          </span>
          <span className="brand-text">
            Cine<span className="brand-accent">World</span>
          </span>
        </Link>

        {/* Desktop & Mobile Navigation Links */}
        <nav
          id="primary-navigation"
          className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}
          aria-label="Primary Navigation"
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>

          <NavLink
            to="/watchlist"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span>Watchlist</span>
            <span className="nav-badge" aria-label={`${watchlistCount} saved movies`}>
              {watchlistCount}
            </span>
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            About
          </NavLink>
        </nav>

        {/* Right Controls: Theme Toggle + Mobile Hamburger */}
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation"
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
