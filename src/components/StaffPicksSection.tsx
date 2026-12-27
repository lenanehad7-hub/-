import { Plus } from 'lucide-react';
import { FLATLAY_IMAGE, formatMoney, getDefaultEdition } from '../data/catalog';
import type { Book, BookFormat } from '../types/bookstore';
import { BookCover } from './BookCover';

interface StaffPicksSectionProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  onQuickAdd: (book: Book, format: BookFormat) => void;
}

export function StaffPicksSection({ books, onSelectBook, onQuickAdd }: StaffPicksSectionProps) {
  const picks = books.filter((b) => b.staffPick).slice(0, 4);

  return (
    <section id="staff-picks" className="border-b border-[#D8CFC0] bg-[#F2ECE1]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        {/* Section Heading + Twine Bundle Feature */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#6A5F54]">
              بطاقات بخط اليد &middot; موسم الخريف
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.2] text-[#1F1B17]">
              اختيارات القيّمين
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.8] text-[#4E463E]">
              في كل أسبوع يثبّت فريق المكتبة بطاقات صغيرة أسفل الكتب التي يوصون بها لأصدقائهم.
              إليكم البطاقات الأربع المعلّقة الآن على رفّ السنديان.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm bg-[#E6DFD1]">
              <img
                src={FLATLAY_IMAGE}
                alt="مجموعة من أربعة كتب مجلدة بالقماش مربوطة بخيط قطني بجانب بطاقة ورقية فارغة وقلم حبر نحاسي وغصن أوكالبتوس"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-center lg:aspect-[16/8]"
              />
            </div>
          </div>
        </div>

        {/* 4 Staff Pick Cards with Quiet Cream Note Blocks */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {picks.map((book) => {
            const defaultEd = getDefaultEdition(book);
            return (
              <article
                key={book.id}
                className="group flex flex-col justify-between transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectBook(book)}
                    className="block w-full overflow-hidden rounded-sm text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#E6DFD1]">
                      <BookCover book={book} size="card" />
                    </div>
                  </button>

                  <div className="mt-4">
                    <p className="text-xs text-[#6A5F54]">
                      {book.author} &middot; {book.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="mt-1 block text-right font-serif text-xl font-bold leading-snug text-[#1F1B17] transition-colors duration-150 hover:text-[#9A462A] cursor-pointer"
                    >
                      {book.title}
                    </button>
                  </div>

                  {/* Handwritten-style shelf talker card */}
                  {book.staffNote && (
                    <blockquote className="paper-note mt-4 border border-[#E2D9C9] p-4">
                      <p className="font-serif text-[15px] leading-[1.75] text-[#352F29]">
                        «{book.staffNote}»
                      </p>
                      <footer className="mt-2.5 text-xs font-medium text-[#6A5F54]">
                        &mdash; {book.staffPickBy}، قيّم كتب
                      </footer>
                    </blockquote>
                  )}
                </div>

                {/* Aligned Price & Quick-Add Row */}
                <div className="mt-4 flex items-center justify-between border-t border-[#D8CFC0] pt-3">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-[#6A5F54]">{defaultEd.format}</span>
                    <span
                      dir="ltr"
                      className="font-mono text-sm font-medium text-[#1F1B17] tabular-nums"
                    >
                      {formatMoney(defaultEd.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(book, defaultEd.format)}
                    disabled={!defaultEd.inStock}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#1F2A38]/25 bg-transparent px-3.5 py-1.5 text-xs font-medium text-[#1F2A38] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1F2A38] hover:bg-[#1F2A38] hover:text-[#F8F5EE] disabled:opacity-45 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>أضف</span>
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
