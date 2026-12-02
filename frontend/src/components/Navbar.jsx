
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const linkClass = ({ isActive }) =>
    isActive ? "active-link" : "";

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-container">

        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <GraduationCap size={31} />
          </div>

          <div className="logo-text">
            <h2>ATULYA</h2>
            <span>VIDYALAYA GOGAWA</span>
          </div>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            {t("home")}
          </NavLink>

          <NavLink to="/about" className={linkClass} onClick={closeMenu}>
            {t("about")}
          </NavLink>

          <NavLink to="/academics" className={linkClass} onClick={closeMenu}>
            {t("academics")}
          </NavLink>

          <NavLink to="/facilities" className={linkClass} onClick={closeMenu}>
            {t("facilities")}
          </NavLink>

          <NavLink to="/calendar" className={linkClass} onClick={closeMenu}>
            {t("calendar")}
          </NavLink>

          <NavLink to="/gallery" className={linkClass} onClick={closeMenu}>
            {t("gallery")}
          </NavLink>

          <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
            {t("contact")}
          </NavLink>

          <Link
            to="/contact"
            className="mobile-admission-btn"
            onClick={closeMenu}
          >
            {t("enquiry")}
          </Link>
        </nav>

        <Link to="/contact" className="admission-btn">
          {t("enquiry")}
        </Link>

        <button
          className="language-btn"
          onClick={toggleLanguage}
          aria-label="Change language"
        >
          {language === "en" ? "हिन्दी" : "English"}
        </button>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
