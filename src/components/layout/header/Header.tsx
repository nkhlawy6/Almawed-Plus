import "./Header.css";
import { useState } from "react";
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  return (
    <header className="header">
      <a href="/" className="header-logo" onClick={closeMenu}>
        <span className="logo-icon">M</span>

        <span className="logo-text">
          <strong>الموعد بلس</strong>
          <small>AL MAWED PLUS</small>
        </span>
      </a>
      <button
        className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
        type="button"
        aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav
        id="main-navigation"
        className={`navigation ${isMenuOpen ? "show" : ""}`}
      >
        <a href="#home" className="active" onClick={closeMenu}>
          الرئيسية
        </a>
        <a href="#about"  onClick={closeMenu}>من نحن</a>
        <a href="#services" onClick={closeMenu}>خدماتنا</a>
        <a href="#contact" onClick={closeMenu}>تواصل معنا</a>
      </nav>

      <a href="#request" className="header-button" onClick={closeMenu}>
        اطلب خدمتك
      </a>
    </header>
  );
}

export default Header;
