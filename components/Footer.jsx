import { Link } from 'react-router-dom';

/**
 * Footer.jsx
 * ----------
 * Application footer with quick navigation links, TMDB attribution,
 * and Semester III academic project information.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-logo">
            <span className="brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm5.5 4.2v7.6L16.5 12 9.5 8.2z" />
              </svg>
            </span>
            <span className="brand-text">
              Cine<span className="brand-accent">World</span>
            </span>
          </Link>
          <p className="footer-description">
            Discover trending, popular, top-rated, and upcoming movies. Built with React.js,
            Vite, React Router, and the TMDB API.
          </p>
        </div>

        <div className="footer-links-group">
          <h3 className="footer-heading">Explore</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/watchlist">My Watchlist</Link>
            </li>
            <li>
              <Link to="/about">About &amp; Feedback</Link>
            </li>
          </ul>
        </div>

        <div className="footer-attribution">
          <h3 className="footer-heading">Data Source</h3>
          <p className="footer-tmdb-note">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
          <a
            href="https://developer.themoviedb.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-ext-link"
          >
            TMDB API Documentation ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {currentYear} CineWorld – Movie Explorer. Semester III React.js Project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
