import { Bookmark, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatMoney, getDefaultEdition } from '../data/catalog';
import type { Book, BookCategory, BookFormat } from '../types/bookstore';
import { BookCover } from './BookCover';

interface CatalogSectionProps {
  books: Book[];
  savedIds: string[];
  onToggleSave: (bookId: string) => void;
  onSelectBook: (book: Book) => void;
  onQuickAdd: (book: Book, format: BookFormat) => void;
}

type CategoryFilter = 'الكل' | BookCategory | 'المحفوظات';
type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'year-desc';

const CATEGORY_TABS: Array<{ value: CategoryFilter; label: string }> = [
  { value: 'الكل', label: 'الكل' },
  { value: 'الرواية', label: 'الرواية' },
  { value: 'الأدب العالمي', label: 'الأدب العالمي' },
  { value: 'المقال والسيرة', label: 'المقال والسيرة' },
  { value: 'الشعر والطبيعة', label: 'الشعر والطبيعة' },
];

export function CatalogSection({
  books,
  savedIds,
  onToggleSave,
  onSelectBook,
  onQuickAdd,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('الكل');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredBooks = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const list = books.filter((book) => {
      if (activeCategory === 'المحفوظات') {
        if (!savedIds.includes(book.id)) return false;
      } else if (activeCategory !== 'الكل' && book.category !== activeCategory) {
        return false;
      }

      if (inStockOnly && !book.editions.some((e) => e.inStock)) {
        return false;
      }

      if (!normalized) return true;
      return (
        book.title.toLowerCase().includes(normalized) ||
        (book.subtitle && book.subtitle.toLowerCase().includes(normalized)) ||
        book.author.toLowerCase().includes(normalized) ||
        book.publisher.toLowerCase().includes(normalized) ||
        book.category.toLowerCase().includes(normalized) ||
        book.tags.some((t) => t.toLowerCase().includes(normalized))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') {
        return getDefaultEdition(a).price - getDefaultEdition(b).price;
      }
      if (sortBy === 'price-desc') {
        return getDefaultEdition(b).price - getDefaultEdition(a).price;
      }
      if (sortBy === 'year-desc') {
        return b.year - a.year;
      }
      const aScore = (a.staffPick ? 2 : 0) + (a.featuredOnShelf ? 1 : 0);
      const bScore = (b.staffPick ? 2 : 0) + (b.featuredOnShelf ? 1 : 0);
      return bScore - aScore;
    });
  }, [books, activeCategory, query, sortBy, inStockOnly, savedIds]);

  const hasFilters = activeCategory !== 'الكل' || query.trim() !== '' || inStockOnly;

  return (
    <section id="catalog" className="border-b border-[#D8CFC0] bg-[#F8F5EE]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#6A5F54]">
              المخزون الحالي &middot; <span className="tabular-nums">{books.length}</span> عنواناً
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.2] text-[#1F1B17]">
              تصفّح الرفوف
            </h2>
          </div>

          <p className="max-w-[42ch] text-sm leading-relaxed text-[#5C5248]">
            اختر أي كتاب للاطلاع على تفاصيل التجليد والملخص والتوفر، أو أضفه مباشرةً إلى حقيبتك
            للاستلام من المكتبة أو التوصيل.
          </p>
        </div>

        {/* Workspace Filter Toolbar */}
        <div className="mt-9 flex flex-col gap-4 border-y border-[#D8CFC0] py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="تصفية الفهرس حسب التصنيف"
            className="flex flex-wrap items-center gap-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer ${
                    isActive
                      ? 'bg-[#1F2A38] text-[#F8F5EE]'
                      : 'text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'المحفوظات'}
              onClick={() => setActiveCategory('المحفوظات')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer ${
                activeCategory === 'المحفوظات'
                  ? 'bg-[#9A462A] text-[#F8F5EE]'
                  : 'text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">المحفوظات ({savedIds.length})</span>
            </button>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:w-[230px] sm:flex-none">
              <span className="sr-only">ابحث بالعنوان أو المؤلف</span>
              <Search
                className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A5F54]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث بالعنوان أو المؤلف"
                className="h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] pr-9 pl-8 text-xs text-[#1F1B17] placeholder:text-[#86796C] focus:border-[#1F2A38] focus:outline-none"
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

            <label className="sr-only" htmlFor="catalog-sort">
              ترتيب الفهرس
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-xs font-medium text-[#1F1B17] focus:border-[#1F2A38] focus:outline-none cursor-pointer"
            >
              <option value="curated">الترتيب: المختارات</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="year-desc">الإصدار: الأحدث أولاً</option>
            </select>

            <label className="inline-flex h-10 items-center gap-2 text-xs text-[#5C5248] whitespace-nowrap cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-4 w-4 rounded border-[#B5A998] accent-[#1F2A38]"
              />
              <span>متوفر الآن</span>
            </label>
          </div>
        </div>

        {/* Result Summary */}
        <div className="mt-5 flex items-center justify-between text-xs text-[#6A5F54]">
          <span className="tabular-nums">
            عرض {filteredBooks.length} {filteredBooks.length === 1 ? 'كتاب' : 'كتب'}
            {activeCategory !== 'الكل' ? ` في قسم ${activeCategory}` : ''}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('الكل');
                setQuery('');
                setInStockOnly(false);
              }}
              className="border-b border-[#8B6E4E]/50 text-[#1F1B17] transition-colors hover:border-[#1F1B17] cursor-pointer"
            >
              إعادة ضبط التصفية
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredBooks.length === 0 ? (
          <div className="mt-10 rounded-sm border border-[#D8CFC0] bg-[#F2ECE1] px-6 py-16 text-center">
            <p className="font-serif text-2xl font-bold text-[#1F1B17]">
              {activeCategory === 'المحفوظات'
                ? 'قائمة قراءتك المحفوظة فارغة حالياً.'
                : 'لا توجد كتب مطابقة لبحثك.'}
            </p>
            <p className="mx-auto mt-2 max-w-[44ch] text-sm text-[#5C5248]">
              {activeCategory === 'المحفوظات'
                ? 'اضغط على أيقونة الحفظ على أي كتاب للاحتفاظ به هنا أثناء تصفحك.'
                : 'جرّب عنواناً أو اسم مؤلف آخر، أو امسح التصفية الحالية.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('الكل');
                setQuery('');
                setInStockOnly(false);
              }}
              className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#1F2A38] px-5 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
            >
              عرض جميع الكتب
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => {
              const defaultEd = getDefaultEdition(book);
              const isSaved = savedIds.includes(book.id);

              return (
                <article
                  key={book.id}
                  className="group flex flex-col justify-between border-b border-[#E6DFD1] pb-6 transition-transform duration-200 ease-out hover:-translate-y-0.5"
                >
                  <div>
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#ECE5D7]">
                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="block h-full w-full text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F2A38] cursor-pointer"
                        aria-label={`عرض تفاصيل ${book.title} للمؤلف ${book.author}`}
                      >
                        <BookCover book={book} size="card" />
                      </button>

                      {/* Bookmark Affordance */}
                      <button
                        type="button"
                        onClick={() => onToggleSave(book.id)}
                        aria-label={
                          isSaved
                            ? `إزالة ${book.title} من المحفوظات`
                            : `حفظ ${book.title} في قائمة القراءة`
                        }
                        aria-pressed={isSaved}
                        className={`absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer ${
                          isSaved
                            ? 'border-[#9A462A] bg-[#9A462A] text-[#F8F5EE]'
                            : 'border-[#D8CFC0] bg-[#F8F5EE]/92 text-[#1F1B17] hover:bg-[#F8F5EE]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="mt-4">
                      <p className="text-xs text-[#6A5F54]">
                        {book.category} &middot; {book.year}
                        {book.staffPick ? ' · اختيار القيّمين' : ''}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="mt-1 block text-right font-serif text-2xl font-bold leading-snug text-[#1F1B17] transition-colors duration-150 hover:text-[#9A462A] cursor-pointer"
                      >
                        {book.title}
                      </button>

                      <p className="mt-0.5 text-sm text-[#4E463E]">
                        {book.author}
                        {book.translator ? `، ترجمة ${book.translator}` : ''}
                      </p>
                    </div>
                  </div>

                  {/* Uniform Baseline Price & Action */}
                  <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                    <div className="flex items-baseline gap-2">
                      <span
                        dir="ltr"
                        className="font-mono text-[15px] font-medium text-[#1F1B17] tabular-nums"
                      >
                        {formatMoney(defaultEd.price)}
                      </span>
                      <span className="text-xs text-[#6A5F54]">{defaultEd.format}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="min-h-[38px] px-2.5 text-xs font-medium text-[#5C5248] whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1B17] cursor-pointer"
                      >
                        التفاصيل
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(book, defaultEd.format)}
                        disabled={!defaultEd.inStock}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#1F2A38] px-3.5 py-1.5 text-xs font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2C3A4D] disabled:opacity-45 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>أضف للحقيبة</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
