import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { SITE_INFO, ZAYTOON_BOOKS, formatIls } from '../data/zaytoon';

export interface IlsCartItem {
  bookId: string;
  quantity: number;
}

interface CartDrawerIlsProps {
  open: boolean;
  items: IlsCartItem[];
  onClose: () => void;
  onUpdateQty: (bookId: string, delta: number) => void;
  onRemove: (bookId: string) => void;
  onClear: () => void;
}

export function CartDrawerIls({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerIlsProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'done'>('bag');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('رام الله');
  const [giftNote, setGiftNote] = useState('');
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState('');

  if (!open) return null;

  const entries = items
    .map((item) => {
      const book = ZAYTOON_BOOKS.find((b) => b.id === item.bookId);
      return book ? { item, book } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subtotal = entries.reduce((sum, e) => sum + e.book.priceIls * e.item.quantity, 0);
  const freeDelivery = subtotal >= SITE_INFO.freeShippingIls || subtotal === 0;
  const deliveryFee = fulfillment === 'pickup' || freeDelivery ? 0 : SITE_INFO.deliveryFeeIls;
  const total = subtotal + deliveryFee;
  const remaining = Math.max(0, SITE_INFO.freeShippingIls - subtotal);
  const progress = Math.min(100, (subtotal / SITE_INFO.freeShippingIls) * 100);

  function closeDrawer() {
    setError('');
    if (step === 'done') setStep('bag');
    onClose();
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('يرجى إدخال الاسم ورقم الهاتف لتأكيد الطلب.');
      return;
    }
    setError('');
    setOrderRef(`ZT-${Math.floor(1040 + Math.random() * 8900)}`);
    setStep('done');
    onClear();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="حقيبة الكتب"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1B17]/50 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <aside className="flex h-full w-full max-w-[440px] flex-col border-r border-[#D8CFC0] bg-[#F8F5EE] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#D8CFC0] px-6 py-4">
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            {step === 'bag'
              ? `حقيبتك (${items.reduce((s, i) => s + i.quantity, 0)})`
              : step === 'checkout'
                ? 'إتمام الطلب (الدفع عند الاستلام)'
                : 'تم تسجيل طلبك'}
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="إغلاق حقيبة الكتب"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5C5248] hover:bg-[#ECE5D7] hover:text-[#1F1B17] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {step === 'bag' && (
          <>
            {entries.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-2xl font-bold text-[#1F1B17]">حقيبة الكتب فارغة</p>
                <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-[#5C5248]">
                  أضف كتاباً من مكتبتنا لتصل نسختك لباب بيتك في جميع محافظات فلسطين.
                </p>
                <a
                  href="books.html"
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#1F2A38] px-5 py-2 text-xs font-medium text-[#F8F5EE] hover:bg-[#2C3A4D]"
                >
                  تصفّح مكتبة الكتب العربية
                </a>
              </div>
            ) : (
              <>
                <div className="border-b border-[#E6DFD1] bg-[#F2ECE1] px-6 py-3">
                  <p className="text-xs text-[#4E463E] tabular-nums">
                    {freeDelivery
                      ? 'طلبك مؤهل للتوصيل المجاني داخل الضفة الغربية والقدس.'
                      : `أضف كتب بقيمة ${formatIls(remaining)} للحصول على توصيل مجاني.`}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DED5C5]">
                    <div
                      className="h-full bg-[#3F513D] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex-1 divide-y divide-[#E6DFD1] overflow-y-auto px-6">
                  {entries.map(({ item, book }) => (
                    <div key={book.id} className="flex gap-4 py-4">
                      <img
                        src={book.image}
                        alt={book.imageAlt}
                        className="h-[88px] w-[66px] shrink-0 rounded-[2px] object-cover bg-[#ECE5D7]"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-serif text-lg font-bold text-[#1F1B17]">
                              {book.title}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemove(book.id)}
                              aria-label={`إزالة ${book.title}`}
                              className="p-1 text-[#6A5F54] hover:text-[#9A462A] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[#6A5F54]">{book.author}</p>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[#D8CFC0] bg-[#FCF9F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(book.id, -1)}
                              aria-label={`تقليل كمية ${book.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#ECE5D7] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[26px] text-center font-mono text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(book.id, 1)}
                              aria-label={`زيادة كمية ${book.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#ECE5D7] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-medium text-[#1F1B17] tabular-nums">
                            {formatIls(book.priceIls * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="py-4">
                    <label htmlFor="zaytoon-gift" className="block text-xs font-medium text-[#4E463E]">
                      بطاقة إهداء بخط اليد مجاناً (اختياري)
                    </label>
                    <textarea
                      id="zaytoon-gift"
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="اكتب عبارة الإهداء وسنكتبها على بطاقة كريمية."
                      className="mt-2 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] p-2.5 text-xs focus:border-[#1F2A38] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-[#D8CFC0] bg-[#F2ECE1] px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C5248]">المجموع الفرعي</span>
                    <span className="font-mono font-medium text-[#1F1B17] tabular-nums">
                      {formatIls(subtotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
                  >
                    المتابعة لتأكيد الطلب
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <fieldset>
                <legend className="text-xs font-medium text-[#5C5248]">طريقة الاستلام</legend>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`min-h-[46px] rounded-md border px-3 py-2 text-right text-xs cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-[#1F2A38] bg-[#1F2A38] text-[#F8F5EE]'
                        : 'border-[#D8CFC0] bg-[#FCF9F2] text-[#1F1B17]'
                    }`}
                  >
                    <span className="block font-medium">توصيل للمنزل</span>
                    <span className="opacity-80">
                      {freeDelivery ? 'مجاني' : formatIls(SITE_INFO.deliveryFeeIls)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`min-h-[46px] rounded-md border px-3 py-2 text-right text-xs cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'border-[#1F2A38] bg-[#1F2A38] text-[#F8F5EE]'
                        : 'border-[#D8CFC0] bg-[#FCF9F2] text-[#1F1B17]'
                    }`}
                  >
                    <span className="block font-medium">استلام من رام الله</span>
                    <span className="opacity-80">مجاني</span>
                  </button>
                </div>
              </fieldset>

              <div>
                <label htmlFor="ord-name" className="block text-xs font-medium text-[#5C5248]">
                  الاسم الكامل
                </label>
                <input
                  id="ord-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="رنا خطيب"
                  className="mt-1 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm focus:border-[#1F2A38] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ord-phone" className="block text-xs font-medium text-[#5C5248]">
                  رقم الهاتف / واتساب
                </label>
                <input
                  id="ord-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0599 000 000"
                  className="mt-1 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-right text-sm focus:border-[#1F2A38] focus:outline-none"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label htmlFor="ord-city" className="block text-xs font-medium text-[#5C5248]">
                    المدينة / المحافظة
                  </label>
                  <select
                    id="ord-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-[#D8CFC0] bg-[#FCF9F2] px-3 text-sm focus:border-[#1F2A38] focus:outline-none"
                  >
                    <option>رام الله والبيرة</option>
                    <option>القدس</option>
                    <option>نابلس</option>
                    <option>بيت لحم</option>
                    <option>الخليل</option>
                    <option>جنين وطولكرم</option>
                    <option>أريحا</option>
                  </select>
                </div>
              )}

              {error && <p className="text-xs font-medium text-[#9A462A]">{error}</p>}

              <div className="space-y-1.5 border-t border-[#D8CFC0] pt-4 text-xs">
                <div className="flex justify-between text-[#5C5248]">
                  <span>المجموع الفرعي</span>
                  <span className="font-mono tabular-nums">{formatIls(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5C5248]">
                  <span>التوصيل</span>
                  <span className="font-mono tabular-nums">
                    {deliveryFee === 0 ? 'مجاني' : formatIls(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#D8CFC0] pt-2 text-sm font-semibold text-[#1F1B17]">
                  <span>الإجمالي عند الاستلام</span>
                  <span className="font-mono tabular-nums">{formatIls(total)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 border-t border-[#D8CFC0] bg-[#F2ECE1] px-6 py-4">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="min-h-[44px] rounded-md border border-[#D8CFC0] bg-[#F8F5EE] px-4 py-2 text-xs font-medium cursor-pointer"
              >
                رجوع
              </button>
              <button
                type="submit"
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#1F2A38] px-5 py-2 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D] cursor-pointer"
              >
                تأكيد الطلب
              </button>
            </div>
          </form>
        )}

        {step === 'done' && (
          <div className="flex flex-1 flex-col justify-between px-6 py-8">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3F513D] text-[#F8F5EE]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-bold text-[#1F1B17]">
                شكراً لك، تم تسجيل الطلب {orderRef}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E463E]">
                سنتواصل معك عبر الرقم <span dir="ltr">{phone}</span> لتأكيد موعد التسليم إلى{' '}
                {fulfillment === 'pickup' ? 'مكتبة زيتون برام الله' : city}. الدفع نقداً عند
                الاستلام بالشيكل.
              </p>
              {giftNote && (
                <p className="paper-note mt-4 border border-[#E2D9C9] p-3 font-serif text-sm text-[#352F29]">
                  بطاقة الإهداء: «{giftNote}»
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1F2A38] text-sm font-medium text-[#F8F5EE] cursor-pointer"
            >
              العودة للمكتبة
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
