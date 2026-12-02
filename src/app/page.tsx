import {
  ArrowDown,
  ArrowUpLeft,
  CalendarDays,
  Check,
  CircleDashed,
  ClipboardCheck,
  Layers3,
  LockKeyhole,
  Users,
  Wallet,
} from 'lucide-react';

const modules = [
  {
    icon: Users,
    number: '01',
    title: 'المشتركون والاشتراكات',
    description: 'ملفات واضحة، باقات منظمة، وسجل لكل اشتراك وتجديد.',
  },
  {
    icon: ClipboardCheck,
    number: '02',
    title: 'الحضور والدخول',
    description: 'تسجيل يدوي أو QR، مع التحقق من صلاحية الاشتراك.',
  },
  {
    icon: CalendarDays,
    number: '03',
    title: 'الجداول والحصص',
    description: 'المدربون والمواعيد وسعة الحصص في جدول واحد.',
  },
  {
    icon: Wallet,
    number: '04',
    title: 'تقارير مفهومة',
    description: 'إيرادات وحضور خلال فترة واضحة، مع مصدر كل رقم.',
  },
];
const roadmap = [
  {
    title: 'مراجعة الخطة',
    text: 'المراحل 00–09 مستلمة ومراجعة.',
    state: 'تمت المراجعة',
    done: true,
  },
  {
    title: 'تأسيس المشروع',
    text: 'هيكل عربي، إعدادات آمنة، واختبارات آلية.',
    state: 'قيد التنفيذ',
    done: false,
  },
  {
    title: 'بناء الرحلات الأساسية',
    text: 'الهوية والجيم ثم المشتركون والاشتراكات والحضور.',
    state: 'لم يبدأ',
    done: false,
  },
  {
    title: 'التحقق والإطلاق',
    text: 'عزل البيانات، مطابقة التقارير، وتجربة الاستعادة.',
    state: 'بوابة إلزامية',
    done: false,
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a
          className="wordmark"
          href="#main"
          dir="ltr"
          aria-label="Z-Gym Hub — الرئيسية"
        >
          Z-Gym <span>Hub</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>
        <nav aria-label="التنقل الرئيسي">
          <a href="#modules">النظام</a>
          <a href="#roadmap">خطة التنفيذ</a>
        </nav>
        <span className="environment">
          <span aria-hidden="true" />
          بيئة تأسيس · ليست للإنتاج
        </span>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">
              <span aria-hidden="true" />
              إدارة أوضح. يوم أبسط.
            </p>
            <h1 id="hero-title">
              كل إدارة جيمك
              <br />
              في <span>مكان واحد.</span>
            </h1>
            <p className="hero-description">
              تابع الاشتراكات والحضور والتجديدات والتقارير بسهولة.
              <br className="desktop-break" /> مساحة عمل عربية، مصممة ليومك في
              الجيم.
            </p>
            <a className="primary-link" href="#roadmap">
              راجع خطة التنفيذ <ArrowDown size={18} aria-hidden="true" />
            </a>
            <p className="hero-note">
              قيد التطوير · لأصحاب الجيمات والاستوديوهات الصغيرة
            </p>
          </div>
          <aside
            className="foundation-panel"
            aria-labelledby="foundation-title"
          >
            <div className="panel-top">
              <span className="panel-symbol">
                <Layers3 size={23} aria-hidden="true" />
              </span>
              <span className="small-label" dir="ltr">
                WORKSPACE / 00
              </span>
            </div>
            <p className="eyebrow">الأساس أولًا</p>
            <h2 id="foundation-title">
              نبني تجربة تستحق
              <br />
              أن تعتمد عليها.
            </h2>
            <p>
              من أول مشترك إلى آخر تقرير،
              <br />
              كل خطوة تبدأ بقاعدة واضحة واختبار.
            </p>
            <div className="panel-divider" />
            <div className="panel-row">
              <Check size={18} aria-hidden="true" />
              <span>خطة المنتج والهوية</span>
              <span className="panel-state">مراجعة</span>
            </div>
            <div className="panel-row">
              <CircleDashed size={18} aria-hidden="true" />
              <span>التأسيس التقني</span>
              <span className="panel-state">جارٍ</span>
            </div>
            <div className="panel-row">
              <LockKeyhole size={18} aria-hidden="true" />
              <span>البيانات والإطلاق</span>
              <span className="panel-state">لم يبدأ</span>
            </div>
            <div className="panel-footer">
              <span className="status-dot" aria-hidden="true" />
              لا توجد بيانات عمل متصلة
            </div>
          </aside>
        </section>
        <section
          className="modules-section"
          id="modules"
          aria-labelledby="modules-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">الصورة الكاملة</p>
              <h2 id="modules-title">تفاصيل أقل تشتتًا. إدارة أكثر وضوحًا.</h2>
            </div>
            <p>هذه وحدات مخططة، وليست وظائف متاحة الآن.</p>
          </div>
          <div className="modules-grid">
            {modules.map(({ icon: Icon, number, title, description }) => (
              <article className="module" key={number}>
                <div className="module-top">
                  <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                  <span dir="ltr">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="roadmap"
          className="roadmap-section"
          aria-labelledby="roadmap-title"
        >
          <div className="roadmap-intro">
            <p className="eyebrow">من الخطة إلى التشغيل</p>
            <h2 id="roadmap-title">
              خطوة مدروسة.
              <br />
              ثم التي تليها.
            </h2>
            <p>
              لا نعتبر ميزة مكتملة قبل اختبارها، ولا نطلق النظام قبل مراجعة
              البيانات والصلاحيات.
            </p>
            <span className="roadmap-stamp">
              <LockKeyhole size={16} aria-hidden="true" />
              الجودة قبل الإطلاق
            </span>
          </div>
          <ol className="roadmap-list">
            {roadmap.map((item, index) => (
              <li key={item.title}>
                <span
                  className={`step-number${item.done ? ' done' : ''}`}
                  aria-hidden="true"
                >
                  {item.done ? (
                    <Check size={17} />
                  ) : (
                    String(index + 1).padStart(2, '0')
                  )}
                </span>
                <div>
                  <div className="step-heading">
                    <h3>{item.title}</h3>
                    <span>{item.state}</span>
                  </div>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <aside className="notice">
          <LockKeyhole size={22} aria-hidden="true" />
          <div>
            <h2>مساحة معاينة، وليست نظامًا تشغيليًا بعد.</h2>
            <p>
              لا تستقبل هذه النسخة بيانات مشتركين أو مدفوعات. سيُفعّل الاتصال
              والتسجيل بعد اعتماد نموذج البيانات والصلاحيات.
            </p>
          </div>
          <a href="#main" aria-label="العودة إلى أعلى الصفحة">
            <ArrowUpLeft size={22} aria-hidden="true" />
          </a>
        </aside>
      </main>
      <footer className="site-footer">
        <span className="wordmark" dir="ltr">
          Z-Gym <span>Hub</span>
        </span>
        <p>إدارة أبسط لجيم أكثر تنظيمًا.</p>
        <span>نسخة التأسيس · 0.1</span>
      </footer>
    </>
  );
}
