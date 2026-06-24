import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          WorkshopX
        </Link>

        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={closeMenu}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={closeMenu}
            >
              Register
            </NavLink>
          </li>
        </ul>

        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>

      {/* Scoped CSS */}
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.5rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: bold;
          background: linear-gradient(45deg,rgb(190, 207, 211),rgb(5, 60, 105));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-links {
          list-style: none;
          display: flex;
          gap: 1.5rem;
        }
        .nav-link {
          font-size: 1rem;
          color: rgba(255,255,255,0.85);
          position: relative;
          transition: color 0.3s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          left: 0;
          bottom: -4px;
          background: #fff;
          transition: width 0.3s;
        }
        .nav-link:hover {
          color: #fff;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link.active {
          color: #fff;
          font-weight: 600;
        }
        .nav-link.active::after {
          width: 100%;
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          width: 30px;
          height: 25px;
          justify-content: center;
        }
        .hamburger .bar {
          width: 100%;
          height: 3px;
          background: #fff;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .hamburger.active .bar:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }
        .hamburger.active .bar:nth-child(2) {
          opacity: 0;
        }
        .hamburger.active .bar:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }
        @media (max-width: 768px) {
          .nav-links {
            position: absolute;
            top: 70px;
            right: 0;
            background: rgba(0,0,0,0.7);
            flex-direction: column;
            width: 200px;
            padding: 1rem;
            border-radius: 10px;
            backdrop-filter: blur(10px);
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
          }
          .nav-links.open {
            transform: translateX(0);
          }
          .nav-links li {
            margin-bottom: 1rem;
          }
          .hamburger {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
