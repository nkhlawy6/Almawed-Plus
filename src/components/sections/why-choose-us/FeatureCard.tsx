
import './FeatureCard.css'

type FeatureCardProps = {
  number: string
  title: string
  description: string
}

function FeatureCard({
  number,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="feature-card">

      <span className="feature-number">
        {number}
      </span>

      <div className="feature-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

    </article>
  )
}

export default FeatureCard
