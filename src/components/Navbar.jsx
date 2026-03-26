import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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
        <Link to="/" className={activePath === "#/" ? "active" : ""} onClick={() => setActivePath("#/")}>Home</Link>
        <Link to="/favorites" className={activePath === "#/favorites" ? "active" : ""} onClick={() => setActivePath("#/favorites")}>
          Favorites {favoriteCount > 0 && `(${favoriteCount})`}
        </Link>
        <Link to="/about" className={activePath === "#/about" ? "active" : ""} onClick={() => setActivePath("#/about")}>About</Link>
      </div>
    </nav>
  );
};

export default Navbar;
