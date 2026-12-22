import './Header.css';

function Header() {
  return (
    <header className="header">
      <a href="/" className="header-logo">
        <span className="logo-icon">M</span>

        <span className="logo-text">
          <strong>الموعد بلس</strong>
          <small>AL MAWED PLUS</small>
        </span>
      </a>

      <nav className="navigation">
        <a href="#home" className="active">الرئيسية</a>
        <a href="#about">من نحن</a>
        <a href="#services">خدماتنا</a>
        <a href="#contact">تواصل معنا</a>
      </nav>

      <a href="#request" className="header-button">
        اطلب خدمتك
      </a>
    </header>
  )
}

export default Header