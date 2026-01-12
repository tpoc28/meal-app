const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS meals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    cuisine TEXT,
    difficulty TEXT,
    prep_time INTEGER,
    cook_time INTEGER,
    servings INTEGER,
    image_url TEXT,
    ingredients TEXT,
    instructions TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS swipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    meal_id INTEGER NOT NULL,
    direction TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (meal_id) REFERENCES meals(id),
    UNIQUE(user_id, meal_id)
  );

  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    meal_id INTEGER NOT NULL,
    match_count INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (meal_id) REFERENCES meals(id),
    UNIQUE(meal_id)
  );
`);

// Sample meal data
const sampleMeals = [
  {
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta with eggs, cheese, and pancetta',
    cuisine: 'Italian',
    difficulty: 'Medium',
    prep_time: 10,
    cook_time: 20,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    ingredients: JSON.stringify([
      '400g spaghetti',
      '200g pancetta or guanciale',
      '4 large eggs',
      '100g Pecorino Romano cheese',
      'Black pepper',
      'Salt'
    ]),
    instructions: JSON.stringify([
      'Bring a large pot of salted water to boil and cook spaghetti',
      'Dice pancetta and cook until crispy',
      'Beat eggs with grated cheese and black pepper',
      'Drain pasta, reserving pasta water',
      'Mix hot pasta with pancetta, then remove from heat',
      'Add egg mixture, tossing quickly (the heat will cook the eggs)',
      'Add pasta water if needed to create a creamy sauce',
      'Serve immediately with extra cheese and pepper'
    ])
  },
  {
    name: 'Chicken Tikka Masala',
    description: 'Tender chicken in a creamy, spiced tomato sauce',
    cuisine: 'Indian',
    difficulty: 'Medium',
    prep_time: 30,
    cook_time: 30,
    servings: 6,
    image_url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
    ingredients: JSON.stringify([
      '800g chicken breast, cubed',
      '1 cup yogurt',
      '2 tbsp tikka masala paste',
      '400g canned tomatoes',
      '1 cup heavy cream',
      '1 onion, diced',
      '3 cloves garlic',
      'Ginger',
      'Garam masala',
      'Cilantro'
    ]),
    instructions: JSON.stringify([
      'Marinate chicken in yogurt and tikka paste for 30 minutes',
      'Grill or pan-fry chicken until charred',
      'Sauté onions, garlic, and ginger',
      'Add spices and tomatoes, simmer 10 minutes',
      'Blend sauce until smooth',
      'Add cream and chicken, simmer 15 minutes',
      'Garnish with cilantro',
      'Serve with rice or naan'
    ])
  },
  {
    name: 'Tacos al Pastor',
    description: 'Mexican street tacos with marinated pork and pineapple',
    cuisine: 'Mexican',
    difficulty: 'Medium',
    prep_time: 45,
    cook_time: 15,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
    ingredients: JSON.stringify([
      '600g pork shoulder, thinly sliced',
      '3 dried guajillo chiles',
      '1/2 pineapple',
      '1/4 cup white vinegar',
      '3 cloves garlic',
      'Cumin, oregano, paprika',
      'Corn tortillas',
      'Cilantro and onion',
      'Lime'
    ]),
    instructions: JSON.stringify([
      'Toast and rehydrate dried chiles',
      'Blend chiles with vinegar, garlic, and spices',
      'Marinate pork for at least 2 hours',
      'Grill pineapple slices',
      'Cook pork on high heat until charred',
      'Warm tortillas',
      'Assemble tacos with pork, pineapple, onion, cilantro',
      'Serve with lime wedges'
    ])
  },
  {
    name: 'Pad Thai',
    description: 'Sweet and tangy Thai stir-fried noodles',
    cuisine: 'Thai',
    difficulty: 'Medium',
    prep_time: 20,
    cook_time: 15,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800',
    ingredients: JSON.stringify([
      '200g rice noodles',
      '200g shrimp or chicken',
      '2 eggs',
      '3 tbsp tamarind paste',
      '3 tbsp fish sauce',
      '2 tbsp sugar',
      'Bean sprouts',
      'Peanuts',
      'Green onions',
      'Lime'
    ]),
    instructions: JSON.stringify([
      'Soak rice noodles in warm water for 30 minutes',
      'Mix tamarind, fish sauce, and sugar for sauce',
      'Heat wok and cook protein',
      'Push to side, scramble eggs',
      'Add drained noodles and sauce',
      'Toss everything together',
      'Add bean sprouts and green onions',
      'Serve with peanuts and lime'
    ])
  },
  {
    name: 'Classic Burger',
    description: 'Juicy beef burger with all the fixings',
    cuisine: 'American',
    difficulty: 'Easy',
    prep_time: 15,
    cook_time: 10,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    ingredients: JSON.stringify([
      '600g ground beef (80/20)',
      '4 burger buns',
      'Lettuce',
      'Tomato',
      'Onion',
      'Pickles',
      'Cheese slices',
      'Ketchup, mustard, mayo',
      'Salt and pepper'
    ]),
    instructions: JSON.stringify([
      'Form beef into 4 patties, season with salt and pepper',
      'Heat grill or pan to medium-high',
      'Cook patties 4 minutes per side for medium',
      'Add cheese in last minute',
      'Toast buns lightly',
      'Assemble: bun, sauce, lettuce, tomato, patty, onion, pickles, top bun',
      'Serve immediately'
    ])
  },
  {
    name: 'Vegetable Stir Fry',
    description: 'Colorful mix of vegetables in savory sauce',
    cuisine: 'Asian',
    difficulty: 'Easy',
    prep_time: 15,
    cook_time: 10,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800',
    ingredients: JSON.stringify([
      'Broccoli florets',
      'Bell peppers',
      'Snap peas',
      'Carrots',
      'Mushrooms',
      '3 tbsp soy sauce',
      '1 tbsp sesame oil',
      '2 cloves garlic',
      'Ginger',
      'Cornstarch'
    ]),
    instructions: JSON.stringify([
      'Cut all vegetables into similar sizes',
      'Mix soy sauce, sesame oil, and cornstarch',
      'Heat wok to high heat',
      'Stir-fry harder vegetables first (carrots, broccoli)',
      'Add softer vegetables (peppers, mushrooms)',
      'Add garlic and ginger',
      'Pour in sauce and toss to coat',
      'Serve over rice'
    ])
  },
  {
    name: 'Margherita Pizza',
    description: 'Simple Italian pizza with tomato, mozzarella, and basil',
    cuisine: 'Italian',
    difficulty: 'Medium',
    prep_time: 90,
    cook_time: 12,
    servings: 2,
    image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
    ingredients: JSON.stringify([
      '500g pizza dough',
      '400g San Marzano tomatoes',
      '250g fresh mozzarella',
      'Fresh basil',
      'Olive oil',
      'Salt',
      'Garlic'
    ]),
    instructions: JSON.stringify([
      'Let dough come to room temperature',
      'Preheat oven to highest setting (250°C+)',
      'Crush tomatoes with salt and garlic',
      'Stretch dough into rounds',
      'Spread thin layer of tomato sauce',
      'Tear mozzarella and distribute evenly',
      'Drizzle with olive oil',
      'Bake 10-12 minutes until crust is golden',
      'Add fresh basil leaves before serving'
    ])
  },
  {
    name: 'Greek Salad',
    description: 'Fresh Mediterranean salad with feta and olives',
    cuisine: 'Greek',
    difficulty: 'Easy',
    prep_time: 15,
    cook_time: 0,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    ingredients: JSON.stringify([
      'Cucumber',
      'Tomatoes',
      'Red onion',
      'Kalamata olives',
      '200g feta cheese',
      'Olive oil',
      'Red wine vinegar',
      'Oregano',
      'Salt and pepper'
    ]),
    instructions: JSON.stringify([
      'Chop cucumber, tomatoes into chunks',
      'Slice red onion thinly',
      'Combine vegetables and olives in bowl',
      'Crumble feta on top',
      'Whisk olive oil, vinegar, oregano',
      'Pour dressing over salad',
      'Toss gently',
      'Serve immediately or chill'
    ])
  },
  {
    name: 'Beef Stroganoff',
    description: 'Tender beef in creamy mushroom sauce',
    cuisine: 'Russian',
    difficulty: 'Medium',
    prep_time: 15,
    cook_time: 30,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800',
    ingredients: JSON.stringify([
      '600g beef sirloin, sliced',
      '300g mushrooms',
      '1 onion',
      '2 cloves garlic',
      '1 cup beef broth',
      '1 cup sour cream',
      '2 tbsp flour',
      'Dijon mustard',
      'Egg noodles',
      'Butter'
    ]),
    instructions: JSON.stringify([
      'Cook egg noodles according to package',
      'Season and sear beef strips, set aside',
      'Sauté onions and mushrooms',
      'Add garlic and flour, cook 1 minute',
      'Pour in beef broth, simmer until thickened',
      'Stir in sour cream and mustard',
      'Return beef to pan, heat through',
      'Serve over egg noodles'
    ])
  },
  {
    name: 'Chicken Caesar Salad',
    description: 'Classic salad with grilled chicken and parmesan',
    cuisine: 'American',
    difficulty: 'Easy',
    prep_time: 20,
    cook_time: 15,
    servings: 4,
    image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800',
    ingredients: JSON.stringify([
      '2 chicken breasts',
      'Romaine lettuce',
      'Parmesan cheese',
      'Croutons',
      '3 anchovy fillets',
      '2 cloves garlic',
      '1 egg yolk',
      'Lemon juice',
      'Dijon mustard',
      'Olive oil'
    ]),
    instructions: JSON.stringify([
      'Grill chicken breasts, let rest',
      'Mash anchovies and garlic into paste',
      'Whisk with egg yolk, lemon, mustard',
      'Slowly drizzle in olive oil to emulsify',
      'Chop romaine lettuce',
      'Toss lettuce with dressing',
      'Add shaved parmesan and croutons',
      'Top with sliced chicken'
    ])
  }
];

// Insert sample meals if table is empty
const count = db.prepare('SELECT COUNT(*) as count FROM meals').get();
if (count.count === 0) {
  const insert = db.prepare(`
    INSERT INTO meals (name, description, cuisine, difficulty, prep_time, cook_time, servings, image_url, ingredients, instructions)
    VALUES (@name, @description, @cuisine, @difficulty, @prep_time, @cook_time, @servings, @image_url, @ingredients, @instructions)
  `);

  for (const meal of sampleMeals) {
    insert.run(meal);
  }
  console.log('Sample meals inserted');
}

// Create default user
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
if (userCount.count === 0) {
  db.prepare('INSERT INTO users (username) VALUES (?)').run('default_user');
  console.log('Default user created');
}

module.exports = db;
