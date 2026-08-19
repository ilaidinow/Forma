import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft, Check, Menu, Plus, X } from 'lucide-react';
import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

const faqs = [
  { question: 'למי דף נחיתה מתאים?', answer: 'לעסק עם שירות אחד ברור, השקה, קמפיין או רצון להפסיק לשלוח אנשים לעמוד שלא עושה את העבודה. לא צריך להיות עסק גדול כדי להיראות כמו אחד.' },
  { question: 'כמה זמן לוקח התהליך?', answer: 'בדרך כלל שלושה עד חמישה שבועות מרגע שיש לנו את כל החומרים. אנחנו עובדים בקצב מדויק, עם נקודות אישור ברורות לאורך הדרך.' },
  { question: 'מה אני צריך להכין מראש?', answer: 'שיחה טובה, כמה תמונות שיש לכם, ומוכנות להיות ברורים לגבי מה אתם מציעים ולמי. את שאר העבודה — ניסוח, מבנה ועיצוב — אנחנו לוקחים על עצמנו.' },
  { question: 'האם אתם גם כותבים את התוכן?', answer: 'כן. התוכן הוא חלק מהעיצוב אצלנו. אנחנו שואלים את השאלות הנכונות, מוצאים את המילים שלכם, והופכים אותן לעמוד שאפשר להבין מהר.' },
  { question: 'האם אפשר לעדכן את האתר אחר כך?', answer: 'בהחלט. האתר נבנה על מערכת נוחה לתפעול, ואנחנו גם זמינים לחבילות תחזוקה ועדכונים לפי הצורך.' },
  { question: 'כמה זה עולה?', answer: 'כל פרויקט מתומחר לפי המורכבות והיקף העבודה. אחרי שיחה קצרה נשלח הצעה מסודרת, בלי הפתעות ובלי חבילות שלא צריך.' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Brand() {
  return <a className="brand" href="#top" aria-label="FORMA — חזרה לראש העמוד" data-testid="link-brand"><span className="brand-mark">F</span><span>FORMA</span></a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };
  return (
    <header className="site-header">
      <div className="container-wide header-inner">
        <Brand />
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="ניווט ראשי">
          <a className="nav-link" href="#process" onClick={() => setMenuOpen(false)} data-testid="link-nav-process">איך זה עובד</a>
          <a className="nav-link" href="#faq" onClick={() => setMenuOpen(false)} data-testid="link-nav-faq">שאלות</a>
        </nav>
        <button className="header-cta" onClick={() => go('contact')} data-testid="button-header-contact">בואו נדבר <ArrowLeft size={15} /></button>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'סגירת תפריט' : 'פתיחת תפריט'} data-testid="button-mobile-menu">
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function BrowserChrome({ children }: { children: ReactNode }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" />
        <span className="browser-url">www.client-site.co.il</span>
      </div>
      {children}
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <div className="eyebrow reveal">סטודיו קטן. חשיבה גדולה.</div>
            <h1 className="hero-title reveal reveal-delay-1">דפי נחיתה<br />שבונים לעסק <em>נוכחות.</em></h1>
            <p className="hero-subtitle reveal reveal-delay-2">אתר שנראה טוב. עובד טוב. מביא לקוחות.<br />אנחנו עוזרים לעסקים טובים להפסיק להתנצל על איך שהם נראים אונליין.</p>
            <div className="hero-actions reveal reveal-delay-3">
              <button className="button-primary" onClick={() => scrollToSection('contact')} data-testid="button-hero-contact">קובעים שיחה קצרה <ArrowLeft size={16} /></button>
            </div>
            <p className="hero-note reveal reveal-delay-3">בלי תבניות. בלי מילים גדולות. רק עבודה מדויקת.</p>
          </div>
          <div className="hero-art reveal reveal-delay-2" aria-label="תצוגה מקדימה של אתר מסעדת מנטה">
            <BrowserChrome>
              <div className="hero-screen">
                <div className="hero-screen-head"><span className="hero-screen-brand">מנטה</span><span className="hero-screen-menu">תפריט　הסיפור　הזמנה</span></div>
                <div className="hero-screen-main">
                  <div><h3>טעם שנשאר<br /><span>אחרי הביס.</span></h3><p>מטבח מקומי, חומרי גלם עונתיים, ומקום שכיף לחזור אליו.</p></div>
                  <div className="dish-plate" />
                </div>
              </div>
            </BrowserChrome>
            <div className="hero-float"><strong>+ 47%</strong> יותר פניות<br />בחודש הראשון</div>
          </div>
        </div>
        <div className="scroll-marker"><span />גלו עוד</div>
      </section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">
        <b>FORMA — אתר שנראה טוב</b><i /><b>עובד טוב</b><i /><b>מביא לקוחות</b><i /><b>FORMA — אתר שנראה טוב</b><i /><b>עובד טוב</b><i /><b>מביא לקוחות</b><i />
      </div></div>
    </>
  );
}

function Manifesto() {
  return (
    <section className="section manifesto" id="about">
      <div className="container-wide manifesto-grid">
        <div className="manifesto-copy">
          <div className="eyebrow">מה אנחנו מאמינים</div>
          <h2 className="manifesto-title">עסק טוב לא צריך <mark>לצעוק.</mark><br />הוא צריך להיות ברור.</h2>
        </div>
        <div className="manifesto-side">
          <p>FORMA הוא סטודיו בוטיק לעיצוב ובניית דפי נחיתה. אנחנו נכנסים לעומק של העסק, מוצאים את הסיפור, ובונים לו מקום שנעים לבחור בו.</p>
          <ul className="value-list">
            <li>נוכחות שנשארת בזיכרון <span>01</span></li>
            <li>מסר שאפשר להבין ברגע <span>02</span></li>
            <li>עיצוב שמרגיש כמו העסק שלך <span>03</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ['01', 'מקשיבים', 'שיחה אחת טובה. אנחנו רוצים להבין את העסק, את האנשים ואת הרגע שבו בוחרים בכם.'],
    ['02', 'מזקקים', 'מוצאים את המילים, הסדר והדגש שיגרמו ללקוח הנכון לעצור ולהמשיך.'],
    ['03', 'מעצבים', 'נותנים לצורה לשרת את הסיפור — בקפידה, עד הפרט האחרון.'],
    ['04', 'משיקים', 'בודקים, מלטשים, ומעלים לאוויר אתר שעושה את העבודה שלו.'],
  ];
  return (
    <section className="section" id="process">
      <div className="container-wide">
        <div className="eyebrow">איך זה עובד</div>
        <h2 className="section-title">תהליך פשוט.<br />תוצאה לא פשוטה.</h2>
        <div className="process-grid">{steps.map(([number, title, text]) => <div className="process-step" key={number}><div className="step-line" /><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="section" id="faq">
      <div className="container-wide faq-wrap">
        <div><div className="eyebrow">שאלות ששואלים אותנו</div><h2 className="section-title">בואו נעשה<br />סדר.</h2></div>
        <div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openIndex === index ? 'open' : ''}`} key={faq.question}>
          <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? null : index)} aria-expanded={openIndex === index} data-testid={`button-faq-${index}`}><span>{faq.question}</span><span className="faq-icon"><Plus size={15} /></span></button>
          <div className="faq-answer"><p>{faq.answer}</p></div>
        </div>)}</div>
      </div>
    </section>
  );
}

type FormState = { name: string; email: string };
const emptyForm: FormState = { name: '', email: '' };

function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'נשמח לדעת איך קוראים לך';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'נדרשת כתובת אימייל תקינה';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };
  return (
    <section className="section contact-section" id="contact">
      <div className="container-wide contact-grid">
       <div><div className="eyebrow">הצעד הבא</div><h2 className="contact-title">קובעים שיחה.<br /><em>מתחילים לזוז.</em></h2><p className="contact-copy">השאירו שם ואימייל. נחזור אליכם כדי לקבוע שיחה קצרה ולהבין מה האתר שלכם צריך.</p><div className="contact-detail"><strong>hello@forma-studio.co.il</strong><span>א׳–ה׳ · 09:00–17:00</span></div></div>
        <div className="contact-form">
          {submitted ? <div className="success-state" data-testid="status-form-success"><div className="success-mark"><Check size={23} /></div><h3>קיבלנו. איזה כיף.</h3><p>ההודעה שלך אצלנו, ואנחנו נחזור אליך תוך שני ימי עבודה עם כמה מחשבות ראשונות.</p></div> : <form onSubmit={submit} noValidate>
             <h3 className="form-heading">בואו נקבע זמן</h3>
            <div className="form-grid">
              <div className="field"><label htmlFor="name">שם מלא *</label><input id="name" value={form.name} onChange={(event) => update('name', event.target.value)} className={errors.name ? 'invalid' : ''} placeholder="איך קוראים לך?" data-testid="input-contact-name" /><span className="field-error">{errors.name}</span></div>
              <div className="field"><label htmlFor="email">אימייל *</label><input id="email" type="email" value={form.email} onChange={(event) => update('email', event.target.value)} className={errors.email ? 'invalid' : ''} placeholder="כתובת שאפשר לחזור אליה" data-testid="input-contact-email" /><span className="field-error">{errors.email}</span></div>
            </div>
             <div className="form-submit"><button className="button-primary" type="submit" data-testid="button-contact-submit">כן, בואו נקבע <ArrowLeft size={16} /></button><span className="form-note">שיחה קצרה, בלי התחייבות.<br />רק תשובה מאדם אמיתי.</span></div>
          </form>}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="container-wide footer-inner"><Brand /><span className="footer-note">דפי נחיתה עם אופי, מאז 2024</span><a className="footer-link" href="#top" data-testid="link-footer-top">חזרה למעלה ↑</a></div></footer>;
}

function Home() {
  return <div className="site-shell" dir="rtl"><Header /><main><Hero /><Manifesto /><Process /><FAQ /><Contact /></main><Footer /></div>;
}

function Router() {
  return <RoutedErrorBoundary><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></RoutedErrorBoundary>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;