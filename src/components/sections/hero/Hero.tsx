import "./hero.css";
import HeroVisual from "./HeroVisual";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-layout">
        {/* Text Content */}
        <div className="hero-content">
          <span className="hero-subtitle">AL MAWED PLUS</span>

          <h1>
            نسهّل أعمالك،
            <br />
            ونقود خدماتك إلى <span>الوجهة الصحيحة</span>
          </h1>

          <p className="hero-description">
            حلول متكاملة في التخليص الجمركي والخدمات المساندة، لنمنح أعمالك
            تجربة أكثر سهولة واحترافية.
          </p>

          <div className="hero-actions">
            <a href="#request" className="hero-primary-btn">
              اطلب خدمتك الآن
            </a>

            <a href="#services" className="hero-secondary-btn">
              اكتشف خدماتنا
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <HeroVisual />
      </div>
    </section>
  );
}

export default Hero;
