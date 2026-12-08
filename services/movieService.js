/**
 * movieService.js
 * ----------------
 * Centralized service layer for communicating with The Movie Database (TMDB) REST API.
 * Uses the native Fetch API with async/await and ES6 module exports.
 *
 * SECURITY NOTE:
 * Vite exposes environment variables prefixed with VITE_ to the browser bundle.
 * Never treat VITE_TMDB_API_KEY as a hidden server secret, and never commit `.env` to GitHub.
 */

const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const PLACEHOLDER_KEY = 'your_tmdb_api_key_here';

/**
 * Custom error class so components can distinguish configuration errors
 * (missing API key) from network or HTTP errors.
 */
export class ApiError extends Error {
  constructor(message, code = 'API_ERROR', status = null) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Reads the TMDB API key from Vite environment variables.
 * @returns {string} Trimmed API key or empty string
 */
const getApiKey = () => {
  const rawKey = import.meta.env.VITE_TMDB_API_KEY;
  return typeof rawKey === 'string' ? rawKey.trim() : '';
};

/**
 * Checks whether a valid (non-placeholder) TMDB API key is configured.
 * @returns {boolean}
 */
export const isApiKeyConfigured = () => {
  const apiKey = getApiKey();
  return Boolean(apiKey && apiKey !== PLACEHOLDER_KEY);
};

/**
 * Builds a complete TMDB image URL from a poster or backdrop path.
 * @param {string|null} path - Image path returned by TMDB (e.g. "/abc123.jpg")
 * @param {string} size - TMDB size token (e.g. "w342", "w500", "w1280", "original")
 * @returns {string|null} Full image URL or null if no path is available
 */
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

/**
 * Generic helper to send a GET request to a TMDB endpoint.
 * Handles missing API key checks, query string construction, HTTP errors, and network failures.
 *
 * @param {string} endpoint - TMDB path starting with "/" (e.g. "/movie/popular")
 * @param {Object} params - Additional query parameters (e.g. { page: 1, query: "dune" })
 * @param {AbortSignal} [signal] - Optional AbortController signal to cancel stale requests
 * @returns {Promise<Object>} Parsed JSON response from TMDB
 */
const fetchFromTMDB = async (endpoint, params = {}, signal) => {
  const apiKey = getApiKey();

  if (!apiKey || apiKey === PLACEHOLDER_KEY) {
    throw new ApiError(
      'TMDB API key is missing. Add VITE_TMDB_API_KEY to your .env file to load live movie data.',
      'MISSING_API_KEY'
    );
  }

  // Build query parameters safely using URLSearchParams
  const searchParams = new URLSearchParams({
    api_key: apiKey,
    language: 'en-US',
    ...params,
  });

  const url = `${BASE_URL}${endpoint}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, { signal });

    if (!response.ok) {
      // Attempt to read TMDB's error status_message from the JSON body
      let serverMessage = `TMDB request failed with status ${response.status}.`;
      try {
        const errorData = await response.json();
        if (errorData && errorData.status_message) {
          serverMessage = errorData.status_message;
        }
      } catch {
        // Ignore JSON parse errors on non-JSON error responses
      }

      if (response.status === 401) {
        throw new ApiError(
          `Invalid TMDB API key (401): ${serverMessage}`,
          'INVALID_API_KEY',
          401
        );
      }

      throw new ApiError(serverMessage, 'HTTP_ERROR', response.status);
    }

    return await response.json();
  } catch (error) {
    // Re-throw AbortError untouched so useEffect cleanup can ignore cancelled fetches
    if (error.name === 'AbortError' || error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      'Network error: Unable to reach TMDB. Please check your internet connection and try again.',
      'NETWORK_ERROR'
    );
  }
};

/**
 * Fetch weekly trending movies.
 */
export const getTrendingMovies = (page = 1, signal) =>
  fetchFromTMDB('/trending/movie/week', { page }, signal);

/**
 * Fetch currently popular movies.
 */
export const getPopularMovies = (page = 1, signal) =>
  fetchFromTMDB('/movie/popular', { page }, signal);

/**
 * Fetch highest-rated movies of all time.
 */
export const getTopRatedMovies = (page = 1, signal) =>
  fetchFromTMDB('/movie/top_rated', { page }, signal);

/**
 * Fetch upcoming theatrical releases.
 */
export const getUpcomingMovies = (page = 1, signal) =>
  fetchFromTMDB('/movie/upcoming', { page }, signal);

/**
 * Search movies by title keyword.
 */
export const searchMovies = (query, page = 1, signal) =>
  fetchFromTMDB(
    '/search/movie',
    {
      query,
      page,
      include_adult: 'false',
    },
    signal
  );

/**
 * Discover movies filtered by a specific TMDB genre ID.
 */
export const getMoviesByGenre = (genreId, page = 1, signal) =>
  fetchFromTMDB(
    '/discover/movie',
    {
      with_genres: genreId,
      sort_by: 'popularity.desc',
      page,
      include_adult: 'false',
    },
    signal
  );

/**
 * Fetch official list of movie genres from TMDB.
 */
export const getGenres = (signal) =>
  fetchFromTMDB('/genre/movie/list', {}, signal);

/**
 * Fetch full details for a single movie by its TMDB ID.
 */
export const getMovieDetails = (movieId, signal) =>
  fetchFromTMDB(`/movie/${movieId}`, {}, signal);

/**
 * Fetch movies similar to the specified movie ID.
 */
export const getSimilarMovies = (movieId, page = 1, signal) =>
  fetchFromTMDB(`/movie/${movieId}/similar`, { page }, signal);

/**
 * Fetch trailers, teasers, and clips for a movie.
 */
export const getMovieVideos = (movieId, signal) =>
  fetchFromTMDB(`/movie/${movieId}/videos`, {}, signal);
