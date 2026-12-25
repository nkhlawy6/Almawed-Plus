
import './ServiceCard.css'

type ServiceCardProps = {
  number: string
  title: string
  description: string
  image: string
  category: string
}

function ServiceCard({
  number,
  title,
  description,
  image,
  category,
}: ServiceCardProps) {
  return (
    <article className="service-card">

      <div className="service-card-image">
        <img src={image} alt={title} />

        <span className="service-card-number">
          {number}
        </span>
      </div>

      <div className="service-card-content">

        <span className="service-card-category">
          {category}
        </span>

        <h3>{title}</h3>

        <p>{description}</p>

        <a href="#request" className="service-link">
          اكتشف الخدمة
          <span>←</span>
        </a>

      </div>

    </article>
  )
}

export default ServiceCard
