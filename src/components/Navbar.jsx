import { Link, useLocation } from "react-router-dom"; // Importamos useLocation opcionalmente para detectar la página activa
import "./Navbar.css"; 

function Navbar() {
  const location = useLocation(); // Esto nos ayuda a iluminar el enlace de la página en la que estamos

  return (
    <nav className="gamer-navbar">
      <div className="navbar-brand">
        <span className="brand-logo-icon">🎮</span>
        <span className="brand-text">Tienda de Videojuegos</span>
      </div>
      <div className="navbar-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === "/" ? "active-link" : ""}`}
        >
          Videojuegos
        </Link>
        <Link 
          to="/nuevo" 
          className={`nav-link ${location.pathname === "/nuevo" ? "active-link" : ""}`}
        >
          Nuevo Videojuego
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;