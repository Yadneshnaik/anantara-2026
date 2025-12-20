import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top anantara-navbar px-4">
      {/* Brand */}
      <Link className="navbar-brand fw-bold text-uppercase" to="/" onClick={closeMenu}>
        ANANTARA 2026
      </Link>

      {/* Toggler */}
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu */}
      <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
        <ul className="navbar-nav ms-auto text-center text-lg-start">

          {[
            ["Home", "/"],
            ["Events", "/events"],
            ["Schedule", "/schedule"],
            ["About", "/about"],
            ["Rules", "/rules"],
            ["Contact", "/contact"],
          ].map(([label, path]) => (
            <li className="nav-item" key={label}>
              <Link className="nav-link" to={path} onClick={closeMenu}>
                {label}
              </Link>
            </li>
          ))}

        </ul>
      </div>
    </nav>
  );
}
