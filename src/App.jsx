import { useState } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import AboutPage from "./pages/AboutPage";
import { SEED_MOVIES } from "./data";

export default function App() {
  /* useState for all movie data */
  const [movies, setMovies] = useState(SEED_MOVIES);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  /* CRUD operations */
  const handleAdd = (data) => {
    const newMovie = { ...data, id: Date.now(), favorite: false };
    setMovies((prev) => [newMovie, ...prev]);
    showToast(`✅ "${data.title}" added!`);
  };

  const handleEdit = (updated) => {
    setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    showToast(`✏️ "${updated.title}" updated!`);
  };

  const handleDelete = (id) => {
    const movie = movies.find((m) => m.id === id);
    if (!window.confirm(`Delete "${movie?.title}"?`)) return;
    setMovies((prev) => prev.filter((m) => m.id !== id));
    showToast(`🗑 "${movie?.title}" removed.`);
  };

  const handleFavoriteToggle = (id) => {
    setMovies((prev) =>
      prev.map((m) => m.id === id ? { ...m, favorite: !m.favorite } : m)
    );
    const m = movies.find((mv) => mv.id === id);
    showToast(m?.favorite ? `💔 Removed from favourites` : `❤️ Added to favourites`);
  };

  const favoriteCount = movies.filter((m) => m.favorite).length;

  return (
    <Router>
      {/* Navbar receives favoriteCount prop */}
      <Navbar favoriteCount={favoriteCount} />

      <Routes>
        {/* Route 1 — Home */}
        <Route
          path="/"
          element={
            <div className="page">
              <HomePage
                movies={movies}
                onFavoriteToggle={handleFavoriteToggle}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          }
        />
        {/* Route 2 — Movie Detail */}
        <Route
          path="/movie/:id"
          element={<MovieDetailPage movies={movies} onFavoriteToggle={handleFavoriteToggle} />}
        />
        {/* Route 3 — Favourites */}
        <Route
          path="/favorites"
          element={<FavoritesPage movies={movies} onFavoriteToggle={handleFavoriteToggle} />}
        />
        {/* Route 4 — About */}
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      {toast && <Toast message={toast} />}
    </Router>
  );
}
