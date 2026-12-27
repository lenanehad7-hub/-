import { Check } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SHOP_DETAILS } from '../data/catalog';

interface FooterProps {
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function Footer({ subscribedEmail, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setError('يرجى إدخال بريد إلكتروني صحيح.');
      return;
    }
    setError('');
    onSubscribe(cleaned);
    setEmail('');
  }

  return (
    <footer className="bg-[#EFE9DC] text-[#1F1B17]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Shop Identity */}
          <div className="md:col-span-4">
            <a href="#top" className="font-serif text-2xl font-bold">
              {SHOP_DETAILS.fullName}
            </a>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#4E463E]">
              مكتبة مستقلة للحي تحتفي بالقراءة المتأنّية، والتجليد المخيط، والأمسيات الأدبية
              الأسبوعية.
            </p>
          </div>

          {/* Visit */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-[#5C5248]">زيارة المكتبة</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#352F29]">
              <li>{SHOP_DETAILS.address}</li>
              <li className="tabular-nums">{SHOP_DETAILS.hours}</li>
              <li dir="ltr" style={{ textAlign: 'right' }} className="tabular-nums">
                {SHOP_DETAILS.phone}
              </li>
              <li dir="ltr" style={{ textAlign: 'right' }}>
                {SHOP_DETAILS.email}
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold text-[#5C5248]">أقسام الموقع</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#352F29]">
              <li>
                <a href="#staff-picks" className="hover:text-[#9A462A]">
                  اختيارات القيّمين
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[#9A462A]">
                  الفهرس
                </a>
              </li>
              <li>
                <a href="#reading-lists" className="hover:text-[#9A462A]">
                  قوائم القراءة
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#9A462A]">
                  الفعاليات
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-[#5C5248]">رسالة الرف الأسبوعية</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4E463E]">
              رسالة هادئة كل أحد بثلاثة إصدارات جديدة وكتاب حلقة الخميس.
            </p>

            {subscribedEmail ? (
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#3F513D]">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تم الاشتراك بالبريد {subscribedEmail}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  البريد الإلكتروني
                </label>
                <div className="flex gap-2">
                  <input
                    id="newsletter-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 min-w-0 flex-1 rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-right text-xs text-[#1F1B17] placeholder:text-[#86796C] focus:border-[#1F2A38] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-md bg-[#1F2A38] px-4 text-xs font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 hover:bg-[#2C3A4D] cursor-pointer"
                  >
                    اشتراك
                  </button>
                </div>
                {error && <p className="text-xs text-[#9A462A]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#D8CFC0] pt-6 text-xs text-[#6A5F54] sm:flex-row sm:items-center">
          <p>&copy; 2026 {SHOP_DETAILS.fullName}. جميع الحقوق محفوظة.</p>
          <p>412 شارع ألدر &middot; مفتوح يومياً حتى 20:00</p>
        </div>
      </div>
    </footer>
  );
}
