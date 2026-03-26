import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";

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

export default FavoritesPage;
