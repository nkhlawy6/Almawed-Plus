
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}

        <div className="footer-about">
          <div className="footer-logo">
            <span>M</span>
            <h2>الموعد بلس</h2>
          </div>

          <p>
            نقدم خدمات التخليص الجمركي والخدمات المساندة
            للاستيراد والنقل، لتسهيل أعمالك ومعاملاتك.
          </p>
        </div>

        {/* Quick Links */}

        <div className="footer-links">
          <h3>روابط سريعة</h3>

          <ul>
            <li><a href="#home">الرئيسية</a></li>
            <li><a href="#about">من نحن</a></li>
            <li><a href="#services">خدماتنا</a></li>
            <li><a href="#contact">تواصل معنا</a></li>
          </ul>
        </div>

        {/* Services */}

        <div className="footer-services">
          <h3>خدماتنا</h3>

          <ul>
            <li>التخليص الجمركي</li>
            <li>سداد الفواتير</li>
            <li>تأمين السيارات</li>
            <li>حجز مواعيد المنافذ الحدودية</li>
          </ul>
        </div>

        {/* Contact Info */}

        <div className="footer-contact">
          <h3>تواصل معنا</h3>

          <ul>
            <li>
              <a href="tel:+966536609145">
                0536609145
              </a>
            </li>

            <li>
              <a href="tel:+966532520300">
                0532520300
              </a>
            </li>

            <li>
              <a href="mailto:sameer81@gmail.com">
                sameer81@gmail.com
              </a>
            </li>

            <li>
              محطة هلا، بجوار البنشر، على الزاوية.
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright */}

      <div className="footer-bottom">
        <p>
          جميع الحقوق محفوظة © {currentYear} الموعد بلس
        </p>
      </div>

    </footer>
  )
}

export default Footer
