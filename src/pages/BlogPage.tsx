import { ArrowLeft } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO, ZAYTOON_ARTICLES } from '../data/zaytoon';
import '../index.css';

function BlogContent() {
  return (
    <section className="mx-auto max-w-[1160px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'المدونة' }]} />

      <div className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs font-medium text-[#6A5F54]">مقالات وأدلة للقراء</p>
        <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
          مدونة مكتبة زيتون الأدبية
        </h1>
        <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.8] text-[#4E463E]">
          مقالات عملية كتبَتها {SITE_INFO.studentName} لمساعدتك على بناء عادة قراءة يومية ثابتة
          واختيار كتابك الأول بثقة، مع أسئلة وإجابات مباشرة بنهاية كل مقال.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {ZAYTOON_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col justify-between border-b border-[#D8CFC0] pb-8"
          >
            <div>
              <a href={article.slug} className="block overflow-hidden rounded-sm bg-[#E6DFD1]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>
              <p className="mt-4 text-xs text-[#6A5F54]">
                {article.category} &middot; {article.dateLabel} &middot; {article.readTime}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold leading-snug text-[#1F1B17]">
                <a href={article.slug} className="hover:text-[#9A462A]">
                  {article.title}
                </a>
              </h2>
              <p className="mt-3 text-sm leading-[1.8] text-[#4E463E]">{article.description}</p>
            </div>

            <a
              href={article.slug}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2A38] hover:text-[#9A462A]"
            >
              <span>متابعة قراءة مقال «{article.category}»</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="blog">
    <BlogContent />
  </SiteLayout>,
);
