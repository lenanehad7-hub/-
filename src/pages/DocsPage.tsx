import { Check, Download } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO } from '../data/zaytoon';
import '../index.css';

const CHECKLIST_GROUPS = [
  {
    title: 'أولاً: صفحات الموقع (9 صفحات + صفحة 404)',
    items: [
      { label: 'index.html — الرئيسية مع مخطط Organization', done: true },
      { label: 'books.html — 8 كتب مع فلترة وبحث وزر «اختاري لي كتاب»', done: true },
      { label: 'about.html — من نحن وقصة مكتبة زيتون', done: true },
      { label: 'blog.html — فهرس المدونة الأدبية', done: true },
      { label: 'article-reading-habit.html — مقال عادة القراءة اليومية', done: true },
      { label: 'article-first-book.html — مقال اختيار كتابك الأول', done: true },
      { label: 'faq.html — الأسئلة الشائعة مع FAQPage Schema', done: true },
      { label: 'contact.html — تواصل معنا مع LocalBusiness Schema', done: true },
      { label: 'docs.html — التوثيق الكامل وإجابات المناقشة', done: true },
      { label: '404.html — صفحة خطأ مخصصة مع رابط للرئيسية', done: true },
    ],
  },
  {
    title: 'ثانياً: تحسين محركات البحث (SEO)',
    items: [
      { label: 'title مختلف بكل صفحة يحتوي كلمة مفتاحية عربية', done: true },
      { label: 'meta description فريد (~140–155 حرفاً) بكل صفحة', done: true },
      { label: 'canonical + Open Graph + Twitter Cards + صورة مشاركة og-share-zaytoon.jpg', done: true },
      { label: 'H1 واحد فقط بكل صفحة يتبعه H2 ثم H3 بالتسلسل', done: true },
      { label: 'أسماء صور وصفية مثل rijal-fi-alshams.jpg مع نص بديل alt بالعربي', done: true },
      { label: 'روابط داخلية بنص وصفي (بدون «اضغط هنا») وروابط خارجية بـ rel="noopener noreferrer"', done: true },
    ],
  },
  {
    title: 'ثالثاً: تحسين محركات الإجابة (AEO)',
    items: [
      { label: 'أسئلة كاملة وإجابات مباشرة في أول سطرين بصفحة FAQ ونهاية المقالين', done: true },
      { label: 'FAQPage JSON-LD بصفحة faq.html', done: true },
      { label: 'Article JSON-LD بالمقالين مع اسم الكاتبة لينا الحاج سالم وتاريخ النشر', done: true },
      { label: 'Book JSON-LD بالشيكل ILS بصفحة books.html', done: true },
      { label: 'Organization بصفحة index.html و LocalBusiness بصفحة contact.html', done: true },
      { label: 'BreadcrumbList بالمقالين', done: true },
    ],
  },
  {
    title: 'رابعاً: GEO والملفات التقنية',
    items: [
      { label: 'sitemap.xml يضم روابط الصفحات التسع', done: true },
      { label: 'robots.txt يسمح بالزحف ويشير إلى sitemap.xml', done: true },
      { label: 'llms.txt يشرح الموقع وصفحاته للذكاء الاصطناعي', done: true },
      { label: 'favicon.svg وصفحة 404.html وإعدادات netlify.toml', done: true },
    ],
  },
];

