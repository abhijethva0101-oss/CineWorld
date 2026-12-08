import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';
import About from './pages/About';

const WATCHLIST_STORAGE_KEY = 'cineworld_watchlist';
const THEME_STORAGE_KEY = 'cineworld_theme';

/**
 * Scrolls window to top whenever the active route changes.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

/**
 * Safely reads the saved watchlist array from localStorage.
 */
const loadSavedWatchlist = () => {
  try {
    const raw = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/**
 * Safely reads the saved theme preference ('dark' or 'light').
 */
const loadSavedTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

/**
 * App.jsx
 * -------
 * Root component managing shared Watchlist and Theme state,
 * persistent localStorage synchronization, and React Router routes.
 */
const App = () => {
  const [watchlist, setWatchlist] = useState(loadSavedWatchlist);
  const [theme, setTheme] = useState(loadSavedTheme);

  // Sync watchlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
    } catch (err) {
      console.error('Failed to save watchlist to localStorage:', err);
    }
  }, [watchlist]);

  // Apply theme attribute to <html> and persist preference
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      console.error('Failed to save theme to localStorage:', err);
    }
  }, [theme]);

  const isInWatchlist = (movieId) =>
    watchlist.some((item) => item.id === Number(movieId));

  const handleToggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      if (exists) {
        return prev.filter((item) => item.id !== movie.id);
      }

      // Store essential fields cleanly so localStorage stays lightweight
      const compactMovie = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path || null,
        release_date: movie.release_date || '',
        vote_average: movie.vote_average || 0,
        original_language: movie.original_language || '',
      };

      return [compactMovie, ...prev];
    });
  };

  const handleClearWatchlist = () => {
    setWatchlist([]);
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar
          watchlistCount={watchlist.length}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  isInWatchlist={isInWatchlist}
                  onToggleWatchlist={handleToggleWatchlist}
                />
              }
            />
            <Route
              path="/movie/:id"
              element={
                <MovieDetails
                  isInWatchlist={isInWatchlist}
                  onToggleWatchlist={handleToggleWatchlist}
                />
              }
            />
            <Route
              path="/watchlist"
              element={
                <Watchlist
                  watchlist={watchlist}
                  isInWatchlist={isInWatchlist}
                  onToggleWatchlist={handleToggleWatchlist}
                  onClearWatchlist={handleClearWatchlist}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route
              path="*"
              element={
                <div className="container main-content">
                  <div className="empty-state-card">
                    <div className="empty-state-icon" aria-hidden="true">
                      🎞️
                    </div>
                    <h1>404 – Page Not Found</h1>
                    <p>The page you are looking for does not exist in CineWorld.</p>
                    <Link to="/" className="btn btn-primary">
                      Return Home
                    </Link>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
