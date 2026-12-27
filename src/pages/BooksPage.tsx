import { BookOpen, Plus, Search, Shuffle, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout, useBag } from '../components/SiteLayout';
import {
  ZAYTOON_BOOKS,
  type ZaytoonBook,
  type ZaytoonCategory,
  formatIls,
} from '../data/zaytoon';
import '../index.css';

type FilterCat = 'الكل' | ZaytoonCategory;

const CATEGORIES: FilterCat[] = [
  'الكل',
  'أدب فلسطيني',
  'روايات عربية',
  'أدب عالمي مترجم',
  'شعر وطبيعة',
  'سيرة ومقال',
];

function BooksContent() {
  const { addToBag } = useBag();
  const [category, setCategory] = useState<FilterCat>('الكل');
  const [query, setQuery] = useState('');
  const [pickedBook, setPickedBook] = useState<ZaytoonBook | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ZAYTOON_BOOKS.filter((book) => {
      if (category !== 'الكل' && book.category !== category) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  function pickRandomBook() {
    const pool = filtered.length > 0 ? filtered : ZAYTOON_BOOKS;
    const candidates = pickedBook && pool.length > 1
      ? pool.filter((b) => b.id !== pickedBook.id)
      : pool;
    const choice = candidates[Math.floor(Math.random() * candidates.length)];
    setPickedBook(choice);
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'الكتب' }]} />

      <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC0] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#6A5F54]">
            فهرس الكتب &middot; الأسعار بالشيكل (ILS)
          </p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
            مكتبة الكتب العربية والروايات المترجمة
          </h1>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.8] text-[#4E463E]">
            اختر كتابك القادم من بين ثمانية أعمال منتقاة بعناية في الأدب الفلسطيني، والرواية
            العالمية، والسير، والطبيعة — أو جرّب زر «اختاري لي كتاب» إن كنت متحّيراً.
          </p>
        </div>

        <button
          type="button"
          onClick={pickRandomBook}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#9A462A] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#823A22] cursor-pointer"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          <span>اختاري لي كتاب</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#D8CFC0] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="تصفية الكتب حسب التصنيف"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1F2A38] text-[#F8F5EE]'
                    : 'text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <label className="relative w-full sm:w-[250px]">
          <span className="sr-only">ابحث بالعنوان أو المؤلف</span>
          <Search
            className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A5F54]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالعنوان أو اسم الكاتب"
            className="h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] pr-9 pl-8 text-xs text-[#1F1B17] focus:border-[#1F2A38] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#6A5F54] hover:text-[#1F1B17] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Books Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-sm border border-[#D8CFC0] bg-[#F2ECE1] px-6 py-14 text-center">
          <p className="font-serif text-xl font-bold text-[#1F1B17]">
            لم نجد كتباً مطابقة لبحثك.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('الكل');
              setQuery('');
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[#1F2A38] px-5 py-2 text-xs font-medium text-[#F8F5EE] cursor-pointer"
          >
            عرض جميع الكتب
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((book) => (
            <article
              id={book.id}
              key={book.id}
              className="group flex flex-col justify-between border-b border-[#D8CFC0] pb-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="overflow-hidden rounded-sm bg-[#E6DFD1]">
                  <img
                    src={book.image}
                    alt={book.imageAlt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-xs text-[#6A5F54]">
                  {book.category} &middot; {book.year} &middot; {book.pages} صفحة
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold leading-snug text-[#1F1B17]">
                  {book.title}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-[#4E463E]">{book.author}</p>
                <p className="mt-3 text-sm leading-[1.75] text-[#4E463E]">{book.description}</p>

                <blockquote className="paper-note mt-4 border border-[#E2D9C9] p-3.5">
                  <p className="font-serif text-[14px] leading-[1.65] text-[#352F29]">
                    «{book.staffNote}»
                  </p>
                  <footer className="mt-1.5 text-xs text-[#6A5F54]">
                    &mdash; {book.staffName}
                  </footer>
                </blockquote>

                <a
                  href={book.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#5C5248] underline underline-offset-4 hover:text-[#1F1B17]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{book.externalLabel}</span>
                </a>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6DFD1] pt-4">
                <div>
                  <span className="block text-[11px] text-[#6A5F54]">السعر</span>
                  <span className="font-mono text-base font-semibold text-[#1F1B17] tabular-nums">
                    {formatIls(book.priceIls)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => addToBag(book.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#1F2A38] px-4 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>أضف للحقيبة</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Helpful Internal Link */}
      <div className="mt-14 border-t border-[#D8CFC0] pt-8 text-sm text-[#4E463E]">
        <span>محتار في اختيار كتابك الأول؟ </span>
        <a
          href="article-first-book.html"
          className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
        >
          اقرأ دليل «كيف تختار كتابك الأول؟»
        </a>
        <span> أو اطّلع على </span>
        <a
          href="faq.html"
          className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
        >
          الأسئلة الشائعة عن الشحن والدفع
        </a>
        .
      </div>

      {/* "اختاري لي كتاب" Recommendation Modal */}
      {pickedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="random-pick-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B17]/55 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickedBook(null);
          }}
        >
          <div className="relative w-full max-w-[680px] overflow-hidden rounded-sm border border-[#D8CFC0] bg-[#F8F5EE] shadow-2xl">
            <button
              type="button"
              onClick={() => setPickedBook(null)}
              aria-label="إغلاق الاقتراح"
              className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CFC0] bg-[#F8F5EE] hover:bg-[#ECE5D7] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="bg-[#E6DFD1] sm:col-span-5">
                <img
                  src={pickedBook.image}
                  alt={pickedBook.imageAlt}
                  className="h-full max-h-[340px] w-full object-cover sm:max-h-none"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <p className="text-xs font-medium text-[#9A462A]">
                    اقتراح مكتبة زيتون لك اليوم
                  </p>
                  <h3
                    id="random-pick-title"
                    className="mt-2 font-serif text-3xl font-bold text-[#1F1B17]"
                  >
                    {pickedBook.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C5248]">
                    {pickedBook.author} &middot; {pickedBook.category}
                  </p>
                  <p className="mt-4 text-sm leading-[1.75] text-[#4E463E]">
                    {pickedBook.description}
                  </p>
                  <p className="mt-3 font-mono text-lg font-semibold text-[#1F1B17] tabular-nums">
                    {formatIls(pickedBook.priceIls)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addToBag(pickedBook.id);
                      setPickedBook(null);
                    }}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-md bg-[#1F2A38] px-4 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
                  >
                    أضف هذا الكتاب للحقيبة
                  </button>
                  <button
                    type="button"
                    onClick={pickRandomBook}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#1F2A38]/30 px-4 py-2 text-xs font-medium text-[#1F2A38] hover:border-[#1F2A38] cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>اقتراح آخر</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="books">
    <BooksContent />
  </SiteLayout>,
);
