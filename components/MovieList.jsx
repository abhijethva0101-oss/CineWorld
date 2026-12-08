import MovieCard from './MovieCard';

/**
 * MovieList.jsx
 * -------------
 * Reusable movie section component that renders a title, optional header action,
 * responsive grid of MovieCard items, and an empty-state message when needed.
 */
const MovieList = ({
  title,
  subtitle,
  movies,
  isInWatchlist,
  onToggleWatchlist,
  headerAction,
  emptyTitle = 'No movies found',
  emptyMessage = 'Try adjusting your search query or selecting a different genre.',
  watchlistLabel,
}) => {
  return (
    <section className="movie-section">
      {(title || headerAction) && (
        <div className="section-header">
          <div>
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          {headerAction && <div className="section-header-action">{headerAction}</div>}
        </div>
      )}

      {!movies || movies.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-state-icon" aria-hidden="true">
            🎬
          </div>
          <h3>{emptyTitle}</h3>
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isInWatchlist={isInWatchlist(movie.id)}
              onToggleWatchlist={onToggleWatchlist}
              watchlistLabel={watchlistLabel}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieList;
