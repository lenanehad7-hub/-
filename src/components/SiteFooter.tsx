import { SITE_INFO } from '../data/zaytoon';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D8CFC0] bg-[#EFE9DC] text-[#1F1B17]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <a href="index.html" className="font-serif text-2xl font-bold text-[#1F1B17]">
              {SITE_INFO.name}
            </a>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-[#4E463E]">
              مكتبة عربية مستقلة في رام الله تجمع الكتب الأدبية المختارة بعناية، والأعمال الفلسطينية
              والمترجمة، مع توصيل لجميع محافظات فلسطين.
            </p>
          </div>

          {/* Internal Site Pages */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-[#5C5248]">صفحات المكتبة</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#352F29]">
              <li>
                <a href="index.html" className="hover:text-[#9A462A]">
                  الصفحة الرئيسية
                </a>
              </li>
              <li>
                <a href="books.html" className="hover:text-[#9A462A]">
                  تصفّح مكتبة الكتب العربية
                </a>
              </li>
              <li>
                <a href="about.html" className="hover:text-[#9A462A]">
                  تعرّف على قصة مكتبة زيتون
                </a>
              </li>
              <li>
                <a href="blog.html" className="hover:text-[#9A462A]">
                  مقالات المدونة الأدبية
                </a>
              </li>
            </ul>
          </div>

          {/* Help & Docs */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold text-[#5C5248]">المساعدة والتوثيق</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#352F29]">
              <li>
                <a href="faq.html" className="hover:text-[#9A462A]">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="contact.html" className="hover:text-[#9A462A]">
                  تواصل معنا
                </a>
              </li>
              <li>
                <a href="docs.html" className="hover:text-[#9A462A]">
                  توثيق المشروع
                </a>
              </li>
              <li>
                <a
                  href="https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D8%A8_%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86%D9%8A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9A462A]"
                >
                  الأدب الفلسطيني (ويكيبيديا)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-[#5C5248]">زيارة المكتبة</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#352F29]">
              <li>{SITE_INFO.address}</li>
              <li>{SITE_INFO.hours}</li>
              <li dir="ltr" style={{ textAlign: 'right' }} className="tabular-nums">
                {SITE_INFO.phone}
              </li>
              <li dir="ltr" style={{ textAlign: 'right' }}>
                {SITE_INFO.email}
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Student Attribution Bar on EVERY page */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#D8CFC0] pt-6 text-xs text-[#4E463E] sm:flex-row sm:items-center">
          <p>
            إعداد الطالبة: <strong className="font-semibold text-[#1F1B17]">{SITE_INFO.studentName}</strong>
            {' '}&middot;{' '}
            الرقم الجامعي:{' '}
            <strong dir="ltr" className="font-mono font-semibold text-[#1F1B17] tabular-nums">
              {SITE_INFO.studentId}
            </strong>
          </p>
          <p>&copy; 2026 {SITE_INFO.name}. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
