import { Link } from 'react-router-dom';
import MovieList from '../components/MovieList';

/**
 * Watchlist.jsx
 * -------------
 * Displays movies saved by the user in localStorage.
 * Allows removing individual movies or clearing the entire watchlist.
 */
const Watchlist = ({
  watchlist,
  isInWatchlist,
  onToggleWatchlist,
  onClearWatchlist,
}) => {
  return (
    <div className="container main-content watchlist-page">
      <div className="page-header-card">
        <div>
          <h1 className="page-title">My Watchlist</h1>
          <p className="page-subtitle">
            Movies saved here persist automatically in your browser&apos;s{' '}
            <code>localStorage</code>, even after refreshing the page.
          </p>
        </div>

        <div className="watchlist-header-actions">
          <span className="watchlist-count-pill">
            {watchlist.length} {watchlist.length === 1 ? 'Movie' : 'Movies'} Saved
          </span>
          {watchlist.length > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={onClearWatchlist}
            >
              Clear Watchlist
            </button>
          )}
        </div>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-state-icon" aria-hidden="true">
            🍿
          </div>
          <h2>Your Watchlist is Empty</h2>
          <p>
            Start exploring trending, popular, and top-rated movies and click{' '}
            <strong>+ Watchlist</strong> to save titles to watch later.
          </p>
          <Link to="/" className="btn btn-primary">
            Explore Movies
          </Link>
        </div>
      ) : (
        <MovieList
          movies={watchlist}
          isInWatchlist={isInWatchlist}
          onToggleWatchlist={onToggleWatchlist}
          watchlistLabel="✕ Remove"
        />
      )}
    </div>
  );
};

export default Watchlist;
