import { Check } from 'lucide-react';
import { READING_ROOM_IMAGE } from '../data/catalog';
import type { Book, BookshopEvent } from '../types/bookstore';

interface EventsSectionProps {
  events: BookshopEvent[];
  books: Book[];
  rsvpedIds: string[];
  onToggleRsvp: (eventId: string) => void;
  onSelectBook: (book: Book) => void;
}

export function EventsSection({
  events,
  books,
  rsvpedIds,
  onToggleRsvp,
  onSelectBook,
}: EventsSectionProps) {
  return (
    <section id="events" className="border-b border-[#D8CFC0] bg-[#F8F5EE]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        {/* Heading + Evening Reading Room Photo */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col">
              <div className="relative h-[280px] w-full overflow-hidden rounded-sm bg-[#E6DFD1] sm:h-[340px] lg:h-full lg:min-h-[380px]">
                <img
                  src={READING_ROOM_IMAGE}
                  alt="حلقة القراءة المسائية حول طاولات السنديان تحت المصابيح الدافئة في مكتبة زيزفون وورق"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#6A5F54]">
                حلقة القراءة المسائية &middot; الساعة 18:30 في القاعة الخلفية
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#6A5F54]">
                جدول غرفة القراءة &middot; الدخول مجاني
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-bold leading-[1.2] text-[#1F1B17]">
                الأمسيات وحلقات القراءة
              </h2>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.8] text-[#4E463E]">
                مرةً كل أسبوع نرتّب الطاولة الخشبية الوسطى، ونصبّ الشاي الساخن، ونجتمع مع القراء
                والمترجمين والكُتّاب. احجز مقعدك أدناه — بلا رسوم، فقط كرسي محجوز باسمك.
              </p>
            </div>

            {/* Event List */}
            <div className="mt-8 divide-y divide-[#D8CFC0] border-y border-[#D8CFC0]">
              {events.map((event) => {
                const isRsvped = rsvpedIds.includes(event.id);
                const seatsTaken = event.seatsTaken + (isRsvped ? 1 : 0);
                const seatsRemaining = Math.max(0, event.seatsTotal - seatsTaken);
                const featuredBook = event.featuredBookId
                  ? books.find((b) => b.id === event.featuredBookId)
                  : undefined;

                return (
                  <div
                    key={event.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-start"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#6A5F54] tabular-nums">
                        {event.dateLabel} &middot; {event.timeLabel} &middot; {event.kind}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold leading-snug text-[#1F1B17]">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#5C5248]">{event.speaker}</p>
                      <p className="mt-2 text-sm leading-[1.7] text-[#4E463E]">
                        {event.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6A5F54]">
                        <span className="tabular-nums">
                          {seatsRemaining} مقاعد متاحة من أصل {event.seatsTotal}
                        </span>
                        {featuredBook && (
                          <>
                            <span aria-hidden="true">&middot;</span>
                            <button
                              type="button"
                              onClick={() => onSelectBook(featuredBook)}
                              className="border-b border-[#8B6E4E]/40 text-[#1F1B17] hover:border-[#1F1B17] cursor-pointer"
                            >
                              تصفّح «{featuredBook.title}»
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 sm:pt-1">
                      <button
                        type="button"
                        onClick={() => onToggleRsvp(event.id)}
                        disabled={!isRsvped && seatsRemaining === 0}
                        aria-pressed={isRsvped}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer ${
                          isRsvped
                            ? 'bg-[#3F513D] text-[#F8F5EE] hover:bg-[#324130]'
                            : 'border border-[#1F2A38] bg-transparent text-[#1F2A38] hover:bg-[#1F2A38] hover:text-[#F8F5EE]'
                        }`}
                      >
                        {isRsvped ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>مقعدك محجوز</span>
                          </>
                        ) : seatsRemaining === 0 ? (
                          <span>مكتمل</span>
                        ) : (
                          <span>احجز مقعداً</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
