/**
 * Loader.jsx
 * ----------
 * Reusable loading indicator supporting:
 * - "skeleton": animated card grid placeholders matching MovieCard layout
 * - "spinner": centered spinner for single-page / detail loading states
 */
const Loader = ({ type = 'skeleton', count = 10, message = 'Loading movies...' }) => {
  if (type === 'spinner') {
    return (
      <div className="loader-spinner-wrap" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p className="loader-message">{message}</p>
      </div>
    );
  }

  // Create an array of skeleton placeholders using Array.from
  const skeletons = Array.from({ length: count }, (_, index) => index);

  return (
    <div className="movie-grid" role="status" aria-label={message}>
      {skeletons.map((item) => (
        <div key={item} className="skeleton-card" aria-hidden="true">
          <div className="skeleton-poster shimmer" />
          <div className="skeleton-body">
            <div className="skeleton-line title shimmer" />
            <div className="skeleton-line meta shimmer" />
            <div className="skeleton-actions">
              <div className="skeleton-btn shimmer" />
              <div className="skeleton-btn shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loader;
