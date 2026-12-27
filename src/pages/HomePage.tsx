import { ArrowDownLeft, ArrowLeft, Plus } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { SiteLayout, useBag } from '../components/SiteLayout';
import {
  SITE_INFO,
  ZAYTOON_ARTICLES,
  ZAYTOON_BOOKS,
  formatIls,
} from '../data/zaytoon';
import '../index.css';

function HomeContent() {
  const { addToBag } = useBag();
  const featured = ZAYTOON_BOOKS.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#D8CFC0] bg-[#F8F5EE]">
        <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
              <div>
                <p className="text-xs font-medium text-[#5C5248]">
                  مكتبة عربية مستقلة &middot; رام الله، فلسطين
                </p>

                <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.3vw,3.65rem)] font-bold leading-[1.18] text-[#1F1B17]">
                  شراء كتب عربية في فلسطين بروحٍ هادئة.
                </h1>

                <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.85] text-[#4E463E]">
                  نختار لك في مكتبة زيتون روايات فلسطينية وعربية وأعمالاً عالمية مترجمة بعناية، مع
                  بطاقة إهداء مكتوبة بخط اليد وتوصيل إلى جميع محافظات الضفة الغربية والقدس.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="books.html"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1F2A38] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2C3A4D]"
                  >
                    تصفّح مكتبة الكتب العربية
                  </a>
                  <a
                    href="#featured-books"
                    className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#8B6E4E]/50 pb-0.5 text-sm font-medium text-[#1F1B17] whitespace-nowrap shrink-0 hover:border-[#1F1B17]"
                  >
                    <span>شاهد مختارات الأسبوع</span>
                    <ArrowDownLeft className="h-4 w-4 text-[#5C5248]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-10 border-t border-[#D8CFC0] pt-5">
                <p className="text-xs text-[#6A5F54]">استكشف صفحات المكتبة</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#1F1B17]">
                  <a href="about.html" className="hover:text-[#9A462A]">
                    قصة مكتبة زيتون
                  </a>
                  <span aria-hidden="true" className="text-[#B5A998]">
                    &middot;
                  </span>
                  <a href="faq.html" className="hover:text-[#9A462A]">
                    الأسئلة الشائعة عن الشحن
                  </a>
                  <span aria-hidden="true" className="text-[#B5A998]">
                    &middot;
                  </span>
                  <a href="docs.html" className="hover:text-[#9A462A]">
                    توثيق المشروع
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <figure className="flex h-full flex-col">
                <div className="relative h-[320px] w-full overflow-hidden rounded-sm bg-[#E6DFD1] sm:h-[420px] lg:h-full lg:min-h-[440px]">
                  <img
                    src="/images/zaytoon-library-hero.jpg"
                    alt="رفوف خشبية مشمسة في مكتبة زيتون تعرض روايات عربية ومترجمة مع بطاقة اختيارات القيّمين وكوب قهوة"
                    width="1280"
                    height="720"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#6A5F54]">
                  <span>الرف الأمامي في فرع شارع الإرسال، رام الله</span>
                  <span className="hidden sm:inline">مختارات متجددة كل أسبوع</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-Column Operational Utility Strip */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#D8CFC0] pt-6 md:grid-cols-4 md:gap-8">
            <div>
              <p className="text-xs text-[#6A5F54]">ساعات العمل</p>
              <p className="mt-1 text-sm font-medium text-[#1F1B17]">السبت – الخميس، 09:30–20:00</p>
            </div>
            <div>
              <p className="text-xs text-[#6A5F54]">الموقع</p>
              <p className="mt-1 text-sm font-medium text-[#1F1B17]">شارع الإرسال، رام الله</p>
            </div>
            <div>
              <p className="text-xs text-[#6A5F54]">طريقة الدفع</p>
              <p className="mt-1 text-sm font-medium text-[#1F1B17]">نقداً عند الاستلام بالشيكل</p>
            </div>
            <div>
              <p className="text-xs text-[#6A5F54]">التوصيل المجاني</p>
              <p className="mt-1 text-sm font-medium text-[#1F1B17] tabular-nums">
                للطلبات فوق {formatIls(SITE_INFO.freeShippingIls)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section id="featured-books" className="border-b border-[#D8CFC0] bg-[#F2ECE1]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#6A5F54]">مختارات هذا الأسبوع</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#1F1B17]">
                كتب نوصي بقراءتها الآن
              </h2>
            </div>
            <a
              href="books.html"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2A38] hover:text-[#9A462A]"
            >
              <span>عرض جميع الكتب الثمانية</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featured.map((book) => (
              <article
                key={book.id}
                className="group flex flex-col justify-between border-b border-[#D8CFC0] pb-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <a
                    href={`books.html#${book.id}`}
                    className="block overflow-hidden rounded-sm bg-[#E6DFD1]"
                  >
                    <img
                      src={book.image}
                      alt={book.imageAlt}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                  <p className="mt-4 text-xs text-[#6A5F54]">
                    {book.author} &middot; {book.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#1F1B17]">
                    <a href={`books.html#${book.id}`} className="hover:text-[#9A462A]">
                      {book.title}
                    </a>
                  </h3>
                  <blockquote className="paper-note mt-3 border border-[#E2D9C9] p-3.5">
                    <p className="font-serif text-[14.5px] leading-[1.7] text-[#352F29]">
                      «{book.staffNote}»
                    </p>
                  </blockquote>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2">
                  <span className="font-mono text-base font-medium text-[#1F1B17] tabular-nums">
                    {formatIls(book.priceIls)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToBag(book.id)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#1F2A38] px-3.5 py-1.5 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>أضف للحقيبة</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="bg-[#F8F5EE]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#6A5F54]">المدونة الأدبية</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-bold text-[#1F1B17]">
                مقالات تساعدك على القراءة أكثر
              </h2>
            </div>
            <a
              href="blog.html"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2A38] hover:text-[#9A462A]"
            >
              <span>تصفّح جميع مقالات المدونة</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ZAYTOON_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between border-b border-[#D8CFC0] pb-6"
              >
                <div>
                  <a href={article.slug} className="block overflow-hidden rounded-sm bg-[#E6DFD1]">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                  <p className="mt-4 text-xs text-[#6A5F54]">
                    {article.category} &middot; {article.dateLabel} &middot; {article.readTime}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold leading-snug text-[#1F1B17]">
                    <a href={article.slug} className="hover:text-[#9A462A]">
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E463E]">
                    {article.description}
                  </p>
                </div>
                <a
                  href={article.slug}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1F2A38] hover:text-[#9A462A]"
                >
                  <span>اقرأ دليل «{article.category}» كاملاً</span>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="home">
    <HomeContent />
  </SiteLayout>,
);
