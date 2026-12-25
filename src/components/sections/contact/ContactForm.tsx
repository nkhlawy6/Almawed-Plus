import './ContactForm.css'
function ContactForm() {
  return (
    <form className="contact-form">

      <div className="form-group">
        <label htmlFor="name">الاسم الكامل</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="الاسم الكامل "
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">رقم الجوال</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="05xxxxxxxx"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="service">الخدمة المطلوبة</label>
        <select
          id="service"
          name="service"
          defaultValue=""
          required
        >
          <option value="" disabled>
            اختر الخدمة
          </option>
          <option value="customs-clearance">
            التخليص الجمركي
          </option>
          <option value="bill-payments">
            سداد الفواتير
          </option>
          <option value="car-insurance">
            تأمين السيارات
          </option>
          <option value="border-appointments">
            حجز مواعيد المنافذ الحدودية
          </option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">تفاصيل الطلب</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="اكتب تفاصيل طلبك..."
        />
      </div>

      <button type="submit" className="contact-submit">
        إرسال الطلب
        <span>←</span>
      </button>

    </form>
  )
}

export default ContactForm
