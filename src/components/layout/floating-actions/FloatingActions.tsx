
import { MessageCircle, MapPin, ArrowUp } from 'lucide-react'
import './FloatingActions.css'

function FloatingActions() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <div className="floating-actions">

      {/* WhatsApp */}
      <a
        href="https://wa.me/966536609145"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-action whatsapp"
        aria-label="تواصل معنا عبر واتساب"
      >
        <MessageCircle />
      </a>

      {/* Google Maps */}
      <a
        href="https://www.google.com/maps?q=31.433042526245117,37.18220520019531"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-action location"
        aria-label="موقع المكتب على خرائط جوجل"
      >
        <MapPin />
      </a>

      {/* Back To Top */}
      <button
        type="button"
        onClick={scrollToTop}
        className="floating-action back-to-top"
        aria-label="العودة إلى أعلى الصفحة"
      >
        <ArrowUp />
      </button>

    </div>
  )
}

export default FloatingActions
