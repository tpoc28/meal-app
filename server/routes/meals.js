const express = require('express');
const router = express.Router();
const db = require('../db/init');

// Get random meals to swipe on (excluding already swiped)
router.get('/', (req, res) => {
  try {
    const userId = 1; // Default user for now
    const limit = parseInt(req.query.limit) || 10;

    const meals = db.prepare(`
      SELECT m.*
      FROM meals m
      LEFT JOIN swipes s ON m.id = s.meal_id AND s.user_id = ?
      WHERE s.id IS NULL
      ORDER BY RANDOM()
      LIMIT ?
    `).all(userId, limit);

    // Parse JSON fields
    const parsedMeals = meals.map(meal => ({
      ...meal,
      ingredients: JSON.parse(meal.ingredients),
      instructions: JSON.parse(meal.instructions)
    }));

    res.json(parsedMeals);
  } catch (error) {
    console.error('Error fetching meals:', error);
    res.status(500).json({ error: 'Failed to fetch meals' });
  }
});

// Get a specific meal by ID
router.get('/:id', (req, res) => {
  try {
    const meal = db.prepare('SELECT * FROM meals WHERE id = ?').get(req.params.id);

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    // Parse JSON fields
    meal.ingredients = JSON.parse(meal.ingredients);
    meal.instructions = JSON.parse(meal.instructions);

    res.json(meal);
  } catch (error) {
    console.error('Error fetching meal:', error);
    res.status(500).json({ error: 'Failed to fetch meal' });
  }
});

// Swipe on a meal
router.post('/:id/swipe', (req, res) => {
  try {
    const userId = 1; // Default user
    const mealId = parseInt(req.params.id);
    const { direction } = req.body; // 'left' or 'right'

    if (!['left', 'right'].includes(direction)) {
      return res.status(400).json({ error: 'Invalid swipe direction' });
    }

    // Record the swipe
    db.prepare(`
      INSERT INTO swipes (user_id, meal_id, direction)
      VALUES (?, ?, ?)
      ON CONFLICT(user_id, meal_id) DO UPDATE SET direction = ?
    `).run(userId, mealId, direction, direction);

    // If swiped right, increment match count
    if (direction === 'right') {
      db.prepare(`
        INSERT INTO matches (meal_id, match_count)
        VALUES (?, 1)
        ON CONFLICT(meal_id) DO UPDATE SET match_count = match_count + 1
      `).run(mealId);

      // Check if this is a match (arbitrary threshold: 3+ swipes right)
      const match = db.prepare(`
        SELECT match_count FROM matches WHERE meal_id = ?
      `).get(mealId);

      if (match && match.match_count >= 3) {
        return res.json({
          success: true,
          match: true,
          message: 'It\'s a match! This meal is popular!'
        });
      }
    }

    res.json({ success: true, match: false });
  } catch (error) {
    console.error('Error recording swipe:', error);
    res.status(500).json({ error: 'Failed to record swipe' });
  }
});

// Get user's matches (meals swiped right)
router.get('/user/matches', (req, res) => {
  try {
    const userId = 1; // Default user

    const matches = db.prepare(`
      SELECT m.*, s.created_at as matched_at, ma.match_count
      FROM meals m
      INNER JOIN swipes s ON m.id = s.meal_id
      LEFT JOIN matches ma ON m.id = ma.meal_id
      WHERE s.user_id = ? AND s.direction = 'right'
      ORDER BY s.created_at DESC
    `).all(userId);

    // Parse JSON fields
    const parsedMatches = matches.map(meal => ({
      ...meal,
      ingredients: JSON.parse(meal.ingredients),
      instructions: JSON.parse(meal.instructions)
    }));

    res.json(parsedMatches);
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

module.exports = router;
