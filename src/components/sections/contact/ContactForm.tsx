
import "./ContactForm.css";
import { supabase } from "../../../lib/supabase";
import toast from "react-hot-toast";

function ContactForm() {
  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    // الاحتفاظ بمرجع الفورم لاستخدامه بعد انتهاء الإرسال
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const { error } = await supabase
        .from("service_requests")
        .insert({
          customer_name: formData.get("name") as string,
          customer_phone: formData.get("phone") as string,
          service_type: formData.get("service") as string,
          description: (formData.get("message") as string) || null,
        });

      if (error) {
        toast.error("نتأسف لم نتمكن استلام طلبك، حاول مرة أخرى.");
        console.error("Supabase Error:", error);
        return;
      }

      // رسالة نجاح الإرسال
      toast.success("تم استلام طلبك بنجاح، سنتواصل معك قريبًا نحن نعمل علي مدار 24 ساعة من اجلكم.");

      // مسح الحقول بعد نجاح الإرسال
      form.reset();

    } catch (error) {
      console.error("Submission Error:", error);
      toast.error("حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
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

      <button type="submit" className="contact-submit">
        إرسال الطلب
        <span>←</span>
      </button>
    </form>
  );
}

export default ContactForm;
