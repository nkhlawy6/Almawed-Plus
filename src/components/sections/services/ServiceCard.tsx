import "./ServiceCard.css";
import { Link } from "react-router-dom";
type ServiceCardProps = {
  number: string;
  title: string;
  description: string;
  image: string;
  category: string;
  path: string;
};

function ServiceCard({
  number,
  title,
  description,
  image,
  category,
  path,
}: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card-image">
        <img src={image} alt={title} />

        <span className="service-card-number">{number}</span>
      </div>

      <div className="service-card-content">
        <span className="service-card-category">{category}</span>

        <h3>{title}</h3>

        <p>{description}</p>

        <Link to={path} className="service-link">
          اكتشف الخدمة
          <span>←</span>
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
