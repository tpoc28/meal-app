import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { mealService } from '../services/api';
import './MatchesPage.css';

function MatchesPage() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      const data = await mealService.getMatches();
      setMatches(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load matches. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="matches-page">
        <div className="loading">Loading matches...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="matches-page">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadMatches} className="btn-primary">Try Again</button>
        </div>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="matches-page">
        <div className="empty-state">
          <h2>No matches yet</h2>
          <p>Start swiping to find meals you love!</p>
          <Link to="/" className="btn btn-primary">Start Swiping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="matches-page">
      <h1 className="page-title">Your Matches</h1>
      <div className="matches-grid">
        {matches.map((meal) => (
          <Link
            key={meal.id}
            to={`/recipe/${meal.id}`}
            className="match-card"
          >
            <div className="match-image-container">
              <img
                src={meal.image_url}
                alt={meal.name}
                className="match-image"
              />
              {meal.match_count >= 3 && (
                <span className="popular-badge">🔥 Popular</span>
              )}
            </div>
            <div className="match-info">
              <h3 className="match-name">{meal.name}</h3>
              <p className="match-cuisine">{meal.cuisine}</p>
              <div className="match-meta">
                <span>⏱️ {meal.prep_time + meal.cook_time} mins</span>
                <span>{meal.difficulty}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MatchesPage;