function DocsContent() {
  return (
    <article className="mx-auto max-w-[980px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'التوثيق' }]} />

      <header className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs font-medium text-[#6A5F54]">
          إعداد الطالبة: {SITE_INFO.studentName} &middot; الرقم الجامعي: {SITE_INFO.studentId}
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
          توثيق مشروع مكتبة زيتون (SEO &middot; AEO &middot; GEO)
        </h1>
        <p className="mt-3 max-w-[66ch] text-[15px] leading-[1.85] text-[#4E463E]">
          توثّق هذه الصفحة جميع العناصر التقنية والمحتوى والبيانات المنظّمة المطبّقة في موقع مكتبة
          زيتون، إلى جانب أمثلة حية من الشيفرة المصدرية وإجابات جاهزة لأسئلة المناقشة.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="/downloads/zaytoon-library-site.zip"
            download="zaytoon-library-site.zip"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1F2A38] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>تحميل الموقع كاملاً كملف مضغوط (ZIP)</span>
          </a>
          <span className="text-xs text-[#6A5F54]">
            جاهز للرفع على Netlify أو النقل إلى Android Studio (WebView) &middot; 2.0 MB
          </span>
        </div>
      </header>

      {/* Checklist Overview */}
      <section className="mt-12 space-y-10">
        <h2 className="font-serif text-3xl font-bold text-[#1F1B17]">قائمة التحقق الكاملة</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {CHECKLIST_GROUPS.map((group) => (
            <div key={group.title} className="border-t border-[#D8CFC0] pt-5">
              <h3 className="font-serif text-xl font-bold text-[#1F1B17]">{group.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#352F29]">
                {group.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3F513D]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Code Examples from the Site */}
      <section className="mt-14 border-t border-[#D8CFC0] pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#1F1B17]">أمثلة مطبّقة من الموقع</h2>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              مثال Schema.org للكتاب بالشيكل (من صفحة books.html)
            </h3>
            <pre
              dir="ltr"
              className="mt-3 overflow-x-auto rounded-sm bg-[#1F2A38] p-4 font-mono text-xs leading-relaxed text-[#F8F5EE]"
            >
{`{
  "@context": "https://schema.org",
  "@type": "Book",
  "name": "رجال في الشمس",
  "author": { "@type": "Person", "name": "غسان كنفاني" },
  "offers": {
    "@type": "Offer",
    "price": "35",
    "priceCurrency": "ILS",
    "availability": "https://schema.org/InStock"
  }
}`}
            </pre>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              مثال روابط الملفات التقنية (GEO)
            </h3>
            <ul className="mt-3 flex flex-wrap gap-4 text-sm">
              <li>
                <a
                  href="sitemap.xml"
                  className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
                >
                  ملف sitemap.xml
                </a>
              </li>
              <li>
                <a
                  href="robots.txt"
                  className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
                >
                  ملف robots.txt
                </a>
              </li>
              <li>
                <a
                  href="llms.txt"
                  className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
                >
                  ملف llms.txt
                </a>
              </li>
              <li>
                <a
                  href="404.html"
                  className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
                >
                  معاينة صفحة 404.html
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Oral Defense Q&A */}
      <section className="mt-14 border-t border-[#D8CFC0] pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#1F1B17]">إجابات أسئلة المناقشة</h2>

        <div className="mt-6 space-y-6">
          <div className="paper-note border border-[#E2D9C9] p-6">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              السؤال الأول: لماذا اخترتِ هذه الكلمات المفتاحية؟
            </h3>
            <p className="mt-3 text-sm leading-[1.85] text-[#4E463E]">
              اخترت كلمات مفتاحية عالية النية الشرائية ومرتبطة بالموقع الجغرافي الفعلي للمكتبة، مثل
              «شراء كتب عربية في فلسطين»، «كتب غسان كنفاني في رام الله»، «توصيل كتب للضفة الغربية
              والقدس»، و«كيف أختار كتابي الأول». هذه العبارات تطابق ما يبحث عنه القارئ الفلسطيني
              فعلياً، وتجمع بين الكلمات التجارية (شراء وتوصيل) والمعلوماتية (عادة القراءة) لجذب
              الزوار في مختلف مراحل الاهتمام.
            </p>
          </div>

          <div className="paper-note border border-[#E2D9C9] p-6">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              السؤال الثاني: ما الفرق بين SEO وAEO وGEO؟
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-right text-sm">
                <thead>
                  <tr className="border-b border-[#D8CFC0] text-xs text-[#6A5F54]">
                    <th className="py-2.5 pl-4 font-semibold">المفهوم</th>
                    <th className="py-2.5 pl-4 font-semibold">الهدف الرئيسي</th>
                    <th className="py-2.5 font-semibold">كيف طُبّق في مكتبة زيتون؟</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DFD1] text-[#352F29]">
                  <tr>
                    <td className="py-3 pl-4 font-mono font-semibold" dir="ltr" style={{ textAlign: 'right' }}>
                      SEO
                    </td>
                    <td className="py-3 pl-4">
                      تحسين ظهور الصفحات في نتائج البحث التقليدية (مثل Google).
                    </td>
                    <td className="py-3">
                      عناوين ووصف فريد لكل صفحة، تسلسل H1–H3، صور مضغوطة بـ alt عربي، روابط وصفية، وsitemap.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pl-4 font-mono font-semibold" dir="ltr" style={{ textAlign: 'right' }}>
                      AEO
                    </td>
                    <td className="py-3 pl-4">
                      تجهيز المحتوى ليُقتبس مباشرة كإجابة سريعة (Answer Engine).
                    </td>
                    <td className="py-3">
                      إجابات مباشرة بأول سطرين ومخططات JSON-LD: FAQPage وBook وArticle وLocalBusiness وBreadcrumbList.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pl-4 font-mono font-semibold" dir="ltr" style={{ textAlign: 'right' }}>
                      GEO
                    </td>
                    <td className="py-3 pl-4">
                      تمكين محركات الذكاء الاصطناعي التوليدية من فهم الموقع والاستشهاد به.
                    </td>
                    <td className="py-3">
                      ملف <span dir="ltr" className="font-mono">llms.txt</span> واضح يشرح المكتبة وجميع صفحاتها وأسعارها، وبيانات منظمة متسقة.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Performance & Lighthouse Screenshot Slot */}
      <section className="mt-14 border-t border-[#D8CFC0] pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#1F1B17]">
          الأداء وضغط الصور وفحص Lighthouse
        </h2>
        <p className="mt-3 max-w-[66ch] text-sm leading-[1.8] text-[#4E463E]">
          تم ضغط جميع الصور داخل مجلد <span dir="ltr" className="font-mono">/public/images/</span>{' '}
          من نحو <strong>10 MB</strong> إلى <strong>1.9 MB</strong> مع استخدام صيغة JPEG
          المتدرّجة والتحميل الكسول (<span dir="ltr" className="font-mono">loading="lazy"</span>).
          بعد الرفع على Netlify، التقطي صورة لنتيجة Lighthouse وضعيها في المساحة أدناه.
        </p>

        <div className="mt-6 rounded-sm border border-dashed border-[#B5A998] bg-[#F2ECE1] p-8 text-center">
          <p className="font-serif text-xl font-bold text-[#1F1B17]">
            مساحة لقطة شاشة نتيجة Lighthouse بعد الرفع على Netlify
          </p>
          <p className="mx-auto mt-2 max-w-[52ch] text-xs leading-relaxed text-[#5C5248]">
            بعد نشر الموقع، افتحي أدوات المطوّر في Chrome &rarr; Lighthouse &rarr; Generate Report،
            ثم احفظي الصورة باسم{' '}
            <span dir="ltr" className="font-mono">
              public/images/lighthouse-report.jpg
            </span>{' '}
            واعرضيها هنا.
          </p>
        </div>
      </section>
    </article>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="docs">
    <DocsContent />
  </SiteLayout>,
);
