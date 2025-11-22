import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">Project 2 App</Link>

      <div>
        <Link className="btn btn-light btn-sm me-2" to="/gallery">Gallery</Link>
        <Link className="btn btn-light btn-sm me-2" to="/results">Results</Link>
        <Link className="btn btn-light btn-sm" to="/analytics">Analytics</Link>
      </div>
    </nav>
  );
}

