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

export default StatBar;
