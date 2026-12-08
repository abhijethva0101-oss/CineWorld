/**
 * SearchBar.jsx
 * -------------
 * Controlled search input component that lets users search TMDB movies by title.
 *
 * Props:
 * - query: current search text state from parent
 * - onQueryChange: updates search input value as user types
 * - onSearchSubmit: handles form submission
 * - onClearSearch: clears active search and returns to browse mode
 */
const SearchBar = ({ query, onQueryChange, onSearchSubmit, onClearSearch }) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(query);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">
          🔍
        </span>
        <input
          type="search"
          className="search-input"
          placeholder="Search movies by title (e.g., Inception, Interstellar, Avatar)..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Search movies by title"
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClearSearch}
            aria-label="Clear search"
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      <button type="submit" className="btn btn-primary search-submit-btn">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
