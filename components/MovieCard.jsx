import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/movieService';
import noPosterImg from '../assets/no-poster.svg';

/**
 * MovieCard.jsx
 * -------------
 * Reusable poster card displaying a movie's poster, rating, release year,
 * title, View Details link, and Watchlist toggle button.
 */
const MovieCard = ({ movie, isInWatchlist, onToggleWatchlist, watchlistLabel }) => {
  const posterUrl = getImageUrl(movie.poster_path, 'w500') || noPosterImg;
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA';
  const rating =
    typeof movie.vote_average === 'number' && movie.vote_average > 0
      ? movie.vote_average.toFixed(1)
      : 'NR';

  const handleImageError = (event) => {
    event.currentTarget.src = noPosterImg;
  };

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-poster-link">
        <div className="movie-poster-wrap">
          <img
            src={posterUrl}
            alt={`${movie.title} poster`}
            className="movie-poster"
            loading="lazy"
            onError={handleImageError}
          />
          <span className="movie-rating-badge" aria-label={`Rating ${rating} out of 10`}>
            ★ {rating}
          </span>
        </div>
      </Link>

      <div className="movie-card-body">
        <div className="movie-card-meta">
          <span className="movie-year">{releaseYear}</span>
          {movie.original_language && (
            <span className="movie-lang">{movie.original_language.toUpperCase()}</span>
          )}
        </div>

        <h3 className="movie-title">
          <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
        </h3>

        <div className="movie-card-actions">
          <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
          <button
            type="button"
            className={`btn btn-sm ${
              isInWatchlist ? 'btn-secondary active' : 'btn-outline'
            }`}
            onClick={() => onToggleWatchlist(movie)}
            aria-pressed={isInWatchlist}
          >
            {watchlistLabel || (isInWatchlist ? '✓ Saved' : '+ Watchlist')}
          </button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
