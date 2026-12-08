/**
 * ErrorMessage.jsx
 * ----------------
 * Reusable error boundary/banner component.
 * Displays a detailed setup guide when the TMDB API key is missing or invalid,
 * or a clear retryable error panel for network/HTTP failures.
 */
const ErrorMessage = ({ error, onRetry }) => {
  if (!error) return null;

  const isMissingKey = error.code === 'MISSING_API_KEY';
  const isInvalidKey = error.code === 'INVALID_API_KEY';

  return (
    <section className="error-panel" role="alert">
      <div className="error-icon" aria-hidden="true">
        {isMissingKey || isInvalidKey ? '🔑' : '⚠️'}
      </div>

      <div className="error-content">
        <h2 className="error-title">
          {isMissingKey
            ? 'TMDB API Key Setup Required'
            : isInvalidKey
              ? 'Invalid TMDB API Key'
              : 'Unable to Load Movie Data'}
        </h2>

        <p className="error-text">{error.message}</p>

        {(isMissingKey || isInvalidKey) && (
          <div className="setup-guide">
            <h3>How to configure your TMDB API key:</h3>
            <ol>
              <li>
                Create a free account and generate a v3 API key at{' '}
                <a
                  href="https://www.themoviedb.org/settings/api"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  themoviedb.org/settings/api
                </a>
                .
              </li>
              <li>
                Copy <code>.env.example</code> to <code>.env</code> in the project root folder.
              </li>
              <li>
                Set <code>VITE_TMDB_API_KEY=your_actual_api_key</code> inside <code>.env</code>.
              </li>
              <li>
                Restart the Vite development server (<code>npm run dev</code>).
              </li>
            </ol>
            <p className="security-reminder">
              <strong>Important Note:</strong> Frontend <code>VITE_*</code> variables are bundled
              into browser JavaScript and are visible in client requests. Never commit your actual{' '}
              <code>.env</code> file to GitHub.
            </p>
          </div>
        )}

        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Try Again
          </button>
        )}
      </div>
    </section>
  );
};

export default ErrorMessage;
