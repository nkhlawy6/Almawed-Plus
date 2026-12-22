import "./heroVisual.css";
import heroTruck from "../../../assets/images/hero-truck.png";

function HeroVisual() {
  return (
    <div className="hero-visual">
      <img src={heroTruck} alt="شاحنة نقل بري" />
    </div>
  );
}

export default HeroVisual;
