import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { ZAYTOON_FAQS, type ZaytoonFaq } from '../data/zaytoon';
import '../index.css';

type FaqFilter = 'الكل' | ZaytoonFaq['category'];

const FAQ_TABS: FaqFilter[] = ['الكل', 'الشحن والتوصيل', 'الدفع والطلب', 'الكتب والقراءة'];

function FaqContent() {
  const [filter, setFilter] = useState<FaqFilter>('الكل');

  const items = ZAYTOON_FAQS.filter((item) => filter === 'الكل' || item.category === filter);

  return (
    <section className="mx-auto max-w-[960px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'الأسئلة الشائعة' }]} />

      <div className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs font-medium text-[#6A5F54]">إجابات مباشرة وسريعة</p>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
          الأسئلة الشائعة عن الشحن والطلب
        </h1>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.8] text-[#4E463E]">
          جمعنا هنا أكثر الأسئلة تكراراً عن شراء الكتب العربية في فلسطين، والتوصيل للمحافظات،
          والدفع عند الاستلام، وسياسة الاستبدال.
        </p>
      </div>

      {/* Interactive Filter Tabs */}
      <div
        role="tablist"
        aria-label="تصفية الأسئلة حسب الموضوع"
        className="mt-7 flex flex-wrap gap-1.5"
      >
        {FAQ_TABS.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1F2A38] text-[#F8F5EE]'
                  : 'text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Clear Q&A list formatted for AEO (Direct answer in the first 2 lines) */}
      <div className="mt-8 divide-y divide-[#D8CFC0] border-y border-[#D8CFC0]">
        {items.map((item) => (
          <article key={item.question} className="py-7">
            <p className="text-xs text-[#6A5F54]">{item.category}</p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold leading-snug text-[#1F1B17]">
              {item.question}
            </h2>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.85] text-[#4E463E]">
              {item.answer}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 paper-note border border-[#E2D9C9] p-6">
        <h3 className="font-serif text-xl font-bold text-[#1F1B17]">هل لديك سؤال آخر؟</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4E463E]">
          يسعد فريق مكتبة زيتون بالإجابة عن استفساراتك مباشرةً عبر{' '}
          <a
            href="contact.html"
            className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
          >
            صفحة التواصل مع مكتبة زيتون
          </a>{' '}
          أو خلال زيارتك لفرع شارع الإرسال في رام الله.
        </p>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="faq">
    <FaqContent />
  </SiteLayout>,
);
