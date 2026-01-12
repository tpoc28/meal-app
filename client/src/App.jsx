import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SwipePage from './pages/SwipePage';
import MatchesPage from './pages/MatchesPage';
import RecipePage from './pages/RecipePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">🍽️ Meal Swipe</h1>
          <nav className="app-nav">
            <Link to="/" className="nav-link">Swipe</Link>
            <Link to="/matches" className="nav-link">Matches</Link>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<SwipePage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/recipe/:id" element={<RecipePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
