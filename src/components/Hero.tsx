import { ArrowDownLeft } from 'lucide-react';
import { HERO_IMAGE, SHOP_DETAILS } from '../data/catalog';

interface HeroProps {
  onBrowseCatalog: () => void;
  onJumpToShelfPick: (bookId: string) => void;
}

export function Hero({ onBrowseCatalog, onJumpToShelfPick }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#D8CFC0] bg-[#F8F5EE]">
      <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Right Typographic Anchor (first in RTL) */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-3">
            <div>
              <p className="text-xs font-medium text-[#5C5248]">
                مكتبة مستقلة &middot; الحي القديم
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.45rem,4.4vw,3.75rem)] font-bold leading-[1.18] text-[#1F1B17]">
                رفوفٌ هادئة، مختارةٌ بيدٍ محبّة.
              </h1>

              <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.85] text-[#4E463E]">
                مكتبة للحي وغرفة قراءة مسائية تحتفي بالرواية الأدبية، والأعمال المترجمة، والطبعات
                المجلّدة بالقماش، والملاحظات المكتوبة بخط يد من قرؤوا هذه الكتب قبلك.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#1F2A38] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2C3A4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
                >
                  تصفّح الفهرس
                </button>
                <a
                  href="#staff-picks"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#8B6E4E]/50 pb-0.5 text-sm font-medium text-[#1F1B17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1F1B17]"
                >
                  <span>اقرأ ملاحظات القيّمين</span>
                  <ArrowDownLeft className="h-4 w-4 text-[#5C5248]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet reference to the exact titles visible on the shelf photograph */}
            <div className="mt-10 border-t border-[#D8CFC0] pt-5">
              <p className="text-xs text-[#6A5F54]">على الرف الأمامي هذا الأسبوع</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-[#1F1B17]">
                {[
                  { id: 'the-overstory', label: 'ما فوق الغابة' },
                  { id: 'norwegian-wood', label: 'الغابة النرويجية' },
                  { id: 'japanese-tales', label: 'حكايات يابانية' },
                  { id: 'literary-lives', label: 'حيوات أدبية' },
                ].map((item, idx, arr) => (
                  <span key={item.id} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToShelfPick(item.id)}
                      className="font-serif transition-colors duration-150 hover:text-[#9A462A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
                    >
                      {item.label}
                    </button>
                    {idx < arr.length - 1 && (
                      <span className="text-[#B5A998]" aria-hidden="true">
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Left Primary Focal Photograph */}
          <div className="lg:col-span-7">
            <figure className="flex h-full flex-col">
              <div className="relative h-[320px] w-full overflow-hidden rounded-sm bg-[#E6DFD1] sm:h-[420px] lg:h-full lg:min-h-[460px]">
                <img
                  src={HERO_IMAGE}
                  alt="رفوف خشبية مشمسة داخل مكتبة زيزفون وورق تعرض كتباً أدبية وبطاقة اختيارات القيّمين بجانب كوب خزفي وغصن أوكالبتوس"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1B17]/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#6A5F54]">
                <span>رف النافذة الأمامي، غرفة القراءة بشارع ألدر</span>
                <span className="hidden sm:inline">يتجدّد أسبوعياً باختيارات قيّمي المكتبة</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Utility Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#D8CFC0] pt-6 md:grid-cols-4 md:gap-8">
          <div>
            <p className="text-xs text-[#6A5F54]">أوقات العمل</p>
            <p className="mt-1 text-sm font-medium text-[#1F1B17] tabular-nums">
              {SHOP_DETAILS.hours}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6A5F54]">العنوان</p>
            <p className="mt-1 text-sm font-medium text-[#1F1B17]">{SHOP_DETAILS.address}</p>
          </div>
          <div>
            <p className="text-xs text-[#6A5F54]">حلقة القراءة</p>
            <p className="mt-1 text-sm font-medium text-[#1F1B17] tabular-nums">
              الخميس، 18:30
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6A5F54]">التوصيل</p>
            <p className="mt-1 text-sm font-medium text-[#1F1B17] tabular-nums">
              مجاني فوق ${SHOP_DETAILS.freeShippingThreshold}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
