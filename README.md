# Meal Swipe App

A Tinder-style meal discovery app where you can swipe on meal ideas, match with meals others love, and discover new recipes.

## Features

- 🍕 Swipe right to like meals, left to pass
- 🎯 Match with popular meals
- 📖 View detailed recipes for matched meals
- 🎨 Beautiful, responsive UI with smooth animations
- ⚡ Fast and performant

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install server dependencies:
```bash
cd server && npm install && cd ..
```

3. Install client dependencies:
```bash
cd client && npm install && cd ..
```

### Running the App

From the root directory:

```bash
npm run dev
```

This will start both the backend (port 3001) and frontend (port 5173).

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Individual Commands

- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build for production

## API Endpoints

- `GET /api/meals` - Get random meals to swipe on
- `POST /api/meals/:id/swipe` - Swipe on a meal (left/right)
- `GET /api/matches` - Get user's matched meals
- `GET /api/meals/:id` - Get meal details

## Project Structure

```
meal-app/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
├── server/           # Express backend
│   ├── db/
│   ├── routes/
│   └── server.js
└── package.json
```
