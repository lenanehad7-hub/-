import { ArrowLeft } from 'lucide-react';
import { formatMoney, getDefaultEdition } from '../data/catalog';
import type { Book, ReadingList } from '../types/bookstore';

interface ReadingListsSectionProps {
  lists: ReadingList[];
  books: Book[];
  onSelectList: (list: ReadingList) => void;
}

export function ReadingListsSection({ lists, books, onSelectList }: ReadingListsSectionProps) {
  return (
    <section id="reading-lists" className="border-b border-[#D8CFC0] bg-[#F2ECE1]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-[60ch]">
          <p className="text-xs font-medium text-[#6A5F54]">
            رفوف مختارة &middot; تصفّح المجموعة
          </p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.2] text-[#1F1B17]">
            قوائم القراءة
          </h2>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#4E463E]">
            مجموعات من أربعة كتب يجمعها مزاج واحد، أو موسم، أو زاوية من زوايا المكتبة. افتح أي
            قائمة لتقرأ تفاصيلها أو تضع المجموعة كاملةً في حقيبتك.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {lists.map((list) => {
            const shelfBooks = list.bookIds
              .map((id) => books.find((b) => b.id === id))
              .filter((b): b is Book => Boolean(b));
            const bundleTotal = shelfBooks.reduce(
              (sum, b) => sum + getDefaultEdition(b).price,
              0,
            );

            return (
              <article
                key={list.id}
                className="group flex h-full flex-col justify-between border-b border-[#D8CFC0] pb-6 transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectList(list)}
                    className="block w-full overflow-hidden rounded-sm bg-[#E6DFD1] text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
                  >
                    <img
                      src={list.coverImage}
                      alt={`قائمة ${list.title} بإعداد ${list.curator}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <p className="mt-4 text-xs text-[#6A5F54]">
                    {list.season} &middot; بإعداد {list.curator}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectList(list)}
                    className="mt-1 block text-right font-serif text-2xl font-bold leading-snug text-[#1F1B17] transition-colors duration-150 hover:text-[#9A462A] cursor-pointer"
                  >
                    {list.title}
                  </button>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#4E463E]">
                    {list.description}
                  </p>

                  {/* Compact plain-text book list preview */}
                  <ul className="mt-4 space-y-1.5 border-t border-[#D8CFC0] pt-3 text-xs text-[#5C5248]">
                    {shelfBooks.map((book) => (
                      <li key={book.id} className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-serif text-sm text-[#1F1B17]">
                          {book.title}
                        </span>
                        <span className="shrink-0 text-[#6A5F54]">{book.author}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <span className="font-sans text-xs font-medium text-[#5C5248] tabular-nums">
                    {shelfBooks.length} كتب &middot;{' '}
                    <span dir="ltr" className="font-mono">
                      {formatMoney(bundleTotal)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectList(list)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#1F2A38] whitespace-nowrap shrink-0 transition-colors hover:text-[#9A462A] cursor-pointer"
                  >
                    <span>تصفّح القائمة</span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
