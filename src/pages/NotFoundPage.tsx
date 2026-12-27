import { createRoot } from 'react-dom/client';
import { SiteLayout } from '../components/SiteLayout';
import '../index.css';

function NotFoundContent() {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-24 text-center lg:py-32">
      <p className="font-mono text-sm font-medium text-[#9A462A]" dir="ltr">
        404
      </p>
      <h1 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-[1.18] text-[#1F1B17]">
        عذراً، هذه الصفحة ليست على الرف.
      </h1>
      <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.8] text-[#4E463E]">
        يبدو أن الرابط الذي حاولت زيارته غير موجود أو نُقل إلى رفّ آخر في مكتبة زيتون. يمكنك
        العودة إلى الرئيسية أو استكشاف الكتب المتوفرة الآن.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="index.html"
          className="inline-flex min-h-[44px] items-center rounded-md bg-[#1F2A38] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D]"
        >
          العودة إلى الصفحة الرئيسية
        </a>
        <a
          href="books.html"
          className="inline-flex min-h-[44px] items-center rounded-md border border-[#1F2A38]/30 px-6 py-2.5 text-sm font-medium text-[#1F2A38] hover:border-[#1F2A38]"
        >
          تصفّح مكتبة الكتب العربية
        </a>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="404">
    <NotFoundContent />
  </SiteLayout>,
);
