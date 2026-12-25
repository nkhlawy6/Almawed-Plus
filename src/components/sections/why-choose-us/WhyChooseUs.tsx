
import './WhyChooseUs.css'
import FeatureCard from './FeatureCard'

const features = [
  {
    number: '01',
    title: 'خدمات متنوعة',
    description:
      'مجموعة من الخدمات المساندة لتلبية احتياجات أعمالك المختلفة.',
  },
  {
    number: '02',
    title: 'سهولة التواصل',
    description:
      'قنوات تواصل مباشرة لتسهيل الاستفسارات وتقديم طلبات الخدمات.',
  },
  {
    number: '03',
    title: 'متابعة الطلبات',
    description:
      'متابعة طلبك والتواصل معك بشأن مستجداته خطوة بخطوة.',
  },
  {
    number: '04',
    title: 'حلول متكاملة',
    description:
      'خدمات متعددة في مكان واحد لتوفير الوقت وتسهيل معاملاتك.',
  },
    {
    number: '05',
    title: '  خدمة متواصلة علي مدار الساعة   ',
    description:
      ' استلام البيانات وسداد الفواتير و حجز المواعيد في أي وقت علي مدار النهار والليل علي مدار  اليوم.',
  },
      {
    number: '06',
    title: ' خبرة في مجال التخليص الجمركي   ',
    description:
      'خبرة تزيد عن 7 سنين في مجال التخليص الجمركي. الحضور الفوري في المنافذ الجمركية لتسهيل إجراءات التخليص الجمركي اذا لزم الأمر.',
  },
]

function WhyChooseUs() {
  return (
    <section className="why-choose-us" id="about">

      <div className="why-header">
        <span>WHY AL MAWED PLUS</span>

        <h2>لماذا الموعد بلس؟</h2>

        <p>
          نهتم بتقديم تجربة أكثر سهولة ووضوحًا
          في كل خطوة.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.number}
            {...feature}
          />
        ))}
      </div>

    </section>
  )
}

export default WhyChooseUs
