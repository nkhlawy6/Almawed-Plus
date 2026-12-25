
import './Contact.css'
import ContactForm from './ContactForm'

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-header">
        <span>GET IN TOUCH</span>
        <h2>تواصل معنا</h2>
        <p>
          نحن هنا لمساعدتك. تواصل معنا أو أرسل طلبك
          وسنعمل على مساعدتك في الحصول على الخدمة المناسبة.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>معلومات التواصل</h3>

          <p>
            يسعدنا استقبال استفساراتك وطلباتك
            والإجابة عن جميع تساؤلاتك.
          </p>

          <div className="contact-info-item">
            <span>رقم المكتب</span>
            <a href="tel:+966536609145">
               0536609145
            </a>
          </div>

          <div className="contact-info-item">
            <span>رقم المدير</span>
            <a href="tel:+966532520300">
              0532520300
            </a>
          </div>

          <div className="contact-info-item">
            <span>البريد الإلكتروني</span>
            <a href="mailto:sameer81@gmail.com">
              sameer81@gmail.com
            </a>
          </div>

          <div className="contact-info-item">
            <span>موقع المكتب</span>
            <p>
              محطة هلا، بجوار البنشر، على الزاوية،
              والواجهة بالكامل زجاج.
            </p>
          </div>

        </div>

        <div className="contact-form-wrapper">
          <h3>أرسل طلبك</h3>
          <p>
            املأ البيانات التالية وسنتواصل معك.
          </p>

          <ContactForm />
        </div>

      </div>

    </section>
  )
}

export default Contact
