const MovieCard = ({ movie, onFavoriteToggle, onClick }) => {
  const stars = Math.round(movie.rating / 2);
  return (
    <div className="card" onClick={() => onClick(movie.id)}>
      {movie.image ? (
        <img src={movie.image} alt={movie.title} className="card-poster" loading="lazy" />
      ) : (
        <div className="card-poster-placeholder">
          <span className="placeholder-icon">🎬</span>
        </div>
      )}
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

export default MovieCard;
