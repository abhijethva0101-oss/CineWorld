import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/movieService';

/**
 * HeroSection.jsx
 * ---------------
 * Cinematic featured movie banner displayed at the top of the Home page.
 * Shows backdrop artwork, title, rating, release year, synopsis, and action buttons.
 */
const HeroSection = ({ movie, isInWatchlist, onToggleWatchlist }) => {
  if (!movie) return null;

  const backdropUrl = getImageUrl(movie.backdrop_path, 'w1280');
  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <section
      className="hero-section"
      style={
        backdropUrl
          ? { backgroundImage: `url(${backdropUrl})` }
          : undefined
      }
      aria-label={`Featured movie: ${movie.title}`}
    >
      <div className="hero-overlay">
        <div className="container hero-content">
          <span className="hero-pill">🔥 Featured Trending Movie</span>
          <h1 className="hero-title">{movie.title}</h1>

          <div className="hero-meta">
            <span className="meta-badge rating">★ {rating}</span>
            <span className="meta-badge">{releaseYear}</span>
            <span className="meta-badge uppercase">
              {movie.original_language || 'EN'}
            </span>
          </div>

          <p className="hero-overview">
            {movie.overview || 'Explore full cast, trailer, and details on CineWorld.'}
          </p>

          <div className="hero-actions">
            <Link to={`/movie/${movie.id}`} className="btn btn-primary">
              View Details
            </Link>
            <button
              type="button"
              className={`btn ${isInWatchlist ? 'btn-secondary active' : 'btn-outline'}`}
              onClick={() => onToggleWatchlist(movie)}
            >
              {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
