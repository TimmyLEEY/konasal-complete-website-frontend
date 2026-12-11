import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/KONASAL LOGO 1_copy.PNG";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Check authentication status
  useEffect(() => {
    const userStr = localStorage.getItem("user");

    try {
      const user = userStr ? JSON.parse(userStr) : null;

      setIsLoggedIn(!!user);
      setIsAdmin(user?.role === "admin");
    } catch {
      setIsLoggedIn(false);
      setIsAdmin(false);
    }
  }, [location.pathname]);

  // Close menu when navigating
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userToken");

    setIsLoggedIn(false);
    setIsAdmin(false);
    setIsOpen(false);

    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          <img src={logo} alt="Konasal Logo" />
        </Link>

        {/* Navigation */}
        <div className="nav-right">

          <div
            id="konasal-navigation"
            className={`nav-links ${isOpen ? "active" : ""}`}
          >
            <Link to="/about" onClick={closeMenu}>
              About
            </Link>

            <Link
              to="/#service"
              className="active-link"
              onClick={closeMenu}
            >
              Services
            </Link>

            <a
              href="mailto:info@konasallp.com"
              onClick={closeMenu}
            >
              Contact Us
            </a>

            {!isLoggedIn && (
              <>
                <Link to="/login" onClick={closeMenu}>
                  Login
                </Link>

                <Link to="/register" onClick={closeMenu}>
                  Register
                </Link>
              </>
            )}

            {isLoggedIn && (
              <>
                {isAdmin && (
                  <Link to="/konal" onClick={closeMenu}>
                    Admin Dashboard
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Profile */}
          {isLoggedIn && (
            <div className="profile-icon">
              <FaUserCircle size={28} color="#1a1a3c" />
            </div>
          )}

          {/* Mobile menu button */}
          <button
            type="button"
            className={`hamburger ${isOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="konasal-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="navbar-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </nav>
  );
};

export default Navbar;