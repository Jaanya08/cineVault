import { useParams, useNavigate } from "react-router-dom";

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
        <div className="detail-poster-wrapper">
          {movie.image ? (
            <img src={movie.image} alt={movie.title} className="detail-poster" />
          ) : (
             <div className="detail-poster-placeholder">
               <span className="placeholder-icon">🎬</span>
             </div>
          )}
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
              {movie.favorite ? "🤍 Remove Favourite" : "❤️ Add to Favourites"}
            </button>
            <button className="btn btn-outline" onClick={() => navigate("/")}> Home</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
