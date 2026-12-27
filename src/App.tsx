import { Check } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BookDetailModal } from './components/BookDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ReadingListDrawer } from './components/ReadingListDrawer';
import { ReadingListsSection } from './components/ReadingListsSection';
import { StaffPicksSection } from './components/StaffPicksSection';
import {
  BOOKS,
  BOOKSHOP_EVENTS,
  READING_LISTS,
  getDefaultEdition,
} from './data/catalog';
import type { Book, BookFormat, CartItem, ReadingList } from './types/bookstore';

const STORAGE_KEYS = {
  cart: 'linden_leaf_cart_ar_v1',
  saved: 'linden_leaf_saved_ar_v1',
  rsvps: 'linden_leaf_rsvps_ar_v1',
  newsletter: 'linden_leaf_newsletter_ar_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [savedIds, setSavedIds] = useState<string[]>(() => readStorage(STORAGE_KEYS.saved, []));
  const [rsvpedIds, setRsvpedIds] = useState<string[]>(() => readStorage(STORAGE_KEYS.rsvps, []));
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.newsletter, null),
  );

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedList, setSelectedList] = useState<ReadingList | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.rsvps, JSON.stringify(rsvpedIds));
  }, [rsvpedIds]);

  useEffect(() => {
    if (subscribedEmail) {
      window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(subscribedEmail));
    }
  }, [subscribedEmail]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (selectedBook) setSelectedBook(null);
        else if (bagOpen) setBagOpen(false);
        else if (selectedList) setSelectedList(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBook, bagOpen, selectedList]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = useCallback(
    (book: Book, format: BookFormat) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.bookId === book.id && i.format === format);
        if (idx >= 0) {
          return prev.map((entry, i) =>
            i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry,
          );
        }
        return [...prev, { bookId: book.id, format, quantity: 1 }];
      });
      showToast(`أُضيف «${book.title}» (${format}) إلى الحقيبة`);
    },
    [showToast],
  );

  const handleAddWholeShelf = useCallback(
    (shelfBooks: Book[]) => {
      setCart((prev) => {
        const next = [...prev];
        for (const book of shelfBooks) {
          const ed = getDefaultEdition(book);
          if (!ed.inStock) continue;
          const idx = next.findIndex((i) => i.bookId === book.id && i.format === ed.format);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({ bookId: book.id, format: ed.format, quantity: 1 });
          }
        }
        return next;
      });
      setSelectedList(null);
      setBagOpen(true);
      showToast(`أُضيفت ${shelfBooks.length} كتب إلى حقيبتك`);
    },
    [showToast],
  );

  const handleUpdateQuantity = useCallback(
    (bookId: string, format: BookFormat, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.bookId === bookId && item.format === format
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const handleRemoveItem = useCallback((bookId: string, format: BookFormat) => {
    setCart((prev) =>
      prev.filter((item) => !(item.bookId === bookId && item.format === format)),
    );
  }, []);

  const handleToggleSave = useCallback(
    (bookId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(bookId);
        const book = BOOKS.find((b) => b.id === bookId);
        if (book) {
          showToast(
            exists
              ? `أُزيل «${book.title}» من المحفوظات`
              : `حُفظ «${book.title}» في قائمة قراءتك`,
          );
        }
        return exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
      });
    },
    [showToast],
  );

  const handleToggleRsvp = useCallback(
    (eventId: string) => {
      setRsvpedIds((prev) => {
        const exists = prev.includes(eventId);
        const evt = BOOKSHOP_EVENTS.find((e) => e.id === eventId);
        if (evt) {
          showToast(exists ? `أُلغي حجز مقعدك في ${evt.title}` : `تم حجز مقعدك في ${evt.title}`);
        }
        return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      });
    },
    [showToast],
  );

  const handleBrowseCatalog = useCallback(() => {
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleJumpToShelfPick = useCallback((bookId: string) => {
    const book = BOOKS.find((b) => b.id === bookId);
    if (book) setSelectedBook(book);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8F5EE] text-[#1F1B17]">
      <Header bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Hero
          onBrowseCatalog={handleBrowseCatalog}
          onJumpToShelfPick={handleJumpToShelfPick}
        />

        <StaffPicksSection
          books={BOOKS}
          onSelectBook={setSelectedBook}
          onQuickAdd={handleAddToBag}
        />

        <CatalogSection
          books={BOOKS}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectBook={setSelectedBook}
          onQuickAdd={handleAddToBag}
        />

        <ReadingListsSection
          lists={READING_LISTS}
          books={BOOKS}
          onSelectList={setSelectedList}
        />

        <EventsSection
          events={BOOKSHOP_EVENTS}
          books={BOOKS}
          rsvpedIds={rsvpedIds}
          onToggleRsvp={handleToggleRsvp}
          onSelectBook={setSelectedBook}
        />
      </main>

      <Footer
        subscribedEmail={subscribedEmail}
        onSubscribe={(email) => {
          setSubscribedEmail(email);
          showToast('تم الاشتراك في رسالة الرف الأسبوعية');
        }}
      />

      {/* Interactive Modals & Drawers */}
      <BookDetailModal
        book={selectedBook}
        isSaved={selectedBook ? savedIds.includes(selectedBook.id) : false}
        onClose={() => setSelectedBook(null)}
        onToggleSave={handleToggleSave}
        onAddToBag={handleAddToBag}
      />

      <ReadingListDrawer
        list={selectedList}
        books={BOOKS}
        onClose={() => setSelectedList(null)}
        onSelectBook={(book) => setSelectedBook(book)}
        onAddBook={handleAddToBag}
        onAddWholeShelf={handleAddWholeShelf}
      />

      <CartDrawer
        open={bagOpen}
        items={cart}
        books={BOOKS}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCart([])}
      />

      {/* Non-blocking Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 inline-flex max-w-[360px] items-center gap-2.5 rounded-md border border-[#1F2A38]/20 bg-[#1F2A38] px-4 py-3 text-xs font-medium text-[#F8F5EE] shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-[#D6C49E]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
