import { Bookmark, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatMoney, getDefaultEdition } from '../data/catalog';
import type { Book, BookFormat } from '../types/bookstore';
import { BookCover } from './BookCover';

interface BookDetailModalProps {
  book: Book | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (bookId: string) => void;
  onAddToBag: (book: Book, format: BookFormat) => void;
}

export function BookDetailModal({
  book,
  isSaved,
  onClose,
  onToggleSave,
  onAddToBag,
}: BookDetailModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<BookFormat>('غلاف ورقي');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (book) {
      setSelectedFormat(getDefaultEdition(book).format);
      setJustAdded(false);
    }
  }, [book]);

  if (!book) return null;

  const currentEdition =
    book.editions.find((e) => e.format === selectedFormat) ?? book.editions[0];

  function handleAdd() {
    if (!currentEdition.inStock || !book) return;
    onAddToBag(book, currentEdition.format);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B17]/55 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-[920px] overflow-y-auto rounded-sm border border-[#D8CFC0] bg-[#F8F5EE] shadow-2xl">
        {/* Close button on left for RTL */}
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق تفاصيل الكتاب"
          className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CFC0] bg-[#F8F5EE] text-[#1F1B17] transition-colors hover:bg-[#ECE5D7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Cover Stage */}
          <div className="bg-[#ECE5D7] md:col-span-5">
            <div className="flex h-full min-h-[340px] items-center justify-center md:min-h-[520px]">
              <BookCover book={book} size="detail" />
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="pl-12 text-xs text-[#6A5F54]">
                {book.category} &middot; {book.publisher} &middot; {book.year}
              </p>

              <h2
                id="book-detail-title"
                className="mt-2 font-serif text-3xl font-bold leading-[1.2] text-[#1F1B17]"
              >
                {book.title}
              </h2>
              {book.subtitle && (
                <p className="mt-1 font-sans text-sm text-[#6A5F54]" dir="ltr" style={{ textAlign: 'right' }}>
                  {book.subtitle}
                </p>
              )}
              <p className="mt-2 text-sm font-medium text-[#4E463E]">
                تأليف {book.author}
                {book.translator ? ` · ترجمة ${book.translator}` : ''}
              </p>

              {/* Price & Availability */}
              <div className="mt-5 flex flex-wrap items-baseline gap-3 border-t border-[#D8CFC0] pt-5">
                <span
                  dir="ltr"
                  className="font-mono text-2xl font-medium text-[#1F1B17] tabular-nums"
                >
                  {formatMoney(currentEdition.price)}
                </span>
                <span
                  className={`text-xs font-medium ${
                    currentEdition.inStock ? 'text-[#3F513D]' : 'text-[#9A462A]'
                  }`}
                >
                  {currentEdition.inStock
                    ? `متوفر (${currentEdition.copiesLeft} نسخ على الرف)`
                    : 'غير متوفر حالياً'}
                </span>
              </div>

              {/* Edition Selector */}
              <fieldset className="mt-5">
                <legend className="text-xs font-medium text-[#6A5F54]">اختر الطبعة</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {book.editions.map((ed) => {
                    const active = ed.format === currentEdition.format;
                    return (
                      <button
                        key={ed.format}
                        type="button"
                        onClick={() => setSelectedFormat(ed.format)}
                        className={`flex min-h-[54px] flex-col items-start justify-center rounded-md border px-3.5 py-2 text-right transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer ${
                          active
                            ? 'border-[#1F2A38] bg-[#1F2A38] text-[#F8F5EE]'
                            : 'border-[#D8CFC0] bg-[#FCF9F2] text-[#1F1B17] hover:border-[#8B6E4E]'
                        }`}
                      >
                        <span className="text-xs font-medium">
                          {ed.format}
                          {!ed.inStock ? ' (نفدت)' : ''}
                        </span>
                        <span
                          dir="ltr"
                          className={`font-mono text-xs tabular-nums ${
                            active ? 'text-[#E6DFD1]' : 'text-[#6A5F54]'
                          }`}
                        >
                          {formatMoney(ed.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Primary Purchase Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!currentEdition.inStock}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#1F2A38] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] whitespace-nowrap transition-colors duration-150 hover:bg-[#2C3A4D] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>أُضيف إلى الحقيبة</span>
                    </>
                  ) : currentEdition.inStock ? (
                    <span>أضف ({currentEdition.format}) للحقيبة</span>
                  ) : (
                    <span>نفدت الكمية</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(book.id)}
                  aria-pressed={isSaved}
                  className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSaved
                      ? 'border-[#9A462A] bg-[#9A462A] text-[#F8F5EE]'
                      : 'border-[#D8CFC0] bg-transparent text-[#1F1B17] hover:border-[#1F2A38]'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={isSaved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'محفوظ' : 'حفظ'}</span>
                </button>
              </div>

              {/* Synopsis */}
              <p className="mt-6 text-sm leading-[1.85] text-[#4E463E]">{book.synopsis}</p>

              {/* Bookseller shelf note */}
              {book.staffNote && (
                <blockquote className="paper-note mt-5 border border-[#E2D9C9] p-4">
                  <p className="font-serif text-[15px] leading-[1.75] text-[#352F29]">
                    «{book.staffNote}»
                  </p>
                  <footer className="mt-2 text-xs font-medium text-[#6A5F54]">
                    &mdash; {book.staffPickBy}، قيّم كتب في زيزفون وورق
                  </footer>
                </blockquote>
              )}
            </div>

            {/* Specification Definition List */}
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#D8CFC0] pt-5 text-xs">
              <div>
                <dt className="text-[#6A5F54]">الرقم المعياري (ISBN)</dt>
                <dd
                  dir="ltr"
                  className="mt-0.5 font-mono text-[#1F1B17] tabular-nums"
                  style={{ textAlign: 'right' }}
                >
                  {currentEdition.isbn}
                </dd>
              </div>
              <div>
                <dt className="text-[#6A5F54]">عدد الصفحات</dt>
                <dd className="mt-0.5 font-mono text-[#1F1B17] tabular-nums">
                  {currentEdition.pages}
                </dd>
              </div>
              <div>
                <dt className="text-[#6A5F54]">الناشر</dt>
                <dd className="mt-0.5 text-[#1F1B17]">{book.publisher}</dd>
              </div>
              <div>
                <dt className="text-[#6A5F54]">الطبعة</dt>
                <dd className="mt-0.5 text-[#1F1B17]">
                  {currentEdition.format}، {book.year}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
