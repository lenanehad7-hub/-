import { Plus, X } from 'lucide-react';
import { formatMoney, getDefaultEdition } from '../data/catalog';
import type { Book, BookFormat, ReadingList } from '../types/bookstore';
import { BookCover } from './BookCover';

interface ReadingListDrawerProps {
  list: ReadingList | null;
  books: Book[];
  onClose: () => void;
  onSelectBook: (book: Book) => void;
  onAddBook: (book: Book, format: BookFormat) => void;
  onAddWholeShelf: (books: Book[]) => void;
}

export function ReadingListDrawer({
  list,
  books,
  onClose,
  onSelectBook,
  onAddBook,
  onAddWholeShelf,
}: ReadingListDrawerProps) {
  if (!list) return null;

  const shelfBooks = list.bookIds
    .map((id) => books.find((b) => b.id === id))
    .filter((b): b is Book => Boolean(b));
  const total = shelfBooks.reduce((sum, b) => sum + getDefaultEdition(b).price, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`قائمة ${list.title}`}
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1B17]/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-[480px] flex-col border-r border-[#D8CFC0] bg-[#F8F5EE] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#D8CFC0] px-6 py-5">
          <div>
            <p className="text-xs text-[#6A5F54]">
              {list.season} &middot; بإعداد {list.curator}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1F1B17]">{list.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <p className="text-sm leading-[1.8] text-[#4E463E]">{list.description}</p>

          <div className="mt-6 divide-y divide-[#E6DFD1] border-t border-[#D8CFC0]">
            {shelfBooks.map((book) => {
              const ed = getDefaultEdition(book);
              return (
                <div key={book.id} className="flex gap-4 py-5">
                  <button
                    type="button"
                    onClick={() => onSelectBook(book)}
                    className="h-[104px] w-[76px] shrink-0 overflow-hidden rounded-[2px] bg-[#ECE5D7] cursor-pointer"
                  >
                    <BookCover book={book} size="thumb" />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="text-right font-serif text-xl font-bold leading-snug text-[#1F1B17] hover:text-[#9A462A] cursor-pointer"
                      >
                        {book.title}
                      </button>
                      <p className="text-xs text-[#6A5F54]">
                        {book.author} &middot; {ed.format}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4E463E]">
                        {book.synopsis}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span
                        dir="ltr"
                        className="font-mono text-sm font-medium text-[#1F1B17] tabular-nums"
                      >
                        {formatMoney(ed.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddBook(book, ed.format)}
                        disabled={!ed.inStock}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[#1F2A38]/30 px-3 py-1 text-xs font-medium text-[#1F2A38] hover:border-[#1F2A38] hover:bg-[#1F2A38] hover:text-[#F8F5EE] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>أضف</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#D8CFC0] bg-[#F2ECE1] px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#5C5248]">المجموعة كاملةً ({shelfBooks.length} كتب)</span>
            <span dir="ltr" className="font-mono font-medium text-[#1F1B17] tabular-nums">
              {formatMoney(total)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onAddWholeShelf(shelfBooks)}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
          >
            أضف المجموعة كاملةً إلى الحقيبة
          </button>
        </div>
      </aside>
    </div>
  );
}
