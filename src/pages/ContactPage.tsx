import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO } from '../data/zaytoon';
import '../index.css';

function ContactContent() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('استفسار عن توفر كتاب');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('يرجى تعبئة الاسم والبريد الإلكتروني ونص الرسالة.');
      return;
    }
    setError('');
    setSent(true);
  }

  return (
    <section className="mx-auto max-w-[1160px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'تواصل معنا' }]} />

      <div className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs font-medium text-[#6A5F54]">نسعد برسائلك وزيارتك</p>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
          تواصل مع مكتبة زيتون في رام الله
        </h1>
        <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.8] text-[#4E463E]">
          تبحث عن كتاب غير مدرج في الفهرس أو ترغب في تنسيق تغليف هدية أو طلب لمجموعة قراءة؟
          راسلنا وسنردّ عليك خلال يوم عمل واحد.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="paper-note border border-[#E2D9C9] p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3F513D] text-[#F8F5EE]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#1F1B17]">
                وصلتنا رسالتك، شكراً لك يا {name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463E]">
                سيتابع فريق مكتبة زيتون طلبك بخصوص «{subject}» ويرد على البريد{' '}
                <span dir="ltr">{email}</span> قريباً.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 inline-flex min-h-[40px] items-center rounded-md border border-[#1F2A38] px-4 py-2 text-xs font-medium text-[#1F2A38] cursor-pointer"
              >
                إرسال رسالة أخرى
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">نموذج المراسلة</h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium text-[#4E463E]">
                    الاسم الكامل
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="سالم عبد الله"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm focus:border-[#1F2A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-[#4E463E]">
                    البريد الإلكتروني
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-right text-sm focus:border-[#1F2A38] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-medium text-[#4E463E]">
                  موضوع الرسالة
                </label>
                <select
                  id="c-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm focus:border-[#1F2A38] focus:outline-none"
                >
                  <option>استفسار عن توفر كتاب</option>
                  <option>متابعة طلب وتوصيل</option>
                  <option>تغليف هدايا أو طلبات جماعية</option>
                  <option>تعاون أو استضافة أمسية</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-medium text-[#4E463E]">
                  الرسالة
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="اكتب استفسارك هنا..."
                  className="mt-1.5 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] p-3 text-sm focus:border-[#1F2A38] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs font-medium text-[#9A462A]">{error}</p>}

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#1F2A38] px-7 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
              >
                إرسال الرسالة
              </button>
            </form>
          )}
        </div>

        {/* Store Details + Hours */}
        <aside className="lg:col-span-5">
          <div className="border-t border-[#D8CFC0] pt-6 lg:border-t-0 lg:border-r lg:pr-10 lg:pt-0">
            <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">العنوان وساعات العمل</h2>

            <ul className="mt-6 space-y-5 text-sm text-[#352F29]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A462A]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#6A5F54]">العنوان</h3>
                  <p className="mt-1">{SITE_INFO.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A462A]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#6A5F54]">ساعات العمل</h3>
                  <p className="mt-1">{SITE_INFO.hours}</p>
                  <p className="mt-0.5 text-xs text-[#6A5F54]">{SITE_INFO.fridayHours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9A462A]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#6A5F54]">الهاتف</h3>
                  <p dir="ltr" className="mt-1 tabular-nums" style={{ textAlign: 'right' }}>
                    {SITE_INFO.phone}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9A462A]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#6A5F54]">البريد الإلكتروني</h3>
                  <p dir="ltr" className="mt-1" style={{ textAlign: 'right' }}>
                    {SITE_INFO.email}
                  </p>
                </div>
              </li>
            </ul>

            <img
              src="/images/reading-room-palestine.jpg"
              alt="قاعة القراءة في مكتبة زيتون مساءً مع طاولات خشبية وأرفف كتب مضاءة"
              loading="lazy"
              className="mt-8 aspect-[16/10] w-full rounded-sm object-cover bg-[#E6DFD1]"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="contact">
    <ContactContent />
  </SiteLayout>,
);
