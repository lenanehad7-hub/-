import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO } from '../data/zaytoon';
import '../index.css';

function ArticleFirstBook() {
  return (
    <article className="mx-auto max-w-[820px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'الرئيسية', href: 'index.html' },
          { label: 'المدونة', href: 'blog.html' },
          { label: 'اختيار كتابك الأول' },
        ]}
      />

      <header className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs text-[#6A5F54]">
          دليل القارئ المبتدئ &middot; بقلم {SITE_INFO.studentName} &middot; 20 أكتوبر 2026 &middot; 5 دقائق قراءة
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-bold leading-[1.2] text-[#1F1B17]">
          كيف تختار كتابك الأول دون أن تشعر بالحيرة؟
        </h1>
        <p className="mt-4 text-[16px] leading-[1.85] text-[#4E463E]">
          لاختيار كتابك الأول، ابدأ بموضوع تحبه أصلاً في الأفلام أو البودكاست، واختر كتاباً لا
          يتجاوز 200 صفحة بأسلوب لغوي قريب ومباشر. اقرأ أول ثلاث صفحات قبل الشراء؛ إن شعرت
          بالرغبة في قلب الصفحة التالية فقد عثرت على كتابك.
        </p>
      </header>

      <figure className="mt-8">
        <img
          src="/images/choose-first-book.jpg"
          alt="يدان تسحبان كتاباً قماشياً كريمياً من رف خشبي مشمس داخل مكتبة زيتون"
          className="aspect-[16/9] w-full rounded-sm object-cover bg-[#E6DFD1]"
        />
        <figcaption className="mt-2.5 text-xs text-[#6A5F54]">
          اختبار أول ثلاث صفحات هو أسرع طريقة لمعرفة ما إذا كان أسلوب الكاتب يناسبك
        </figcaption>
      </figure>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.9] text-[#352F29]">
        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            1. اتّبع فضولك وليس قوائم «الأكثر مبيعاً»
          </h2>
          <p className="mt-3">
            الكثير من القراء الجدد يتوقفون لأنهم بدؤوا بكتب صعبة أو ضخمة لمجرد أن الجميع يتحدث
            عنها. فكّر في القصص التي تستمتع بها في حياتك اليومية: هل تفضّل الحكايات الإنسانية
            الدافئة، أم السير التاريخية، أم النصوص الشعرية القصيرة؟
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            2. انتبه إلى طول الكتاب وإيقاعه
          </h2>
          <p className="mt-3">
            إتمام كتاب قصير من 120 إلى 200 صفحة يمنحك دفعة ثقة هائلة للاستمرار. لهذا نوصي دوماً
            بأعمال مكثفة من{' '}
            <a
              href="https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D8%A8_%D8%B9%D8%B1%D8%A8%D9%8A"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              الأدب العربي الحديث
            </a>{' '}
            تجمع بين جمال اللغة وسرعة الإيقاع.
          </p>
          <h3 className="mt-5 font-serif text-xl font-bold text-[#1F1B17]">
            ترشيحات سريعة للبدء من مكتبة زيتون
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pr-5 text-[#4E463E]">
            <li>
              <a
                href="books.html#rijal-fi-alshams"
                className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
              >
                رجال في الشمس — غسان كنفاني
              </a>{' '}
              (120 صفحة، رواية فلسطينية مكثفة)
            </li>
            <li>
              <a
                href="books.html#palestinian-letters"
                className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
              >
                أوراق من رام الله
              </a>{' '}
              (196 صفحة، مقالات ويوميات قصيرة)
            </li>
            <li>
              <a
                href="books.html#the-oak-and-the-moss"
                className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
              >
                السنديان والطحلب — إليزا فينش
              </a>{' '}
              (تأملات وقصائد موسمية قصيرة)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            3. جرّب ميزة «اختاري لي كتاب»
          </h2>
          <p className="mt-3">
            إن كنت ما تزال متردداً، توجّه إلى{' '}
            <a
              href="books.html"
              className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              صفحة مكتبة الكتب العربية
            </a>{' '}
            واضغط زر «اختاري لي كتاب»، وبعدها يمكنك قراءة{' '}
            <a
              href="article-reading-habit.html"
              className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              مقال بناء عادة القراءة اليومية
            </a>{' '}
            لتنظيم وقتك.
          </p>
        </section>
      </div>

      {/* AEO Q&A Section at the End of the Article */}
      <section className="mt-14 border-t border-[#D8CFC0] pt-10">
        <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">أسئلة سريعة حول المقال</h2>
        <div className="mt-6 space-y-6">
          <div className="paper-note border border-[#E2D9C9] p-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              ما هو أفضل كتاب عربي أبدأ به إن كنت لم أقرأ منذ فترة؟
            </h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              رواية «رجال في الشمس» لغسان كنفاني أو «أوراق من رام الله» من أفضل البدايات لأنهما
              قصيرتان، ولغتهما سلسة ومؤثرة ويمكن إنهاؤهما في بضع جلسات قصيرة.
            </p>
          </div>
          <div className="paper-note border border-[#E2D9C9] p-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              ماذا أفعل إذا لم يعجبني الكتاب الأول الذي اخترته؟
            </h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              لا تجبر نفسك على إكماله. التوقف عن كتاب لا يناسبك والانتقال إلى موضوع آخر هو خطوة
              طبيعية تماماً تساعدك على اكتشاف ذوقك القرائي بسرعة.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="blog">
    <ArticleFirstBook />
  </SiteLayout>,
);
