import { useEffect, useRef, useState } from 'react';
import HeroSection from '../components/HeroSection';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import MovieList from '../components/MovieList';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import {
  getGenres,
  getMoviesByGenre,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
  searchMovies,
} from '../services/movieService';

/**
 * Category metadata for the Home page browse tabs.
 */
const CATEGORIES = [
  { id: 'all', label: 'All Highlights' },
  { id: 'trending', label: 'Trending' },
  { id: 'popular', label: 'Popular' },
  { id: 'top_rated', label: 'Top Rated' },
  { id: 'upcoming', label: 'Upcoming' },
];

/**
 * Home.jsx
 * --------
 * Main discovery page featuring:
 * - Featured Hero Banner
 * - Movie Title Search Bar
 * - TMDB Genre Filter Pills
 * - Category Tabs (All Highlights, Trending, Popular, Top Rated, Upcoming)
 * - Paginated movie grid for categories, search results, and genre browsing
 */
const Home = ({ isInWatchlist, onToggleWatchlist }) => {
  // Search and filter state
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [selectedGenreId, setSelectedGenreId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [page, setPage] = useState(1);

  // Movie data state
  const [genres, setGenres] = useState([]);
  const [homeSections, setHomeSections] = useState({
    trending: [],
    popular: [],
    topRated: [],
    upcoming: [],
  });
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  // UI feedback state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryToken, setRetryToken] = useState(0);

  const explorerRef = useRef(null);

  // Determine whether the user is viewing the combined overview or a single paginated list
  const isDefaultOverview =
    activeCategory === 'all' && !activeQuery && selectedGenreId === null;

  // Fetch genre list and initial 4-category overview on mount (or retry)
  useEffect(() => {
    const controller = new AbortController();

    const loadGenresAndOverview = async () => {
      if (isDefaultOverview) {
        setLoading(true);
      }
      setError(null);

      try {
        const [
          genreRes,
          trendingRes,
          popularRes,
          topRatedRes,
          upcomingRes,
        ] = await Promise.all([
          getGenres(controller.signal),
          getTrendingMovies(1, controller.signal),
          getPopularMovies(1, controller.signal),
          getTopRatedMovies(1, controller.signal),
          getUpcomingMovies(1, controller.signal),
        ]);

        setGenres(genreRes.genres || []);
        setHomeSections({
          trending: trendingRes.results || [],
          popular: popularRes.results || [],
          topRated: topRatedRes.results || [],
          upcoming: upcomingRes.results || [],
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted && isDefaultOverview) {
          setLoading(false);
        }
      }
    };

    loadGenresAndOverview();

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryToken]);

  // Fetch paginated results whenever search query, genre filter, category tab, or page changes
  useEffect(() => {
    if (isDefaultOverview) {
      return undefined;
    }

    const controller = new AbortController();

    const loadFilteredMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        let response;

        if (activeQuery) {
          response = await searchMovies(activeQuery, page, controller.signal);
        } else if (selectedGenreId !== null) {
          response = await getMoviesByGenre(selectedGenreId, page, controller.signal);
        } else {
          switch (activeCategory) {
            case 'trending':
              response = await getTrendingMovies(page, controller.signal);
              break;
            case 'popular':
              response = await getPopularMovies(page, controller.signal);
              break;
            case 'top_rated':
              response = await getTopRatedMovies(page, controller.signal);
              break;
            case 'upcoming':
              response = await getUpcomingMovies(page, controller.signal);
              break;
            default:
              response = await getTrendingMovies(page, controller.signal);
          }
        }

        setFilteredMovies(response.results || []);
        // TMDB caps pagination at 500 pages
        setTotalPages(Math.min(response.total_pages || 1, 500));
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

    loadFilteredMovies();

    return () => controller.abort();
  }, [activeQuery, selectedGenreId, activeCategory, page, isDefaultOverview, retryToken]);

  // Handlers
  const handleQueryChange = (value) => {
    setSearchInput(value);
    if (value.trim() === '' && activeQuery !== '') {
      setActiveQuery('');
      setPage(1);
    }
  };

  const handleSearchSubmit = (rawQuery) => {
    const cleaned = rawQuery.trim();
    if (!cleaned) {
      setActiveQuery('');
      setPage(1);
      return;
    }
    setActiveQuery(cleaned);
    setSelectedGenreId(null);
    setActiveCategory('all');
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveQuery('');
    setPage(1);
  };

  const handleSelectGenre = (genreId) => {
    setSelectedGenreId(genreId);
    setActiveQuery('');
    setSearchInput('');
    setActiveCategory('all');
    setPage(1);
  };

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedGenreId(null);
    setActiveQuery('');
    setSearchInput('');
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    if (explorerRef.current) {
      explorerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetAllFilters = () => {
    setSearchInput('');
    setActiveQuery('');
    setSelectedGenreId(null);
    setActiveCategory('all');
    setPage(1);
  };

  const featuredMovie = homeSections.trending[0] || null;

  const selectedGenreName =
    genres.find((genre) => genre.id === selectedGenreId)?.name || '';

  const getFilteredHeading = () => {
    if (activeQuery) {
      return `Search Results for "${activeQuery}"`;
    }
    if (selectedGenreId !== null) {
      return `${selectedGenreName} Movies`;
    }
    const currentTab = CATEGORIES.find((cat) => cat.id === activeCategory);
    return `${currentTab ? currentTab.label : 'Trending'} Movies`;
  };

  return (
    <div className="home-page">
      {/* Featured Hero Movie (only shown when overview data is available) */}
      {!error && featuredMovie && (
        <HeroSection
          movie={featuredMovie}
          isInWatchlist={isInWatchlist(featuredMovie.id)}
          onToggleWatchlist={onToggleWatchlist}
        />
      )}

      <div className="container main-content" ref={explorerRef}>
        {/* Search & Filter Controls */}
        <section className="controls-panel" aria-label="Search and filter movies">
          <SearchBar
            query={searchInput}
            onQueryChange={handleQueryChange}
            onSearchSubmit={handleSearchSubmit}
            onClearSearch={handleClearSearch}
          />

          <div className="category-tabs" role="tablist" aria-label="Movie categories">
            {CATEGORIES.map((category) => {
              const isTabActive =
                activeCategory === category.id && !activeQuery && selectedGenreId === null;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isTabActive}
                  className={`category-tab ${isTabActive ? 'active' : ''}`}
                  onClick={() => handleSelectCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <GenreFilter
            genres={genres}
            selectedGenreId={selectedGenreId}
            onSelectGenre={handleSelectGenre}
          />
        </section>

        {/* Error State */}
        {error && (
          <ErrorMessage
            error={error}
            onRetry={() => setRetryToken((prev) => prev + 1)}
          />
        )}

        {/* Loading State */}
        {!error && loading && (
          <Loader type="skeleton" count={10} message="Fetching movies from TMDB..." />
        )}

        {/* Default Overview: Show Trending, Popular, Top Rated, and Upcoming Sections */}
        {!error && !loading && isDefaultOverview && (
          <div className="overview-sections">
            <MovieList
              title="Trending This Week"
              subtitle="Most talked-about films right now"
              movies={homeSections.trending.slice(0, 10)}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={onToggleWatchlist}
              headerAction={
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleSelectCategory('trending')}
                >
                  Explore All →
                </button>
              }
            />

            <MovieList
              title="Popular Movies"
              subtitle="Audience favorites across CineWorld"
              movies={homeSections.popular.slice(0, 10)}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={onToggleWatchlist}
              headerAction={
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleSelectCategory('popular')}
                >
                  Explore All →
                </button>
              }
            />

            <MovieList
              title="Top Rated"
              subtitle="Critically acclaimed classics and modern masterpieces"
              movies={homeSections.topRated.slice(0, 10)}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={onToggleWatchlist}
              headerAction={
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleSelectCategory('top_rated')}
                >
                  Explore All →
                </button>
              }
            />

            <MovieList
              title="Upcoming Releases"
              subtitle="Coming soon to theaters"
              movies={homeSections.upcoming.slice(0, 10)}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={onToggleWatchlist}
              headerAction={
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleSelectCategory('upcoming')}
                >
                  Explore All →
                </button>
              }
            />
          </div>
        )}

        {/* Paginated Search, Genre, or Single Category View */}
        {!error && !loading && !isDefaultOverview && (
          <>
            <MovieList
              title={getFilteredHeading()}
              subtitle={`Showing page ${page} of ${totalPages}`}
              movies={filteredMovies}
              isInWatchlist={isInWatchlist}
              onToggleWatchlist={onToggleWatchlist}
              emptyTitle={
                activeQuery
                  ? `No movies found for "${activeQuery}"`
                  : 'No matching movies found'
              }
              emptyMessage="Check the spelling, try another title, or reset filters to browse trending movies."
              headerAction={
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleResetAllFilters}
                >
                  ← Back to All Highlights
                </button>
              }
            />

            {filteredMovies.length > 0 && totalPages > 1 && (
              <nav className="pagination" aria-label="Movie results pagination">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page <= 1}
                >
                  ← Previous
                </button>

                <span className="pagination-info">
                  Page <strong>{page}</strong> of <strong>{totalPages}</strong>
                </span>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page >= totalPages}
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
