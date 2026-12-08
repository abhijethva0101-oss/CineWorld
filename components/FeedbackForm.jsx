import { useState } from 'react';

/**
 * FeedbackForm.jsx
 * ----------------
 * Controlled and validated feedback form demonstrating Unit 3 React concepts:
 * - Controlled inputs (value + onChange)
 * - Form validation with field-level error messages
 * - Form submission handling and user confirmation feedback
 */
const INITIAL_FORM = {
  name: '',
  email: '',
  category: 'UI/UX Design',
  rating: '5',
  message: '',
};

const FeedbackForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedFeedback, setSubmittedFeedback] = useState(null);

  // Validate all form fields and return an errors object
  const validate = (values) => {
    const validationErrors = {};
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName) {
      validationErrors.name = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      validationErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      validationErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(trimmedEmail)) {
      validationErrors.email = 'Please enter a valid email address (e.g. student@college.edu).';
    }

    if (!trimmedMessage) {
      validationErrors.message = 'Please enter your feedback message.';
    } else if (trimmedMessage.length < 10) {
      validationErrors.message = 'Feedback message must be at least 10 characters long.';
    }

    return validationErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    // Re-validate fields that the user has already interacted with
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const nextTouched = { ...touched, [name]: true };
    setTouched(nextTouched);
    setErrors(validate(formData));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Store submitted summary to confirm successful submission
    setSubmittedFeedback({
      name: formData.name.trim(),
      category: formData.category,
      rating: formData.rating,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    setFormData(INITIAL_FORM);
    setTouched({});
    setErrors({});
  };

  return (
    <div className="feedback-card">
      <h2 className="about-card-title">Send Feedback</h2>
      <p className="feedback-intro">
        Have suggestions to improve CineWorld? Submit your review using this validated React form.
      </p>

      {submittedFeedback && (
        <div className="form-success-banner" role="status">
          <strong>Thank you, {submittedFeedback.name}!</strong> Your{' '}
          {submittedFeedback.rating}-star feedback on{' '}
          <em>{submittedFeedback.category}</em> was recorded at{' '}
          {submittedFeedback.submittedAt}.
        </div>
      )}

      <form className="feedback-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="feedback-name">Full Name *</label>
            <input
              id="feedback-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your name"
              className={touched.name && errors.name ? 'input-error' : ''}
              aria-invalid={Boolean(touched.name && errors.name)}
            />
            {touched.name && errors.name && (
              <span className="field-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="feedback-email">Email Address *</label>
            <input
              id="feedback-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              className={touched.email && errors.email ? 'input-error' : ''}
              aria-invalid={Boolean(touched.email && errors.email)}
            />
            {touched.email && errors.email && (
              <span className="field-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="feedback-category">Feedback Topic</label>
            <select
              id="feedback-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Search & Filters">Search &amp; Filters</option>
              <option value="Movie Details & Trailers">Movie Details &amp; Trailers</option>
              <option value="Watchlist Feature">Watchlist Feature</option>
              <option value="General Suggestion">General Suggestion</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="feedback-rating">Experience Rating</label>
            <select
              id="feedback-rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              <option value="5">★★★★★ (5 - Excellent)</option>
              <option value="4">★★★★☆ (4 - Very Good)</option>
              <option value="3">★★★☆☆ (3 - Good)</option>
              <option value="2">★★☆☆☆ (2 - Fair)</option>
              <option value="1">★☆☆☆☆ (1 - Needs Work)</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="feedback-message">Your Feedback *</label>
          <textarea
            id="feedback-message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Share your thoughts about CineWorld (minimum 10 characters)..."
            className={touched.message && errors.message ? 'input-error' : ''}
            aria-invalid={Boolean(touched.message && errors.message)}
          />
          {touched.message && errors.message && (
            <span className="field-error" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
