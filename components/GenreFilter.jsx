/**
 * GenreFilter.jsx
 * ---------------
 * Renders interactive genre filter pills fetched from TMDB.
 * Selecting "All Genres" clears the genre filter.
 */
const GenreFilter = ({ genres, selectedGenreId, onSelectGenre }) => {
  if (!genres || genres.length === 0) return null;

  return (
    <div className="genre-filter" role="group" aria-label="Filter movies by genre">
      <button
        type="button"
        className={`genre-pill ${selectedGenreId === null ? 'active' : ''}`}
        onClick={() => onSelectGenre(null)}
        aria-pressed={selectedGenreId === null}
      >
        All Genres
      </button>

      {genres.map((genre) => {
        const isActive = selectedGenreId === genre.id;
        return (
          <button
            key={genre.id}
            type="button"
            className={`genre-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectGenre(genre.id)}
            aria-pressed={isActive}
          >
            {genre.name}
          </button>
        );
      })}
    </div>
  );
};

export default GenreFilter;
