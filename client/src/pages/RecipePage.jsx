import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mealService } from '../services/api';
import './RecipePage.css';

function RecipePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMeal();
  }, [id]);

  const loadMeal = async () => {
    try {
      const data = await mealService.getMealById(id);
      setMeal(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load recipe. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="recipe-page">
        <div className="loading">Loading recipe...</div>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="recipe-page">
        <div className="error-message">
          <p>{error || 'Recipe not found'}</p>
          <button onClick={() => navigate('/matches')} className="btn-primary">
            Back to Matches
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="recipe-container">
        <div className="recipe-header">
          <img
            src={meal.image_url}
            alt={meal.name}
            className="recipe-image"
          />
          <div className="recipe-header-info">
            <h1 className="recipe-title">{meal.name}</h1>
            <p className="recipe-description">{meal.description}</p>
            <div className="recipe-meta">
              <span className="meta-item">
                <strong>Cuisine:</strong> {meal.cuisine}
              </span>
              <span className="meta-item">
                <strong>Difficulty:</strong> {meal.difficulty}
              </span>
              <span className="meta-item">
                <strong>Prep Time:</strong> {meal.prep_time} mins
              </span>
              <span className="meta-item">
                <strong>Cook Time:</strong> {meal.cook_time} mins
              </span>
              <span className="meta-item">
                <strong>Servings:</strong> {meal.servings}
              </span>
            </div>
          </div>
        </div>

        <div className="recipe-content">
          <section className="recipe-section">
            <h2 className="section-title">Ingredients</h2>
            <ul className="ingredients-list">
              {meal.ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section className="recipe-section">
            <h2 className="section-title">Instructions</h2>
            <ol className="instructions-list">
              {meal.instructions.map((instruction, index) => (
                <li key={index} className="instruction-item">
                  {instruction}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export default RecipePage;
