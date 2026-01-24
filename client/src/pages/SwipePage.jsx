import { useState, useEffect } from 'react';
import { mealService } from '../services/api';
import './SwipePage.css';

function SwipePage() {
  const [meals, setMeals] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMatch, setShowMatch] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);

  useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = async () => {
    try {
      const meals = await mealService.getMeals(10);
      setMeals(meals);
      setLoading(false);
    } catch (err) {
      setError('Failed to load meals. Please try again.');
      setLoading(false);
    }
  };

  const handleSwipe = async (direction) => {
    if (currentIndex >= meals.length) return;

    const currentMeal = meals[currentIndex];
    setIsAnimating(true);
    setSwipeDirection(direction);

    try {
      const result = await mealService.swipeMeal(currentMeal.id, direction);

      if (result.match) {
        setShowMatch(true);
        setTimeout(() => setShowMatch(false), 2000);
      }

      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        setSwipeDirection(null);
      }, 300);
    } catch (error) {
      console.error('Error swiping:', error);
    } finally {
      setIsAnimating(false);
    }
  };

  const handleSwipeLeft = () => handleSwipe('left');
  const handleSwipeRight = () => handleSwipe('right');

  if (loading) {
    return (
      <div className="swipe-page">
        <div className="loading">Loading meals...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="swipe-page">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadMeals} className="btn-primary">Try Again</button>
        </div>
      </div>
    );
  }

  if (meals.length === 0) {
    return (
      <div className="swipe-page">
        <div className="empty-state">
          <h2>No more meals!</h2>
          <p>You've swiped through all available meals.</p>
          <button onClick={loadMeals} className="btn btn-primary">
            Load More Meals
          </button>
        </div>
      </div>
    );
  }

  const currentMeal = meals[currentIndex];

  return (
    <div className="swipe-page">
      <div className="swipe-container">
        {currentMeal && (
          <div className="meal-card" style={{ transform: `translateX(${swipeDirection}px) rotate(${swipeDirection * 0.1}deg)` }}>
            <div className="meal-image-container">
              <img
                src={currentMeal.image_url}
                alt={currentMeal.name}
                className="meal-image"
              />
              <div className="meal-overlay">
                <h2 className="meal-name">{currentMeal.name}</h2>
                <p className="meal-cuisine">{currentMeal.cuisine}</p>
              </div>
            </div>

            <div className="meal-info">
              <p className="meal-description">{currentMeal.description}</p>

              <div className="meal-meta">
                <span className="meal-tag">⏱️ {currentMeal.prep_time + currentMeal.cook_time} mins</span>
                <span className="meal-tag">👥 {currentMeal.servings} servings</span>
                <span className="meal-tag">{currentMeal.difficulty}</span>
              </div>
            </div>

            <div className="swipe-actions">
              <button
                className="swipe-btn swipe-btn-pass"
                onClick={() => handleSwipe('left')}
                disabled={isAnimating}
              >
                ✕
              </button>
              <button
                className="swipe-btn swipe-btn-right"
                onClick={() => handleSwipe('right')}
                disabled={isAnimating}
              >
                ❤️
              </button>
            </div>
          </div>
        )}

        {showMatch && (
          <div className="match-popup">
            <div className="match-content">
              <h2>🎉 It's a Match!</h2>
              <p>This meal is super popular!</p>
              <button onClick={() => setShowMatch(false)} className="btn-primary">
                Continue Swiping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SwipePage;
