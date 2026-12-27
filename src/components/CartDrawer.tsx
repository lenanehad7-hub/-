import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SHOP_DETAILS, formatMoney } from '../data/catalog';
import type { Book, BookFormat, CartItem, OrderReceipt } from '../types/bookstore';
import { BookCover } from './BookCover';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  books: Book[];
  onClose: () => void;
  onUpdateQuantity: (bookId: string, format: BookFormat, delta: number) => void;
  onRemoveItem: (bookId: string, format: BookFormat) => void;
  onClearBag: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  open,
  items,
  books,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [giftNote, setGiftNote] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!open) return null;

  const resolvedItems = items
    .map((item) => {
      const book = books.find((b) => b.id === item.bookId);
      if (!book) return null;
      const edition = book.editions.find((e) => e.format === item.format) ?? book.editions[0];
      return { item, book, edition };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.edition.price * entry.item.quantity,
    0,
  );
  const qualifiesFreeShipping = subtotal >= SHOP_DETAILS.freeShippingThreshold || subtotal === 0;
  const shipping =
    fulfillment === 'pickup' || qualifiesFreeShipping ? 0 : SHOP_DETAILS.standardShipping;
  const tax = subtotal * SHOP_DETAILS.taxRate;
  const total = subtotal + shipping + tax;
  const remainingForFreeShipping = Math.max(0, SHOP_DETAILS.freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / SHOP_DETAILS.freeShippingThreshold) * 100);

  function handleClose() {
    setFormError('');
    if (step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  }

  function handleSubmitOrder(e: FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) {
      setFormError('يرجى إدخال الاسم الكامل والبريد الإلكتروني.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setFormError('يرجى إدخال عنوان التوصيل.');
      return;
    }
    setFormError('');

    const orderNum = `LL-${Math.floor(1040 + Math.random() * 8900)}`;
    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('ar-EG', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      fulfillment,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      giftNote: giftNote.trim() || undefined,
      items: resolvedItems.map((entry) => ({
        title: entry.book.title,
        author: entry.book.author,
        format: entry.item.format,
        quantity: entry.item.quantity,
        unitPrice: entry.edition.price,
      })),
      subtotal,
      shipping,
      tax,
      total,
    };

    setReceipt(newReceipt);
    setStep('confirmed');
    setGiftNote('');
    onClearBag();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="حقيبة الكتب"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1B17]/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <aside className="flex h-full w-full max-w-[460px] flex-col border-r border-[#D8CFC0] bg-[#F8F5EE] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#D8CFC0] px-6 py-4">
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            {step === 'bag'
              ? `حقيبتك (${items.reduce((sum, i) => sum + i.quantity, 0)})`
              : step === 'checkout'
                ? 'تأكيد الحجز والطلب'
                : 'تم تأكيد الطلب'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق الحقيبة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step 1: Bag Contents */}
        {step === 'bag' && (
          <>
            {resolvedItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-2xl font-bold text-[#1F1B17]">حقيبة الكتب فارغة.</p>
                <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-[#5C5248]">
                  تصفّح اختيارات القيّمين أو القوائم المنتقاة لتجمع كتبك للاستلام من المكتبة أو
                  التوصيل.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#1F2A38] px-5 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
                >
                  متابعة التصفح
                </button>
              </div>
            ) : (
              <>
                {/* Free Shipping Progress Strip */}
                <div className="border-b border-[#E6DFD1] bg-[#F2ECE1] px-6 py-3">
                  <p className="text-xs text-[#4E463E] tabular-nums">
                    {qualifiesFreeShipping
                      ? 'طلبك مؤهل للشحن المجاني القياسي.'
                      : `أضف ${formatMoney(remainingForFreeShipping)} للحصول على شحن مجاني (أو استلم مجاناً من المكتبة).`}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DED5C5]">
                    <div
                      className="h-full bg-[#3F513D] transition-all duration-300"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Line Items */}
                <div className="flex-1 divide-y divide-[#E6DFD1] overflow-y-auto px-6">
                  {resolvedItems.map(({ item, book, edition }) => (
                    <div key={`${book.id}-${item.format}`} className="flex gap-4 py-5">
                      <div className="h-[92px] w-[68px] shrink-0 overflow-hidden rounded-[2px] bg-[#ECE5D7]">
                        <BookCover book={book} size="thumb" />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-serif text-lg font-bold text-[#1F1B17]">
                              {book.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(book.id, item.format)}
                              aria-label={`إزالة ${book.title}`}
                              className="p-1 text-[#6A5F54] hover:text-[#9A462A] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[#6A5F54]">
                            {book.author} &middot; {item.format}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#D8CFC0] bg-[#FCF9F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(book.id, item.format, -1)}
                              aria-label={`تقليل كمية ${book.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1F1B17] hover:bg-[#ECE5D7] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[28px] text-center font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(book.id, item.format, 1)}
                              aria-label={`زيادة كمية ${book.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1F1B17] hover:bg-[#ECE5D7] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span
                            dir="ltr"
                            className="font-mono text-sm font-medium text-[#1F1B17] tabular-nums"
                          >
                            {formatMoney(edition.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Complimentary Handwritten Gift Note */}
                  <div className="py-5">
                    <label
                      htmlFor="gift-note"
                      className="block text-xs font-medium text-[#4E463E]"
                    >
                      بطاقة إهداء مجانية بخط اليد (اختياري)
                    </label>
                    <textarea
                      id="gift-note"
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="اكتب إهداءً قصيراً وسننقله على بطاقة ورقية كريمية."
                      className="mt-2 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] p-2.5 text-xs text-[#1F1B17] placeholder:text-[#86796C] focus:border-[#1F2A38] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Bag Summary Footer */}
                <div className="border-t border-[#D8CFC0] bg-[#F2ECE1] px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C5248]">المجموع الفرعي</span>
                    <span
                      dir="ltr"
                      className="font-mono font-medium text-[#1F1B17] tabular-nums"
                    >
                      {formatMoney(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6A5F54]">
                    يُحتسب التوصيل والضريبة في الخطوة التالية.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#2C3A4D] cursor-pointer"
                  >
                    المتابعة إلى إتمام الطلب
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleSubmitOrder} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Fulfillment Switch */}
              <fieldset>
                <legend className="text-xs font-medium text-[#5C5248]">طريقة الاستلام</legend>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`min-h-[48px] rounded-md border px-3 py-2 text-right text-xs transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'border-[#1F2A38] bg-[#1F2A38] text-[#F8F5EE]'
                        : 'border-[#D8CFC0] bg-[#FCF9F2] text-[#1F1B17]'
                    }`}
                  >
                    <span className="block font-medium">استلام من المكتبة</span>
                    <span className={fulfillment === 'pickup' ? 'text-[#E6DFD1]' : 'text-[#6A5F54]'}>
                      مجاني &middot; جاهز خلال ساعتين
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`min-h-[48px] rounded-md border px-3 py-2 text-right text-xs transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-[#1F2A38] bg-[#1F2A38] text-[#F8F5EE]'
                        : 'border-[#D8CFC0] bg-[#FCF9F2] text-[#1F1B17]'
                    }`}
                  >
                    <span className="block font-medium">توصيل إلى المنزل</span>
                    <span
                      className={fulfillment === 'delivery' ? 'text-[#E6DFD1]' : 'text-[#6A5F54]'}
                    >
                      {qualifiesFreeShipping ? 'مجاني' : formatMoney(SHOP_DETAILS.standardShipping)}
                    </span>
                  </button>
                </div>
              </fieldset>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#5C5248]">
                  الاسم الكامل
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="سارة المنصور"
                  className="mt-1.5 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm text-[#1F1B17] focus:border-[#1F2A38] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-medium text-[#5C5248]"
                >
                  البريد الإلكتروني
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  dir="ltr"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-right text-sm text-[#1F1B17] focus:border-[#1F2A38] focus:outline-none"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#5C5248]"
                  >
                    عنوان التوصيل
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="شارع الزهور، بناء 14، شقة 5"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm text-[#1F1B17] focus:border-[#1F2A38] focus:outline-none"
                  />
                </div>
              )}

              {formError && <p className="text-xs font-medium text-[#9A462A]">{formError}</p>}

              {/* Order Breakdown */}
              <div className="space-y-2 border-t border-[#D8CFC0] pt-4 text-xs">
                <div className="flex justify-between text-[#5C5248]">
                  <span>المجموع الفرعي</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formatMoney(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5248]">
                  <span>{fulfillment === 'pickup' ? 'الاستلام من المكتبة' : 'التوصيل'}</span>
                  <span dir={shipping === 0 ? undefined : 'ltr'} className="font-mono tabular-nums">
                    {shipping === 0 ? 'مجاني' : formatMoney(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5248]">
                  <span>الضريبة المقدّرة</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formatMoney(tax)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#D8CFC0] pt-2 text-sm font-medium text-[#1F1B17]">
                  <span>الإجمالي</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formatMoney(total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 border-t border-[#D8CFC0] bg-[#F2ECE1] px-6 py-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="min-h-[44px] rounded-md border border-[#D8CFC0] bg-[#F8F5EE] px-4 py-2 text-xs font-medium text-[#1F1B17] hover:border-[#1F2A38] cursor-pointer"
              >
                رجوع
              </button>
              <button
                type="submit"
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
              >
                تأكيد الحجز
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmed Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3F513D] text-[#F8F5EE]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold text-[#1F1B17]">
                تم تأكيد الطلب{' '}
                <span dir="ltr" className="font-mono text-xl">
                  #{receipt.orderNumber}
                </span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463E]">
                شكراً لك، {receipt.customerName}.{' '}
                {receipt.fulfillment === 'pickup'
                  ? `نقوم الآن بتغليف كتبك في ${SHOP_DETAILS.address} وسنرسل لك إشعار الاستلام على ${receipt.customerEmail}.`
                  : `نُجهّز طردك الآن للتوصيل إلى ${receipt.address}.`}
              </p>

              <div className="paper-note mt-6 border border-[#E2D9C9] p-4">
                <p className="text-xs font-medium text-[#6A5F54]">
                  ملخّص الإيصال &middot; {receipt.placedAt}
                </p>
                <ul className="mt-3 space-y-2 border-t border-[#E6DFD1] pt-3 text-xs">
                  {receipt.items.map((entry, idx) => (
                    <li key={idx} className="flex justify-between gap-3">
                      <span className="text-[#1F1B17]">
                        {entry.quantity}&times; {entry.title} ({entry.format})
                      </span>
                      <span
                        dir="ltr"
                        className="shrink-0 font-mono tabular-nums text-[#5C5248]"
                      >
                        {formatMoney(entry.unitPrice * entry.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                {receipt.giftNote && (
                  <p className="mt-3 border-t border-[#E6DFD1] pt-3 font-serif text-sm text-[#4E463E]">
                    بطاقة الإهداء: «{receipt.giftNote}»
                  </p>
                )}
                <div className="mt-3 flex justify-between border-t border-[#D8CFC0] pt-3 text-sm font-medium text-[#1F1B17]">
                  <span>الإجمالي</span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formatMoney(receipt.total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
            >
              العودة إلى المكتبة
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
