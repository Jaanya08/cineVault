
/*
  BCSE203E: WEB PROGRAMMING — LAB ASSESSMENT 5
  Movie App — ReactJS Single-File Submission
  Covers: Parts A (Components & JSX), B (useState CRUD),
          C (Props & Data Flow), D (React Router),
          E (Mini App Functionality), F (Styling)
*/

import { useState, useEffect } from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

/* ─────────────────────────────────────────────
   GLOBAL STYLES  (injected once via <style>)
───────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #0a0a0f;
      --surface:  #111118;
      --card:     #16161f;
      --border:   #2a2a3a;
      --gold:     #f5c518;
      --accent:   #e05c2a;
      --text:     #e8e8f0;
      --muted:    #7a7a9a;
      --font-display: 'Bebas Neue', cursive;
      --font-body:    'DM Sans', sans-serif;
      --radius:   12px;
      --shadow:   0 8px 32px rgba(0,0,0,.55);
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-body);
      min-height: 100vh;
    }

    /* scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--surface); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    a { text-decoration: none; color: inherit; }

    /* NAV */
    .nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(10,10,15,.85);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 2rem; height: 60px;
    }
    .nav-logo {
      font-family: var(--font-display);
      font-size: 1.8rem;
      letter-spacing: .08em;
      color: var(--gold);
    }
    .nav-logo span { color: var(--accent); }
    .nav-links { display: flex; gap: 1.6rem; }
    .nav-links a {
      font-size: .9rem; font-weight: 500;
      color: var(--muted);
      transition: color .2s;
      padding: 4px 0;
      border-bottom: 2px solid transparent;
    }
    .nav-links a:hover,
    .nav-links a.active { color: var(--text); border-bottom-color: var(--gold); }

    /* PAGE WRAPPER */
    .page { max-width: 1200px; margin: 0 auto; padding: 2.5rem 1.5rem; }

    /* HERO */
    .hero {
      position: relative;
      border-radius: var(--radius);
      overflow: hidden;
      padding: 4rem 3rem;
      margin-bottom: 3rem;
      background: linear-gradient(135deg, #1a1020 0%, #0d1a2e 60%, #0a0a0f 100%);
      border: 1px solid var(--border);
    }
    .hero::before {
      content: '';
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 30% 50%, rgba(245,197,24,.07) 0%, transparent 60%),
                  radial-gradient(ellipse at 70% 30%, rgba(224,92,42,.06) 0%, transparent 55%);
    }
    .hero-tag {
      display: inline-block;
      background: var(--accent);
      color: #fff;
      font-size: .7rem; font-weight: 600;
      letter-spacing: .12em; text-transform: uppercase;
      padding: 3px 10px; border-radius: 4px;
      margin-bottom: 1rem;
    }
    .hero h1 {
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 6vw, 5rem);
      line-height: 1;
      letter-spacing: .04em;
      margin-bottom: .8rem;
    }
    .hero p { color: var(--muted); max-width: 520px; line-height: 1.7; }

    /* SEARCH BAR */
    .search-wrap {
      display: flex; gap: .75rem;
      margin-bottom: 2.5rem;
    }
    .search-wrap input {
      flex: 1;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      font-family: var(--font-body);
      font-size: .95rem;
      padding: .7rem 1.1rem;
      border-radius: var(--radius);
      outline: none;
      transition: border-color .2s;
    }
    .search-wrap input:focus { border-color: var(--gold); }
    .search-wrap input::placeholder { color: var(--muted); }

    /* FILTER PILLS */
    .pills {
      display: flex; flex-wrap: wrap; gap: .5rem;
      margin-bottom: 2rem;
    }
    .pill {
      cursor: pointer;
      padding: 5px 14px;
      border-radius: 999px;
      border: 1px solid var(--border);
      font-size: .8rem; font-weight: 500;
      color: var(--muted);
      background: transparent;
      transition: all .2s;
    }
    .pill:hover { border-color: var(--gold); color: var(--gold); }
    .pill.active { background: var(--gold); border-color: var(--gold); color: #111; }

    /* GRID */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      gap: 1.4rem;
    }

    /* MOVIE CARD */
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      cursor: pointer;
      transition: transform .22s, box-shadow .22s, border-color .22s;
      position: relative;
    }
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 16px 40px rgba(0,0,0,.6);
      border-color: var(--gold);
    }
    .card-poster {
      width: 100%; aspect-ratio: 2/3;
      object-fit: cover;
      display: block;
      background: var(--surface);
    }
    .card-poster-placeholder {
      width: 100%; aspect-ratio: 2/3;
      background: linear-gradient(145deg, #1c1c28, #111118);
      display: flex; align-items: center; justify-content: center;
      font-size: 3.5rem;
    }
    .card-badge {
      position: absolute; top: 8px; right: 8px;
      background: rgba(0,0,0,.75);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(245,197,24,.4);
      color: var(--gold);
      font-size: .72rem; font-weight: 600;
      padding: 2px 7px; border-radius: 6px;
    }
    .card-fav-btn {
      position: absolute; top: 8px; left: 8px;
      background: rgba(0,0,0,.65);
      backdrop-filter: blur(6px);
      border: none; cursor: pointer;
      font-size: 1rem; border-radius: 50%;
      width: 28px; height: 28px;
      display: flex; align-items: center; justify-content: center;
      transition: transform .2s;
    }
    .card-fav-btn:hover { transform: scale(1.2); }
    .card-body { padding: .85rem; }
    .card-title {
      font-weight: 600; font-size: .88rem;
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: .3rem;
    }
    .card-meta { color: var(--muted); font-size: .75rem; }
    .card-genre {
      display: inline-block;
      margin-top: .4rem;
      font-size: .68rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: .08em;
      color: var(--accent);
    }

    /* SECTION HEADER */
    .section-hd {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 1.4rem;
    }
    .section-hd h2 {
      font-family: var(--font-display);
      font-size: 1.8rem; letter-spacing: .04em;
    }
    .section-hd span { color: var(--muted); font-size: .82rem; }

    /* BUTTON */
    .btn {
      display: inline-flex; align-items: center; gap: .4rem;
      padding: .65rem 1.3rem;
      border-radius: var(--radius);
      font-family: var(--font-body);
      font-size: .85rem; font-weight: 600;
      cursor: pointer; border: none;
      transition: all .2s;
    }
    .btn-gold { background: var(--gold); color: #111; }
    .btn-gold:hover { background: #e8b800; transform: translateY(-1px); }
    .btn-outline {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text);
    }
    .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
    .btn-danger { background: #c0392b; color: #fff; }
    .btn-danger:hover { background: #e74c3c; }

    /* MODAL */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 200;
      background: rgba(0,0,0,.82);
      backdrop-filter: blur(6px);
      display: flex; align-items: center; justify-content: center;
      padding: 1rem;
      animation: fadeIn .2s ease;
    }
    @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
    .modal {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      width: 100%; max-width: 520px;
      padding: 2rem;
      box-shadow: var(--shadow);
      animation: slideUp .25s ease;
    }
    @keyframes slideUp { from { transform: translateY(30px); opacity:0 } to { transform: translateY(0); opacity:1 } }
    .modal h3 {
      font-family: var(--font-display);
      font-size: 1.6rem; letter-spacing: .04em;
      margin-bottom: 1.3rem;
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: .85rem;
      margin-bottom: 1.2rem;
    }
    .form-grid .span2 { grid-column: 1/-1; }
    .field label {
      display: block;
      font-size: .75rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: .08em;
      color: var(--muted);
      margin-bottom: .35rem;
    }
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text);
      font-family: var(--font-body);
      font-size: .9rem;
      padding: .6rem .9rem;
      border-radius: 8px;
      outline: none;
      transition: border-color .2s;
    }
    .field textarea { resize: vertical; min-height: 80px; }
    .field input:focus,
    .field select:focus,
    .field textarea:focus { border-color: var(--gold); }
    .field select option { background: var(--card); }
    .modal-actions { display: flex; gap: .7rem; justify-content: flex-end; }

    /* DETAIL PAGE */
    .detail-back {
      display: inline-flex; align-items: center; gap: .4rem;
      color: var(--muted); font-size: .85rem;
      margin-bottom: 1.8rem;
      cursor: pointer;
      transition: color .2s;
    }
    .detail-back:hover { color: var(--text); }
    .detail-wrap {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 2.5rem;
      align-items: start;
    }
    @media (max-width: 640px) {
      .detail-wrap { grid-template-columns: 1fr; }
    }
    .detail-poster {
      width: 100%; border-radius: var(--radius);
      border: 1px solid var(--border);
      aspect-ratio: 2/3; object-fit: cover;
      background: var(--surface);
    }
    .detail-poster-placeholder {
      width: 100%; aspect-ratio: 2/3;
      background: linear-gradient(145deg, #1c1c28, #111118);
      border-radius: var(--radius);
      display: flex; align-items: center; justify-content: center;
      font-size: 6rem;
      border: 1px solid var(--border);
    }
    .detail-genre-tag {
      display: inline-block;
      background: rgba(224,92,42,.15);
      border: 1px solid rgba(224,92,42,.35);
      color: var(--accent);
      font-size: .72rem; font-weight: 600;
      text-transform: uppercase; letter-spacing: .1em;
      padding: 3px 10px; border-radius: 4px;
      margin-bottom: .85rem;
    }
    .detail-title {
      font-family: var(--font-display);
      font-size: clamp(2rem, 4vw, 3.2rem);
      letter-spacing: .03em;
      line-height: 1.05;
      margin-bottom: .7rem;
    }
    .detail-meta {
      display: flex; flex-wrap: wrap; gap: .5rem 1.2rem;
      color: var(--muted); font-size: .85rem;
      margin-bottom: 1.2rem;
    }
    .detail-meta strong { color: var(--text); }
    .detail-rating {
      display: inline-flex; align-items: center; gap: .35rem;
      background: rgba(245,197,24,.12);
      border: 1px solid rgba(245,197,24,.3);
      color: var(--gold);
      font-weight: 600; font-size: 1rem;
      padding: .35rem .85rem;
      border-radius: 8px;
      margin-bottom: 1.2rem;
    }
    .detail-desc {
      line-height: 1.8; color: var(--muted);
      margin-bottom: 1.5rem;
      font-size: .95rem;
    }
    .detail-actions { display: flex; gap: .7rem; flex-wrap: wrap; }

    /* ABOUT PAGE */
    .about-hero {
      text-align: center;
      padding: 4rem 2rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      margin-bottom: 2.5rem;
      background: linear-gradient(135deg, #13131e, #0e1520);
      position: relative; overflow: hidden;
    }
    .about-hero::after {
      content: '🎬';
      position: absolute;
      font-size: 12rem; opacity: .04;
      bottom: -2rem; right: 1rem;
    }
    .about-hero h1 {
      font-family: var(--font-display);
      font-size: 3.5rem; letter-spacing: .05em;
      margin-bottom: .6rem;
    }
    .about-cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1.2rem;
    }
    .about-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
    }
    .about-card-icon { font-size: 2rem; margin-bottom: .7rem; }
    .about-card h3 {
      font-family: var(--font-display);
      font-size: 1.2rem; letter-spacing: .04em;
      margin-bottom: .4rem;
    }
    .about-card p { color: var(--muted); font-size: .85rem; line-height: 1.6; }

    /* FAVORITES PAGE */
    .empty {
      text-align: center;
      padding: 5rem 2rem;
      color: var(--muted);
    }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; }
    .empty h3 {
      font-family: var(--font-display);
      font-size: 1.8rem; margin-bottom: .5rem;
    }

    /* STARS */
    .stars { color: var(--gold); font-size: .85rem; letter-spacing: .1em; }

    /* TOAST */
    .toast {
      position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 999;
      background: var(--surface);
      border: 1px solid var(--border);
      border-left: 4px solid var(--gold);
      color: var(--text);
      padding: .8rem 1.2rem;
      border-radius: var(--radius);
      font-size: .85rem;
      box-shadow: var(--shadow);
      animation: toastIn .3s ease;
    }
    @keyframes toastIn { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:translateY(0) } }

    /* STATS BAR */
    .stats-bar {
      display: flex; gap: 1.5rem; flex-wrap: wrap;
      margin-bottom: 2.5rem;
    }
    .stat {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: .9rem 1.4rem;
      flex: 1; min-width: 110px;
    }
    .stat-num {
      font-family: var(--font-display);
      font-size: 1.8rem; color: var(--gold);
    }
    .stat-label { color: var(--muted); font-size: .75rem; margin-top: .1rem; }
  `}</style>
);

/* ─────────────────────────────────────────────
   SEED DATA
───────────────────────────────────────────── */
const SEED_MOVIES = [
  { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8, director: "Christopher Nolan", description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", emoji: "🌀", favorite: false },
  { id: 2, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0, director: "Christopher Nolan", description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.", emoji: "🦇", favorite: false },
  { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.6, director: "Christopher Nolan", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", emoji: "🪐", favorite: false },
  { id: 4, title: "Parasite", year: 2019, genre: "Thriller", rating: 8.5, director: "Bong Joon-ho", description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", emoji: "🏚️", favorite: false },
  { id: 5, title: "The Godfather", year: 1972, genre: "Drama", rating: 9.2, director: "Francis Ford Coppola", description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.", emoji: "🌹", favorite: false },
  { id: 6, title: "Mad Max: Fury Road", year: 2015, genre: "Action", rating: 8.1, director: "George Miller", description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland.", emoji: "🔥", favorite: false },
  { id: 7, title: "Spirited Away", year: 2001, genre: "Animation", rating: 8.6, director: "Hayao Miyazaki", description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.", emoji: "🐉", favorite: false },
  { id: 8, title: "Pulp Fiction", year: 1994, genre: "Crime", rating: 8.9, director: "Quentin Tarantino", description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of bandits intertwine in four tales of violence and redemption.", emoji: "💼", favorite: false },
];

const GENRES = ["All", "Action", "Sci-Fi", "Drama", "Thriller", "Crime", "Animation", "Horror", "Romance", "Comedy"];

/* ─────────────────────────────────────────────
   PART A: REUSABLE COMPONENTS (JSX)
───────────────────────────────────────────── */

/** Component 1: Navbar */
const Navbar = ({ favoriteCount }) => {
  const [activePath, setActivePath] = useState(window.location.hash || "#/");
  useEffect(() => {
    const handler = () => setActivePath(window.location.hash);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <nav className="nav">
      <div className="nav-logo">CINE<span>VAULT</span></div>
      <div className="nav-links">
        <Link to="/" className={activePath === "#/" ? "active" : ""} onClick={() => setActivePath("#/")}>🏠 Home</Link>
        <Link to="/favorites" className={activePath === "#/favorites" ? "active" : ""} onClick={() => setActivePath("#/favorites")}>
          ❤️ Favorites {favoriteCount > 0 && `(${favoriteCount})`}
        </Link>
        <Link to="/about" className={activePath === "#/about" ? "active" : ""} onClick={() => setActivePath("#/about")}>ℹ️ About</Link>
      </div>
    </nav>
  );
};

/** Component 2: MovieCard — receives props from parent */
const MovieCard = ({ movie, onFavoriteToggle, onClick }) => {
  const stars = Math.round(movie.rating / 2);
  return (
    <div className="card" onClick={() => onClick(movie.id)}>
      <div className="card-poster-placeholder" style={{ fontSize: "3.5rem" }}>
        {movie.emoji}
      </div>
      <span className="card-badge">⭐ {movie.rating}</span>
      <button
        className="card-fav-btn"
        onClick={(e) => { e.stopPropagation(); onFavoriteToggle(movie.id); }}
        title={movie.favorite ? "Remove from favorites" : "Add to favorites"}
      >
        {movie.favorite ? "❤️" : "🤍"}
      </button>
      <div className="card-body">
        <div className="card-title">{movie.title}</div>
        <div className="card-meta">{movie.year} · {movie.director.split(" ").slice(-1)[0]}</div>
        <span className="card-genre">{movie.genre}</span>
        <div className="stars" style={{ marginTop: ".4rem" }}>
          {"★".repeat(stars)}{"☆".repeat(5 - stars)}
        </div>
      </div>
    </div>
  );
};

/** Component 3: StatBar — pure presentational, uses props */
const StatBar = ({ total, favorites, genres }) => (
  <div className="stats-bar">
    <div className="stat">
      <div className="stat-num">{total}</div>
      <div className="stat-label">Total Movies</div>
    </div>
    <div className="stat">
      <div className="stat-num">{favorites}</div>
      <div className="stat-label">Favourites</div>
    </div>
    <div className="stat">
      <div className="stat-num">{genres}</div>
      <div className="stat-label">Genres</div>
    </div>
  </div>
);

/** Component 4: AddEditModal — form to Add/Edit movies */
const AddEditModal = ({ existing, onSave, onClose }) => {
  const [form, setForm] = useState(
    existing || { title: "", year: new Date().getFullYear(), genre: "Action", rating: 7.5, director: "", description: "", emoji: "🎬" }
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.title.trim() || !form.director.trim()) return alert("Title and Director are required.");
    onSave({ ...form, rating: parseFloat(form.rating), year: parseInt(form.year) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{existing ? "✏️ Edit Movie" : "➕ Add Movie"}</h3>
        <div className="form-grid">
          <div className="field span2">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Movie title…" />
          </div>
          <div className="field">
            <label>Director</label>
            <input name="director" value={form.director} onChange={handleChange} placeholder="Director name…" />
          </div>
          <div className="field">
            <label>Year</label>
            <input name="year" type="number" value={form.year} onChange={handleChange} min="1900" max="2030" />
          </div>
          <div className="field">
            <label>Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange}>
              {GENRES.filter(g => g !== "All").map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Rating (1–10)</label>
            <input name="rating" type="number" step="0.1" min="1" max="10" value={form.rating} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Emoji Icon</label>
            <input name="emoji" value={form.emoji} onChange={handleChange} placeholder="🎬" maxLength={2} />
          </div>
          <div className="field span2">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Brief plot description…" />
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-gold" onClick={handleSubmit}>
            {existing ? "Save Changes" : "Add Movie"}
          </button>
        </div>
      </div>
    </div>
  );
};

/** Component 5: Toast notification */
const Toast = ({ message }) => <div className="toast">{message}</div>;

/* ─────────────────────────────────────────────
   PART D: PAGES (React Router routes)
───────────────────────────────────────────── */

/** HOME PAGE */
const HomePage = ({ movies, onFavoriteToggle, onAdd, onEdit, onDelete }) => {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const navigate = useNavigate();

  /* Part B: filtering derived state */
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

      {/* Stats — Part C: passes data via props to StatBar */}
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
          placeholder="🔍 Search by title or director…"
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

      {/* Part C: MovieCard receives data as props, unidirectional flow */}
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
                >✏️ Edit</button>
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

      {/* Part B: Modal for CRUD */}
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

/** MOVIE DETAIL PAGE */
const MovieDetailPage = ({ movies, onFavoriteToggle }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return (
    <div className="page">
      <div className="empty">
        <div className="empty-icon">❓</div>
        <h3>Movie not found</h3>
        <button className="btn btn-gold" style={{ marginTop: "1rem" }} onClick={() => navigate("/")}>← Back Home</button>
      </div>
    </div>
  );

  const stars = Math.round(movie.rating / 2);

  return (
    <div className="page">
      <div className="detail-back" onClick={() => navigate(-1)}>← Back</div>
      <div className="detail-wrap">
        <div>
          <div className="detail-poster-placeholder">{movie.emoji}</div>
        </div>
        <div>
          <span className="detail-genre-tag">{movie.genre}</span>
          <h1 className="detail-title">{movie.title}</h1>
          <div className="detail-meta">
            <span><strong>{movie.year}</strong></span>
            <span>Director: <strong>{movie.director}</strong></span>
          </div>
          <div className="detail-rating">
            ⭐ {movie.rating} / 10
          </div>
          <div className="stars" style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>
            {"★".repeat(stars)}{"☆".repeat(5 - stars)}
          </div>
          <p className="detail-desc">{movie.description || "No description available."}</p>
          <div className="detail-actions">
            <button
              className="btn btn-gold"
              onClick={() => onFavoriteToggle(movie.id)}
            >
              {movie.favorite ? "❤️ Remove Favourite" : "🤍 Add to Favourites"}
            </button>
            <button className="btn btn-outline" onClick={() => navigate("/")}>🏠 Home</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/** FAVORITES PAGE */
const FavoritesPage = ({ movies, onFavoriteToggle }) => {
  const navigate = useNavigate();
  const favs = movies.filter((m) => m.favorite);

  return (
    <div className="page">
      <div className="section-hd">
        <h2>❤️ Favourites</h2>
        <span>{favs.length} saved</span>
      </div>
      {favs.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">💔</div>
          <h3>No favourites yet</h3>
          <p style={{ marginTop: ".4rem" }}>Tap the heart icon on any movie to save it here.</p>
          <button className="btn btn-gold" style={{ marginTop: "1.2rem" }} onClick={() => navigate("/")}>Browse Movies</button>
        </div>
      ) : (
        <div className="grid">
          {favs.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onFavoriteToggle={onFavoriteToggle}
              onClick={(id) => navigate(`/movie/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/** ABOUT PAGE */
