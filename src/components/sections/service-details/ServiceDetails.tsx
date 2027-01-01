import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  ClipboardList,
} from "lucide-react";

import image1 from "../../../assets/images/Services/1.jpeg";
import image2 from "../../../assets/images/Services/2.jpeg";
import image3 from "../../../assets/images/Services/3.jpeg";
import image4 from "../../../assets/images/Services/4.jpeg";

import "./ServiceDetails.css";

const servicesDetails = {
  "customs-clearance": {
    number: "01",
    category: "CUSTOMS CLEARANCE",
    title: "التخليص الجمركي",
    subtitle: "إنجاز معاملاتك الجمركية بكل سهولة واحترافية.",
    image: image1,
    description:
      "نقدم خدمات التخليص الجمركي لمساندة الشركات والمستوردين في إنجاز إجراءات الاستيراد والتصدير، ومتابعة المعاملات اللازمة وفق الإجراءات المعمول بها.",
    requirements: [
      "السجل التجاري أو بيانات المستورد.",
      "الفاتورة التجارية الخاصة بالشحنة.",
      "بوليصة الشحن أو مستند النقل.",
      "شهادة المنشأ عند الحاجة.",
      "أي مستندات إضافية تطلبها الجهات المختصة حسب نوع البضاعة.",
    ],
  },

  "bill-payments": {
    number: "02",
    category: "BILL PAYMENTS",
    title: "سداد الفواتير",
    subtitle: "خدمات سداد مختلف أنواع الفواتير بسهولة.",
    image: image2,
    description:
      "نوفر خدمة سداد مختلف أنواع الفواتير والمدفوعات، لمساعدتك على إنجاز معاملاتك وتوفير الوقت والجهد.",
    requirements: [
      "رقم الفاتورة أو رقم الحساب.",
      "اسم الجهة أو مقدم الخدمة.",
      "قيمة المبلغ المطلوب سداده.",
      "بيانات التواصل مع صاحب الطلب.",
    ],
  },

  "car-insurance": {
    number: "03",
    category: "CAR INSURANCE",
    title: "تأمين السيارات",
    subtitle: "خيارات تأمين تناسب احتياجاتك ومركبتك.",
    image: image3,
    description:
      "نساعدك في الحصول على خيارات التأمين المناسبة لمركبتك، سواء التأمين ضد الغير أو التأمين الشامل، حسب احتياجاتك والعروض المتاحة.",
    requirements: [
      "رقم الهوية أو الإقامة.",
      "رقم لوحة المركبة.",
      "الرقم التسلسلي للمركبة.",
      "بيانات المركبة وموديلها.",
      "بيانات مالك المركبة.",
    ],
  },

  "border-appointments": {
    number: "04",
    category: "BORDER APPOINTMENTS",
    title: "مواعيد المنافذ الحدودية",
    subtitle: "تنظيم وحجز مواعيد المنافذ الحدودية السعودية.",
    image: image4,
    description:
      "نساعدك في حجز وتنظيم مواعيد المنافذ الحدودية السعودية، بما يسهل عليك ترتيب عمليات النقل والعبور ومتابعة المواعيد.",
    requirements: [
      "اسم المنفذ الحدودي المطلوب.",
      "تاريخ الموعد المطلوب.",
      "بيانات السائق.",
      "بيانات المركبة ورقم اللوحة.",
      "بيانات الشحنة عند الحاجة.",
    ],
  },
};

function ServiceDetails() {
  const { serviceId } = useParams();

  const service = servicesDetails[serviceId as keyof typeof servicesDetails];

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="service-details" dir="rtl">
      <div className="service-details-container">
        <Link to="/#services" className="service-details-back">
          <ArrowRight size={18} />
          العودة إلى الخدمات
        </Link>

        <div className="service-details-hero">
          <div className="service-details-image">
            <img src={service.image} alt={service.title} />

            <span className="service-details-number">{service.number}</span>
          </div>

          <div className="service-details-intro">
            <span className="service-details-category">{service.category}</span>

            <h1>{service.title}</h1>

            <h2>{service.subtitle}</h2>

            <p>{service.description}</p>

            <a
              href={`https://wa.me/966536609145?text=${encodeURIComponent(
                `السلام عليكم، أرغب في طلب خدمة ${service.title}. أرجو التواصل معي لمعرفة التفاصيل.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="service-details-button"
            >
              اطلب الخدمة الآن
            </a>
          </div>
        </div>

        <div className="service-details-information">
          <div className="service-description-box">
            <div className="service-info-heading">
              <FileText size={22} />
              <h2>وصف الخدمة</h2>
            </div>

            <p>{service.description}</p>
          </div>

          <div className="service-requirements-box">
            <div className="service-info-heading">
              <ClipboardList size={22} />
              <h2>متطلبات الخدمة</h2>
            </div>

            <p className="service-requirements-intro">
              يرجى تجهيز المستندات والبيانات التالية حسب نوع الخدمة:
            </p>

            <ul>
              {service.requirements.map((requirement, index) => (
                <li key={index}>
                  <CheckCircle2 size={19} />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>

            <p className="service-requirements-note">
              قد تختلف المتطلبات حسب طبيعة الطلب والجهة المختصة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetails;
