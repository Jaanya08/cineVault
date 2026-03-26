import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import StatBar from "../components/StatBar";
import AddEditModal from "../components/AddEditModal";
import { GENRES } from "../data";

const HomePage = ({ movies, onFavoriteToggle, onAdd, onEdit, onDelete }) => {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const navigate = useNavigate();

  /* filtering derived state */
  const filtered = movies.filter((m) => {
    const matchGenre = genre === "All" || m.genre === genre;
    const matchSearch =
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.director.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  const uniqueGenres = [...new Set(movies.map((m) => m.genre))].length;

  const handleSave = (data) => {
    if (editTarget) {
      onEdit({ ...editTarget, ...data });
    } else {
      onAdd(data);
    }
    setShowModal(false);
    setEditTarget(null);
  };

  return (
    <>
      {/* Hero banner */}
      <div className="hero">
        <span className="hero-tag">🎬 Your Personal Cinema</span>
        <h1>DISCOVER<br />GREAT FILMS</h1>
        <p>Browse, add, and manage your favourite movies. Rate them, mark favourites, and keep your personal watchlist organised.</p>
      </div>

      {/* Stats — passes data via props to StatBar */}
      <StatBar
        total={movies.length}
        favorites={movies.filter((m) => m.favorite).length}
        genres={uniqueGenres}
      />

      {/* Search */}
      <div className="search-wrap">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder=" Search by title or director…"
        />
        <button className="btn btn-gold" onClick={() => { setEditTarget(null); setShowModal(true); }}>
          + Add Movie
        </button>
      </div>

      {/* Genre filter pills */}
      <div className="pills">
        {GENRES.map((g) => (
          <button key={g} className={`pill${genre === g ? " active" : ""}`} onClick={() => setGenre(g)}>{g}</button>
        ))}
      </div>

      {/* Results header */}
      <div className="section-hd">
        <h2>All Movies</h2>
        <span>{filtered.length} title{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* MovieCard receives data as props, unidirectional flow */}
      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🎭</div>
          <h3>No movies found</h3>
          <p style={{ marginTop: ".4rem" }}>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((movie) => (
            <div key={movie.id}>
              <MovieCard
                movie={movie}
                onFavoriteToggle={onFavoriteToggle}
                onClick={(id) => navigate(`/movie/${id}`)}
              />
              {/* Edit / Delete buttons below each card */}
              <div style={{ display: "flex", gap: ".4rem", marginTop: ".5rem" }}>
                <button
                  className="btn btn-outline"
                  style={{ flex: 1, fontSize: ".75rem", padding: ".4rem" }}
                  onClick={() => { setEditTarget(movie); setShowModal(true); }}
                > Edit</button>
                <button
                  className="btn btn-danger"
                  style={{ flex: 1, fontSize: ".75rem", padding: ".4rem" }}
                  onClick={() => onDelete(movie.id)}
                >🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for CRUD */}
      {showModal && (
        <AddEditModal
          existing={editTarget}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditTarget(null); }}
        />
      )}
    </>
  );
};

export default HomePage;