const AboutPage = () => (
  <div className="page">
    <div className="about-hero">
      <h1>ABOUT CINEVAULT</h1>
      <p style={{ color: "var(--muted)", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
        A personal movie management app built with React, demonstrating components, state management, routing and clean UI design.
      </p>
    </div>

    <div className="section-hd"><h2>Features</h2></div>
    <div className="about-cards">
      {[
        { icon: "⚛️", title: "React Components", desc: "Modular reusable components built with JSX — Navbar, MovieCard, StatBar, Modal, and Toast." },
        { icon: "🗄️", title: "State Management", desc: "useState Hook manages the movie list with full CRUD: Add, Edit, Delete, and Favourite toggle." },
        { icon: "📡", title: "Props & Data Flow", desc: "Unidirectional data flow — state lives in App, flows down to components via props, events bubble up." },
        { icon: "🗺️", title: "React Router", desc: "Client-side routing across Home, Movie Detail, Favourites, and About pages with HashRouter." },
        { icon: "🎨", title: "UI Design", desc: "Dark cinema aesthetic with Bebas Neue display font, gold accents, smooth animations, and a responsive grid." },
        { icon: "🔍", title: "Search & Filter", desc: "Real-time search by title or director combined with genre pill filters for quick discovery." },
      ].map(({ icon, title, desc }) => (
        <div className="about-card" key={title}>
          <div className="about-card-icon">{icon}</div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
      ))}
    </div>

    <div style={{ marginTop: "2.5rem", padding: "1.5rem", background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", color: "var(--muted)", fontSize: ".82rem", lineHeight: 1.7 }}>
      <strong style={{ color: "var(--text)" }}>BCSE203E: Web Programming — Lab Assessment 5</strong><br />
      Built with: React 18 · React Router DOM v6 · useState Hook · JSX · CSS Custom Properties<br />
      Parts covered: A (Components &amp; JSX) · B (State / CRUD) · C (Props) · D (Routing) · E (Functionality) · F (Styling)
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   ROOT APP  — Part B: global useState
───────────────────────────────────────────── */
export default function App() {
  /* Part B: useState for all movie data */
  const [movies, setMovies] = useState(SEED_MOVIES);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  /* Part B: CRUD operations */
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
      <GlobalStyle />
      {/* Part C: Navbar receives favoriteCount prop */}
      <Navbar favoriteCount={favoriteCount} />

      <Routes>
        {/* Part D: Route 1 — Home */}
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
        {/* Part D: Route 2 — Movie Detail */}
        <Route
          path="/movie/:id"
          element={<MovieDetailPage movies={movies} onFavoriteToggle={handleFavoriteToggle} />}
        />
        {/* Part D: Route 3 — Favourites */}
        <Route
          path="/favorites"
          element={<FavoritesPage movies={movies} onFavoriteToggle={handleFavoriteToggle} />}
        />
        {/* Part D: Route 4 — About */}
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      {toast && <Toast message={toast} />}
    </Router>
  );
}
