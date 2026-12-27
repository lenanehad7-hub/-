import { createRoot } from 'react-dom/client';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SiteLayout } from '../components/SiteLayout';
import { SITE_INFO } from '../data/zaytoon';
import '../index.css';

function AboutContent() {
  return (
    <article className="mx-auto max-w-[1160px] px-6 py-12 lg:px-10 lg:py-16">
      <Breadcrumbs items={[{ label: 'الرئيسية', href: 'index.html' }, { label: 'من نحن' }]} />

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#6A5F54]">حكايتنا في رام الله</p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-bold leading-[1.18] text-[#1F1B17]">
            من نحن: قصة مكتبة زيتون
          </h1>
          <p className="mt-5 text-[15.5px] leading-[1.9] text-[#4E463E]">
            وُلدت مكتبة زيتون من فكرة بسيطة: أن يكون للقارئ في فلسطين مكان دافئ وهادئ يعثر فيه
            على كتاب يشبهه حقاً، بعيداً عن الضجيج والقوائم التجارية المكرّرة. بدأنا برفٍّ صغير من
            الروايات الفلسطينية والعربية، ثم توسّعنا لنضمّ أعمالاً عالمية مترجمة وكتباً في الطبيعة
            والسير الأدبية.
          </p>
          <p className="mt-4 text-[15.5px] leading-[1.9] text-[#4E463E]">
            نؤمن بأن شراء الكتاب ليس معاملة سريعة، بل بداية صحبة طويلة. لذلك نكتب ملاحظة قصيرة
            أسفل كل عنوان نرشّحه، ونرفق بطاقة إهداء مكتوبة بخط اليد مع كل طلب يُرسل إلى رام الله
            أو القدس أو نابلس أو الخليل.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="books.html"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#1F2A38] px-6 py-2.5 text-sm font-medium text-[#F8F5EE] hover:bg-[#2C3A4D]"
            >
              تصفّح مكتبة الكتب العربية
            </a>
            <a
              href="contact.html"
              className="inline-flex min-h-[44px] items-center border-b border-[#8B6E4E] text-sm font-medium text-[#1F1B17] hover:text-[#9A462A]"
            >
              زيارة المكتبة في شارع الإرسال
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure>
            <img
              src="/images/zaytoon-about-ramallah.jpg"
              alt="زاوية حجرية دافئة مع مقعد خشبي ووسادة مطرزة وشجرة زيتون صغيرة داخل مكتبة زيتون في رام الله"
              loading="eager"
              className="aspect-[4/3] w-full rounded-sm object-cover bg-[#E6DFD1]"
            />
            <figcaption className="mt-2.5 text-xs text-[#6A5F54]">
              زاوية القراءة الصباحية في مكتبة زيتون — رام الله، فلسطين
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Values */}
      <section className="mt-16 border-t border-[#D8CFC0] pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#1F1B17]">قيمنا في اختيار الكتب</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-t border-[#D8CFC0] pt-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">01. الاختيار لا الكثرة</h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              نختبر كل كتاب ونقرأه قبل وضعه على الرف الأمامي، لنضمن أن نوصي بأعمال صادقة وذات
              أثر.
            </p>
          </div>
          <div className="border-t border-[#D8CFC0] pt-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">02. دعم الأدب الفلسطيني</h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              نُفرد مساحة ثابتة لأعلام الأدب الفلسطيني، مثل{' '}
              <a
                href="https://ar.wikipedia.org/wiki/%D8%BA%D8%B3%D8%A7%D9%86_%D9%83%D9%86%D9%81%D8%A7%D9%86%D9%8A"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9A462A]"
              >
                غسان كنفاني
              </a>{' '}
              ومحمود درويش والأصوات الشابة الجديدة.
            </p>
          </div>
          <div className="border-t border-[#D8CFC0] pt-5">
            <h3 className="font-serif text-xl font-bold text-[#1F1B17]">03. سهولة الوصول للجميع</h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#4E463E]">
              أسعار واضحة بالشيكل، ودفع نقدي عند الاستلام، وتوصيل يمتد إلى جميع محافظات الضفة
              والقدس.
            </p>
          </div>
        </div>
      </section>

      {/* Project Founder Note */}
      <section className="paper-note mt-14 border border-[#E2D9C9] p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-[#1F1B17]">كلمة من معدّة المشروع</h2>
        <p className="mt-3 max-w-[70ch] text-sm leading-[1.85] text-[#4E463E]">
          تم تصميم وبناء موقع مكتبة زيتون بواسطة <strong>{SITE_INFO.studentName}</strong> (الرقم
          الجامعي: <span dir="ltr" className="font-mono">{SITE_INFO.studentId}</span>) كمشروع عملي
          يجمع بين جماليات تصميم المكتبات العربية المستقلة وأحدث معايير SEO وAEO وGEO. يمكنك
          استعراض كامل تفاصيل التنفيذ في{' '}
          <a
            href="docs.html"
            className="font-medium text-[#1F2A38] underline underline-offset-4 hover:text-[#9A462A]"
          >
            صفحة توثيق المشروع
          </a>
          .
        </p>
      </section>
    </article>
  );
}

createRoot(document.getElementById('root')!).render(
  <SiteLayout activePage="about">
    <AboutContent />
  </SiteLayout>,
);
