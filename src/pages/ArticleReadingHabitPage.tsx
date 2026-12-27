import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO } from '../data/zaytoon';
import '../index.css';

function ArticleReadingHabit() {
  return (
    <article className="mx-auto max-w-[820px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'الرئيسية', href: 'index.html' },
          { label: 'المدونة', href: 'blog.html' },
          { label: 'عادة القراءة اليومية' },
        ]}
      />

      <header className="border-b border-[#D8CFC0] pb-8">
        <p className="text-xs text-[#6A5F54]">
          عادات القراءة &middot; بقلم {SITE_INFO.studentName} &middot; 12 أكتوبر 2026 &middot; 4 دقائق قراءة
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-bold leading-[1.2] text-[#1F1B17]">
          كيف تبني عادة قراءة يومية ثابتة في 15 دقيقة فقط؟
        </h1>
        <p className="mt-4 text-[16px] leading-[1.85] text-[#4E463E]">
          لبناء عادة قراءة يومية ثابتة، ابدأ بـ 15 دقيقة فقط في وقت محدد كل يوم واربط الكتاب
          بروتين جاهز مثل قهوة الصباح أو ما قبل النوم. الاستمرارية اليومية أهم بكثير من عدد
          الصفحات، وهي ما يحوّل القراءة إلى متعة تلقائية لا تحتاج إلى جهد.
        </p>
      </header>

      <figure className="mt-8">
        <img
          src="/images/reading-habit-daily.jpg"
          alt="مكتب خشبي قرب نافذة مشمسة عليه كتاب مفتوح ودفتر ملاحظات وفنجان قهوة وغصن زيتون"
          className="aspect-[16/9] w-full rounded-sm object-cover bg-[#E6DFD1]"
        />
        <figcaption className="mt-2.5 text-xs text-[#6A5F54]">
          زاوية قراءة هادئة بضوء النهار تقلّل المشتّتات وتساعد على الثبات
        </figcaption>
      </figure>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.9] text-[#352F29]">
        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            1. ابدأ بوقت صغير يسهل الالتزام به
          </h2>
          <p className="mt-3">
            الخطأ الأكثر شيوعاً عند العودة إلى{' '}
            <a
              href="https://ar.wikipedia.org/wiki/%D9%82%D8%B1%D8%A7%D8%A1%D8%A9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              القراءة المنتظمة
            </a>{' '}
            هو تحديد هدف مبالغ فيه مثل ساعة يومياً منذ اليوم الأول. خصّص ربع ساعة فقط (ما يعادل
            عشر صفحات تقريباً)، فالمخ يتقبّل الخطوات الصغيرة بسهولة، ومع مرور أسبوعين ستجد نفسك
            تكمل الفصل بطبيعة الحال.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            2. اربط الكتاب بروتين يومي ثابت
          </h2>
          <p className="mt-3">
            اترك كتابك مفتوحاً أو ظاهراً بجانب فنجان القهوة أو على وسادة السرير. إبعاد الهاتف إلى
            غرفة أخرى خلال هذه الدقائق القليلة يمنحك تركيزاً حقيقياً ويحمي جلستك من المقاطعة.
          </p>
          <h3 className="mt-5 font-serif text-xl font-bold text-[#1F1B17]">
            أفضل ثلاثة أوقات للقراءة اليومية
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pr-5 text-[#4E463E]">
            <li>الصباح الباكر قبل تفحّص الإشعارات والرسائل.</li>
            <li>استراحة الظهيرة مع فنجان قهوة أو شاي دافئ.</li>
            <li>آخر 15 دقيقة قبل النوم بدلاً من شاشة الهاتف.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">
            3. اختر كتاباً يشدّك لا كتاباً تشعر أنه واجب
          </h2>
          <p className="mt-3">
            لا بأس أبداً بالتوقف عن قراءة كتاب لا يثير فضولك بعد أول خمسين صفحة. يمكنك البدء
            بأعمال قصيرة ومؤثرة مثل{' '}
            <a
              href="books.html#rijal-fi-alshams"
              className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              رواية رجال في الشمس لغسان كنفاني
            </a>
            ، أو الاطلاع على{' '}
            <a
              href="article-first-book.html"
              className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
            >
              دليلنا لاختيار كتابك الأول
            </a>
            .
          </p>
        </section>
      </div>

      {/* AEO Q&A Section at the End of the Article */}
      <section className="mt-14 border-t border-[#D8CFC0] pt-10">
        <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">أسئلة سريعة حول المقال</h2>
        <div className="mt-6 space-y-6">
          <div className="paper-note border border-[#E2D9C9] p-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              كم دقيقة أحتاج يومياً لتصبح القراءة عادة ثابتة؟
            </h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              تكفي 15 دقيقة يومياً في وقت ثابت لتثبيت عادة القراءة خلال شهر تقريباً، وتتيح لك
              إنهاء ما بين 12 و15 كتاباً في العام دون ضغط.
            </p>
          </div>
          <div className="paper-note border border-[#E2D9C9] p-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">
              هل القراءة الورقية أفضل من القراءة على الهاتف للمبتدئين؟
            </h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              غالباً ما تكون النسخة الورقية أسهل للالتزام اليومي لأنها تبعدك عن إشعارات التطبيقات
              وإجهاد الشاشة، وتُسهّل تذكر الأفكار وتحديد الصفحات.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="blog">
    <ArticleReadingHabit />
  </SiteLayout>,
);
