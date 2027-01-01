import "./Services.css";
import ServiceCard from "./ServiceCard";
import image1 from "./../../../assets/images/Services/1.jpeg";
import image2 from "./../../../assets/images/Services/2.jpeg";
import image3 from "./../../../assets/images/Services/3.jpeg";
import image4 from "./../../../assets/images/Services/4.jpeg";
const services = [
  {
    number: "01",
    category: "CUSTOMS CLEARANCE",
    title: "التخليص الجمركي",
    description:
      "إنجاز إجراءات التخليص الجمركي ومساندة عمليات الاستيراد بكل سهولة واحترافية.",
    image: image1,
    path: "/services/customs-clearance",
  },
  {
    number: "02",
    category: "BILL PAYMENTS",
    title: "سداد الفواتير",
    description: "خدمات سداد مختلف أنواع الفواتير لتسهيل معاملاتك.",
    image: image2,
    path: "/services/bill-payments",
  },
  {
    number: "03",
    category: "CAR INSURANCE",
    title: "تأمين السيارات",
    description: "خيارات التأمين ضد الغير والتأمين الشامل للسيارات.",
    image: image3,
    path: "/services/car-insurance",
  },
  {
    number: "04",
    category: "BORDER APPOINTMENTS",
    title: "مواعيد المنافذ الحدودية",
    description: "المساعدة في حجز مواعيد المنافذ الحدودية السعودية.",
    image: image4,
    path: "/services/border-appointments",
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <span>OUR SERVICES</span>

        <h2>خدماتنا</h2>

        <p>حلول متكاملة تلبي احتياجات أعمالك وتسهّل معاملاتك.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard key={service.number} {...service} />
        ))}
      </div>
    </section>
  );
}

export default Services;
