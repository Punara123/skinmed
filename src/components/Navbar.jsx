import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="logo">SkinMed AI</div>
      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/upload" className={location.pathname === "/upload" ? "active" : ""}>Upload</Link>
        <Link to="/results" className={location.pathname === "/results" ? "active" : ""}>Results</Link>
        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
      </div>
    </nav>
  );
}

export default Navbar;