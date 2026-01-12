const API_BASE_URL = '/api';

export const mealService = {
  // Get random meals to swipe on
  getMeals: async (limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/meals?limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch meals');
    }
    return response.json();
  },

  // Get a specific meal by ID
  getMealById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/meals/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch meal');
    }
    return response.json();
  },

  // Swipe on a meal
  swipeMeal: async (mealId, direction) => {
    const response = await fetch(`${API_BASE_URL}/meals/${mealId}/swipe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ direction }),
    });
    if (!response.ok) {
      throw new Error('Failed to record swipe');
    }
    return response.json();
  },

  // Get user's matches
  getMatches: async () => {
    const response = await fetch(`${API_BASE_URL}/meals/user/matches`);
    if (!response.ok) {
      throw new Error('Failed to fetch matches');
    }
    return response.json();
  },
};
