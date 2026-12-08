import FeedbackForm from '../components/FeedbackForm';

/**
 * About.jsx
 * ---------
 * Academic & project documentation page displaying project overview,
 * objectives, technology stack, TMDB API details, developer profile,
 * and a validated React FeedbackForm component.
 */
const About = () => {
  const technologies = [
    { name: 'React.js (Hooks)', role: 'Component architecture, useState, useEffect, props' },
    { name: 'Vite', role: 'Fast ES6 module bundler & development server' },
    { name: 'React Router DOM', role: 'Client-side routing across 4 pages' },
    { name: 'CSS3 (Custom Properties)', role: 'Responsive grid layout & dark/light theme' },
    { name: 'Fetch API (async/await)', role: 'Asynchronous REST API integration' },
    { name: 'TMDB API v3', role: 'Live movie metadata, genres, trailers & search' },
    { name: 'Web Storage (localStorage)', role: 'Persistent Watchlist & theme preferences' },
  ];

  return (
    <div className="container main-content about-page">
      <section className="page-header-card">
        <div>
          <h1 className="page-title">About CineWorld</h1>
          <p className="page-subtitle">
            Semester III Academic Project — Dynamic Web Development with React.js
          </p>
        </div>
      </section>

      <div className="about-grid">
        <article className="about-card">
          <h2 className="about-card-title">Project Introduction</h2>
          <p>
            <strong>CineWorld – Movie Explorer</strong> is a responsive single-page web
            application designed for discovering films across Trending, Popular, Top Rated,
            and Upcoming categories. Users can search titles in real time, filter by genre,
            inspect full movie details with trailers and recommendations, toggle between
            dark and light themes, and curate a persistent personal Watchlist.
          </p>
        </article>

        <article className="about-card">
          <h2 className="about-card-title">Project Objectives</h2>
          <ul className="about-list">
            <li>Apply Modern ES6+ JavaScript (arrow functions, destructuring, modules).</li>
            <li>Design reusable, modular React functional components with clean props.</li>
            <li>Manage UI state, controlled inputs, and form validation using React Hooks.</li>
            <li>Implement multi-page navigation with React Router and dynamic route params.</li>
            <li>Integrate a live REST API with loading skeletons and resilient error handling.</li>
          </ul>
        </article>

        <article className="about-card">
          <h2 className="about-card-title">Technologies Used</h2>
          <ul className="tech-list">
            {technologies.map((tech) => (
              <li key={tech.name}>
                <strong>{tech.name}:</strong> <span>{tech.role}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="about-card">
          <h2 className="about-card-title">TMDB API &amp; Security Information</h2>
          <p>
            CineWorld connects to{' '}
            <a
              href="https://developer.themoviedb.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              The Movie Database (TMDB) REST API
            </a>{' '}
            via a dedicated <code>src/services/movieService.js</code> service layer using{' '}
            <code>fetch</code> and <code>async/await</code>.
          </p>
          <p className="about-note">
            <strong>Security Note:</strong> The API key is configured via{' '}
            <code>VITE_TMDB_API_KEY</code> in <code>.env</code> (excluded by{' '}
            <code>.gitignore</code>). Because Vite embeds <code>VITE_*</code> variables into
            the frontend browser bundle, they are visible in network requests and must never be
            treated as secret credentials.
          </p>
        </article>

        <article className="about-card developer-card">
          <h2 className="about-card-title">Developer Information</h2>
          <div className="developer-meta">
            <p>
              <strong>Course:</strong> Integrated M.Sc. IT (AI &amp; ML) – Semester III (Dynamic
              Web Development with React.js)
            </p>
            <p>
              <strong>Project Title:</strong> CineWorld – Professional Movie Explorer
            </p>
            <p>
              <strong>Developer:</strong> Abhi Jethva
            </p>
            <p>
              <strong>Institution:</strong> Gandhinagar Institute of Computer Science and
              Applications, Gandhinagar University
            </p>
            <p>
              <strong>Deployment Target:</strong> GitHub &amp; Netlify
            </p>
          </div>
        </article>
      </div>

      {/* Controlled & Validated Feedback Form (Unit 3 Requirement) */}
      <FeedbackForm />
    </div>
  );
};

export default About;
