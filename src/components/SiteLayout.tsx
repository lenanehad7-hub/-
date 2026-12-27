import { Check } from 'lucide-react';
import { ReactNode, createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ZAYTOON_BOOKS } from '../data/zaytoon';
import { CartDrawerIls, type IlsCartItem } from './CartDrawerIls';
import { SiteFooter } from './SiteFooter';
import { SiteHeader, type PageKey } from './SiteHeader';

interface BagContextValue {
  addToBag: (bookId: string) => void;
  openBag: () => void;
}

const BagContext = createContext<BagContextValue>({
  addToBag: () => {},
  openBag: () => {},
});

export function useBag() {
  return useContext(BagContext);
}

const CART_KEY = 'zaytoon_cart_ils_v1';

function loadCart(): IlsCartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as IlsCartItem[]) : [];
  } catch {
    return [];
  }
}

export function SiteLayout({
  activePage,
  children,
}: {
  activePage: PageKey;
  children: ReactNode;
}) {
  const [cart, setCart] = useState<IlsCartItem[]>(loadCart);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addToBag = useCallback((bookId: string) => {
    const book = ZAYTOON_BOOKS.find((b) => b.id === bookId);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.bookId === bookId);
      if (idx >= 0) {
        return prev.map((i, k) => (k === idx ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { bookId, quantity: 1 }];
    });
    if (book) setToast(`أُضيف «${book.title}» إلى الحقيبة`);
  }, []);

  const updateQty = useCallback((bookId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.bookId === bookId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const remove = useCallback((bookId: string) => {
    setCart((prev) => prev.filter((i) => i.bookId !== bookId));
  }, []);

  const bagCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <BagContext.Provider value={{ addToBag, openBag: () => setBagOpen(true) }}>
      <div dir="rtl" className="flex min-h-screen flex-col bg-[#F8F5EE] text-[#1F1B17]">
        <SiteHeader activePage={activePage} bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CartDrawerIls
          open={bagOpen}
          items={cart}
          onClose={() => setBagOpen(false)}
          onUpdateQty={updateQty}
          onRemove={remove}
          onClear={() => setCart([])}
        />
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-md bg-[#1F2A38] px-4 py-3 text-xs font-medium text-[#F8F5EE] shadow-lg"
          >
            <Check className="h-4 w-4 text-[#D6C49E]" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </BagContext.Provider>
  );
}
