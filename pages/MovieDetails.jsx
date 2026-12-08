import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import MovieList from '../components/MovieList';
import {
  getImageUrl,
  getMovieDetails,
  getMovieVideos,
  getSimilarMovies,
} from '../services/movieService';
import noPosterImg from '../assets/no-poster.svg';

/**
 * Formats runtime in minutes to "Xh Ym" (e.g., 148 -> "2h 28m").
 */
const formatRuntime = (minutes) => {
  if (!minutes || minutes <= 0) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};

/**
 * Picks the best YouTube trailer or teaser from TMDB's videos array.
 */
const selectTrailerVideo = (videos = []) => {
  const youtubeVideos = videos.filter((video) => video.site === 'YouTube');
  return (
    youtubeVideos.find((v) => v.type === 'Trailer' && v.official) ||
    youtubeVideos.find((v) => v.type === 'Trailer') ||
    youtubeVideos.find((v) => v.type === 'Teaser') ||
    youtubeVideos[0] ||
    null
  );
};

/**
 * MovieDetails.jsx
 * ----------------
 * Displays comprehensive details for a single movie:
 * backdrop, poster, title, overview, rating, runtime, genres, language,
 * production companies, embedded trailer (if available), watchlist button,
 * and similar movie recommendations.
 */
const MovieDetails = ({ isInWatchlist, onToggleWatchlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadMoviePage = async () => {
      setLoading(true);
      setError(null);

      try {
        const [detailsRes, videosRes, similarRes] = await Promise.all([
          getMovieDetails(id, controller.signal),
          getMovieVideos(id, controller.signal),
          getSimilarMovies(id, 1, controller.signal),
        ]);

        setMovie(detailsRes);
        setTrailer(selectTrailerVideo(videosRes.results));
        setSimilarMovies((similarRes.results || []).slice(0, 10));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadMoviePage();

    return () => controller.abort();
  }, [id, retryToken]);

  if (loading) {
    return (
      <div className="container main-content">
        <Loader type="spinner" message="Loading movie details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container main-content">
        <button
          type="button"
          className="btn btn-outline back-btn"
          onClick={() => navigate(-1)}
        >
          ← Go Back
        </button>
        <ErrorMessage
          error={error}
          onRetry={() => setRetryToken((prev) => prev + 1)}
        />
      </div>
    );
  }

  if (!movie) return null;

  const backdropUrl = getImageUrl(movie.backdrop_path, 'w1280');
  const posterUrl = getImageUrl(movie.poster_path, 'w500') || noPosterImg;
  const saved = isInWatchlist(movie.id);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR';

  const languages =
    movie.spoken_languages && movie.spoken_languages.length > 0
      ? movie.spoken_languages.map((lang) => lang.english_name || lang.name).join(', ')
      : (movie.original_language || 'N/A').toUpperCase();

  const productionCompanies =
    movie.production_companies && movie.production_companies.length > 0
      ? movie.production_companies.map((company) => company.name).join(', ')
      : 'Information not available';

  return (
    <div className="details-page">
      {/* Cinematic Backdrop Header */}
      <div
        className="details-backdrop"
        style={backdropUrl ? { backgroundImage: `url(${backdropUrl})` } : undefined}
      >
        <div className="details-backdrop-overlay">
          <div className="container details-hero-container">
            <button
              type="button"
              className="btn btn-outline btn-sm back-btn"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>

            <div className="details-layout">
              <div className="details-poster-col">
                <img
                  src={posterUrl}
                  alt={`${movie.title} poster`}
                  className="details-poster"
                  onError={(event) => {
                    event.currentTarget.src = noPosterImg;
                  }}
                />
              </div>

              <div className="details-info-col">
                <h1 className="details-title">{movie.title}</h1>
                {movie.tagline && <p className="details-tagline">“{movie.tagline}”</p>}

                <div className="details-stats">
                  <span className="meta-badge rating">
                    ★ {rating} ({movie.vote_count?.toLocaleString() || 0} votes)
                  </span>
                  <span className="meta-badge">
                    📅 {movie.release_date || 'Release TBA'}
                  </span>
                  <span className="meta-badge">
                    ⏱ {formatRuntime(movie.runtime)}
                  </span>
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="details-genres">
                    {movie.genres.map((genre) => (
                      <span key={genre.id} className="genre-chip">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <div className="details-overview">
                  <h2>Overview</h2>
                  <p>{movie.overview || 'No overview available for this movie.'}</p>
                </div>

                <div className="details-extra-meta">
                  <div>
                    <strong>Language:</strong> <span>{languages}</span>
                  </div>
                  <div>
                    <strong>Production:</strong> <span>{productionCompanies}</span>
                  </div>
                </div>

                <div className="details-actions">
                  <button
                    type="button"
                    className={`btn ${saved ? 'btn-secondary active' : 'btn-primary'}`}
                    onClick={() => onToggleWatchlist(movie)}
                  >
                    {saved ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container main-content">
        {/* Official Trailer Section */}
        <section className="trailer-section">
          <h2 className="section-title">Movie Trailer</h2>
          {trailer ? (
            <div className="trailer-frame-wrap">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title={`${movie.title} - ${trailer.name}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="empty-state-card compact">
              <p>No official trailer is currently available for this movie.</p>
            </div>
          )}
        </section>

        {/* Similar Movies Recommendations */}
        <MovieList
          title="Similar Movies"
          subtitle={`More movies like ${movie.title}`}
          movies={similarMovies}
          isInWatchlist={isInWatchlist}
          onToggleWatchlist={onToggleWatchlist}
          emptyTitle="No similar recommendations"
          emptyMessage="TMDB has not listed similar titles for this movie yet."
        />
      </div>
    </div>
  );
};

export default MovieDetails;
