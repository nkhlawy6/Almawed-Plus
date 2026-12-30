
import "./AnnouncementBar.css";

const announcements = [
  {
    id: 1,
    icon: "📦",
    text: "نوفر لكم خدمات التخليص الجمركي لجميع أنواع الشحنات.",
  },
  {
    id: 2,
    icon: "🚛",
    text: "إمكانية حجز مواعيد المنافذ الحدودية السعودية.",
  },
  {
    id: 3,
    icon: "🛡️",
    text: "نقدم خدمات تأمين السيارات وسداد جميع أنواع الفواتير.",
  },
  {
    id: 4,
    icon: "🕒",
    text: "نعمل على مدار 24 ساعة طوال أيام الأسبوع من أجلكم.",
  },
];

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-track">
        {announcements.map((announcement) => (
          <div className="announcement-item" key={announcement.id}>
            <span className="announcement-icon">
              {announcement.icon}
            </span>

            <p>{announcement.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnnouncementBar;
