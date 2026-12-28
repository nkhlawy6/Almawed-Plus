import "./ContactForm.css";
import { supabase } from "../../../lib/supabase";

function ContactForm() {
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    console.log("handleSubmit fired");
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const { error } = await supabase.from("service_requests").insert({
      customer_name: formData.get("name") as string,
      customer_phone: formData.get("phone") as string,
      service_type: formData.get("service") as string,
      description: (formData.get("message") as string) || null,
    });

    if (error) {
      console.error("Supabase Error:", error);
    } else {
      console.log("تم إرسال الطلب");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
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
        <select id="service" name="service" defaultValue="" required>
          <option value="" disabled>
            اختر الخدمة
          </option>
          <option value="customs-clearance">التخليص الجمركي</option>
          <option value="bill-payments">سداد الفواتير</option>
          <option value="car-insurance">تأمين السيارات</option>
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

      <button
        type="submit"
        className="contact-submit"
        onClick={() => console.log("Button clicked")}
      >
        إرسال الطلب
        <span></span>
      </button>
    </form>
  );
}

export default ContactForm;
