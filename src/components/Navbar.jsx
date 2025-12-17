import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-transparent px-4">
      <Link className="navbar-brand fw-bold" to="/">ANANTARA 2026</Link>

      <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto">

          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          <li className="nav-item dropdown">
            <span className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
              Events
            </span>
            <ul className="dropdown-menu">
              <li><Link className="dropdown-item" to="/events/onstage">On Stage</Link></li>
              <li><Link className="dropdown-item" to="/events/offstage">Off Stage</Link></li>
              <li><Link className="dropdown-item" to="/events/pre">Pre Events</Link></li>
            </ul>
          </li>

          <li className="nav-item"><Link className="nav-link" to="/schedule">Schedule</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/rules">Rules</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>

        </ul>
      </div>
    </nav>
  );
}
