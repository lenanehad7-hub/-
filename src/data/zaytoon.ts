export type ZaytoonCategory =
  | 'أدب فلسطيني'
  | 'روايات عربية'
  | 'أدب عالمي مترجم'
  | 'شعر وطبيعة'
  | 'سيرة ومقال';

export interface ZaytoonBook {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  category: ZaytoonCategory;
  priceIls: number;
  pages: number;
  publisher: string;
  year: number;
  isbn: string;
  image: string;
  imageAlt: string;
  description: string;
  staffNote: string;
  staffName: string;
  externalUrl: string;
  externalLabel: string;
  inStock: boolean;
}

export interface ZaytoonFaq {
  question: string;
  answer: string;
  category: 'الشحن والتوصيل' | 'الدفع والطلب' | 'الكتب والقراءة';
}

export interface ZaytoonArticle {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateLabel: string;
  readTime: string;
  image: string;
  imageAlt: string;
  category: string;
}

export const SITE_INFO = {
  name: 'مكتبة زيتون',
  englishName: 'Zaytoon Library',
  domain: 'https://zaytoon-library.netlify.app',
  studentName: 'لينا الحاج سالم',
  studentId: '2320231762',
  address: 'شارع الإرسال، بجانب دوار الساعة، رام الله، فلسطين',
  hours: 'السبت – الخميس: 09:30 صباحاً حتى 08:00 مساءً',
  fridayHours: 'الجمعة: مغلق (متاح عبر الطلب الإلكتروني)',
  phone: '+970 2 295 4410',
  email: 'hello@zaytoon-library.ps',
  freeShippingIls: 150,
  deliveryFeeIls: 15,
};

export const ZAYTOON_BOOKS: ZaytoonBook[] = [
  {
    id: 'rijal-fi-alshams',
    title: 'رجال في الشمس',
    subtitle: 'Rijal fi al-Shams',
    author: 'غسان كنفاني',
    category: 'أدب فلسطيني',
    priceIls: 35,
    pages: 120,
    publisher: 'منشورات الرمل / دار الآداب',
    year: 1963,
    isbn: '978-9953-89-021-0',
    image: '/images/rijal-fi-alshams.jpg',
    imageAlt: 'غلاف رواية رجال في الشمس لغسان كنفاني بلون ترابي دافئ على رف خشبي في مكتبة زيتون',
    description:
      'واحدة من أهم الروايات الفلسطينية القصيرة في القرن العشرين. تروي حكاية ثلاثة رجال يبحثون عن حياة كريمة في المنفى، وتطرح في نهايتها سؤالها الخالد الذي لا يغادر ذاكرة القارئ.',
    staffNote: 'أنسب مدخل قصير ومؤثر للأدب الفلسطيني الحديث؛ تُقرأ في جلسة مسائية واحدة ولا تُنسى.',
    staffName: 'هناء',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%B1%D8%AC%D8%A7%D9%84_%D9%81%D9%8A_%D8%A7%D9%84%D8%B4%D9%85%D8%B3',
    externalLabel: 'عن رواية رجال في الشمس في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'the-oak-and-the-moss',
    title: 'السنديان والطحلب',
    subtitle: 'The Oak & The Moss',
    author: 'إليزا فينش',
    category: 'شعر وطبيعة',
    priceIls: 62,
    pages: 214,
    publisher: 'مطبعة أركانا',
    year: 2025,
    isbn: '978-1-914-20841-3',
    image: '/images/the-oak-and-the-moss.jpg',
    imageAlt: 'كتاب السنديان والطحلب بغلاف قماشي زيتوني محفور عليه ورقة سنديان على رف المكتبة',
    description:
      'دفتر ميداني من التأملات الموسمية والقصائد القصيرة جُمعت خلال أربعة فصول شتاء. طُبع على ورق كريمي غير مطلي وتجليد كتان مخيط يليق بالقراءة البطيئة بجانب النافذة.',
    staffNote: 'أكثر طبعة يتوقف عندها زوار المكتبة لملامسة نسيجها القماشي الهادئ وتأمل نصوصها.',
    staffName: 'مريم',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D8%A8_%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D8%A9',
    externalLabel: 'عن أدب الطبيعة في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'midsummers-end',
    title: 'أواخر منتصف الصيف',
    subtitle: "Midsummer's End",
    author: 'كيكو تاكاهاشي',
    category: 'أدب عالمي مترجم',
    priceIls: 48,
    pages: 268,
    publisher: 'إصدارات بورتوبيللو',
    year: 2024,
    isbn: '978-0-802-16234-8',
    image: '/images/midsummers-end-novel.jpg',
    imageAlt: 'كتاب أواخر منتصف الصيف بجانب فنجان قهوة خزفي على طاولة خشبية مشمسة',
    description:
      'خلال أسبوع صيفي رطب في بيت يطل على البحيرة، يلتقي ثلاثة إخوة لجرد أسطوانات جدّهم الراحل، فتتكشّف شيئاً فشيئاً الحكاية الصامتة التي حفظت للبيت دفئه.',
    staffNote: 'رواية رقيقة ودافئة عن العائلة والذاكرة، مثالية لقراءتها مع كوب قهوة بعد الظهيرة.',
    staffName: 'طارق',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D8%A8_%D9%8A%D8%A7%D8%A8%D8%A7%D9%86%D9%8A',
    externalLabel: 'عن الأدب الياباني في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'al-bahr-bila-difaf',
    title: 'البحر بلا ضفاف',
    subtitle: 'The Boundless Sea',
    author: 'إليانور فانس',
    category: 'سيرة ومقال',
    priceIls: 78,
    pages: 448,
    publisher: 'دار أكسفورد ميريديان',
    year: 2025,
    isbn: '978-0-198-88412-5',
    image: '/images/al-bahr-bila-difaf.jpg',
    imageAlt: 'كتاب البحر بلا ضفاف بغلاف أزرق نيلي قماشي مع فاصل كتاب نحاسي على قماش كتان',
    description:
      'رحلة معرفية مشوّقة من غرف رسم الخرائط القديمة إلى السفن التي عبرت الأطلسي، ترصد كيف قرأ البحارة الرياح والنجوم ودفاتر الرحلات ليرسموا حدود العالم.',
    staffNote: 'سرد تاريخي شيّق يشبه الرواية، ومجلّد بطبعة فاخرة تبقى زينة في مكتبتك.',
    staffName: 'داوود',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE_%D8%A8%D8%AD%D8%B1%D9%8A',
    externalLabel: 'عن التاريخ البحري في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'darb-alkhimiya',
    title: 'درب الخيميائية',
    subtitle: "The Alchemist's Path",
    author: 'إيزوبيل هاربر',
    category: 'سيرة ومقال',
    priceIls: 70,
    pages: 392,
    publisher: 'ألدر برس',
    year: 2024,
    isbn: '978-1-529-14002-7',
    image: '/images/darb-alkhimiya-bio.jpg',
    imageAlt: 'نسختان مجلدتان بالقماش الداكن والرملي من كتاب درب الخيميائية بجانب غصن أوكالبتوس',
    description:
      'سيرة ثرية وموثّقة لعالمة نبات ورسّامة عاشت في القرن التاسع عشر، وحُفظت دفاترها ورسائلها داخل صندوق قديم لقرابة قرن قبل اكتشافها.',
    staffNote: 'للمهتمين بالسير الأدبية والعلمية النادرة والرسائل المكتوبة بخط اليد.',
    staffName: 'هناء',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%B3%D9%8A%D8%B1%D8%A9_(%D8%A3%D8%AF%D8%A8)',
    externalLabel: 'عن فن السيرة الأدبية في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'arab-classics-bundle',
    title: 'مختارات السنديان الأدبية',
    subtitle: 'Four Clothbound Classics',
    author: 'مجموعة مؤلفين',
    category: 'روايات عربية',
    priceIls: 115,
    pages: 860,
    publisher: 'مختارات مكتبة زيتون',
    year: 2025,
    isbn: '978-9950-10-404-2',
    image: '/images/arabic-books-bundle.jpg',
    imageAlt: 'أربعة كتب أدبية مجلدة بالقماش مربوطة بخيط قطني مع بطاقة إهداء وقلم حبر نحاسي',
    description:
      'باقة منتقاة من أربعة أعمال أدبية قصيرة ومتوسطة مربوطة بخيط قطني طبيعي وتُقدّم مع بطاقة إهداء مكتوبة بخط اليد — مثالية كهدية أو لبداية مشروع قراءة سنوي.',
    staffNote: 'باقتنا الأكثر طلباً للإهداء في رام الله والقدس لأنها تجمع تنوعاً جميلاً في حزمة واحدة.',
    staffName: 'مريم',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%A3%D8%AF%D8%A8_%D8%B9%D8%B1%D8%A8%D9%8A',
    externalLabel: 'عن الأدب العربي في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'palestinian-letters',
    title: 'أوراق من رام الله',
    subtitle: 'رسائل ومقالات قصيرة',
    author: 'لجنة القراءة في زيتون',
    category: 'أدب فلسطيني',
    priceIls: 42,
    pages: 196,
    publisher: 'دار زيتون المستقلة',
    year: 2026,
    isbn: '978-9950-10-412-7',
    image: '/images/zaytoon-about-ramallah.jpg',
    imageAlt: 'زاوية حجرية دافئة مع شجرة زيتون صغيرة ومقعد خشبي داخل مكتبة زيتون في رام الله',
    description:
      'مجموعة مقالات ويوميات قصيرة عن البيوت الحجرية، والمقاهي الصباحية، وأحاديث الكتب بين القراء في شوارع رام الله والقدس ونابلس.',
    staffNote: 'كتاب خفيف على القلب يرافقك في المواصلات أو جلسات المساء القصيرة.',
    staffName: 'طارق',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D8%B1%D8%A7%D9%85_%D8%A7%D9%84%D9%84%D9%87',
    externalLabel: 'عن مدينة رام الله في ويكيبيديا',
    inStock: true,
  },
  {
    id: 'evening-readings',
    title: 'دليل القارئ الجديد',
    subtitle: 'كيف تبني مكتبتك الخاصة',
    author: 'لينا الحاج سالم',
    category: 'سيرة ومقال',
    priceIls: 38,
    pages: 164,
    publisher: 'إصدارات مكتبة زيتون',
    year: 2026,
    isbn: '978-9950-10-418-9',
    image: '/images/reading-habit-daily.jpg',
    imageAlt: 'مكتب خشبي قرب نافذة مشمسة عليه كتاب مفتوح ودفتر ملاحظات وفنجان قهوة وغصن زيتون',
    description:
      'كتاب عملي مبسّط يرافق القارئ المبتدئ في اختيار كتابه الأول، وتنظيم وقت القراءة اليومي لربع ساعة ثابتة، وتدوين الملاحظات التي تجعل الأفكار تبقى حاضرة.',
    staffNote: 'خيار ممتاز لمن يريد العودة إلى القراءة بعد انقطاع طويل دون ضغط أو تعقيد.',
    staffName: 'داوود',
    externalUrl: 'https://ar.wikipedia.org/wiki/%D9%82%D8%B1%D8%A7%D8%A1%D8%A9',
    externalLabel: 'عن القراءة وفوائدها في ويكيبيديا',
    inStock: true,
  },
];

export const ZAYTOON_FAQS: ZaytoonFaq[] = [
  {
    question: 'كيف يمكنني شراء كتب عربية أونلاين في فلسطين؟',
    answer:
      'تختار الكتب من صفحة «الكتب»، تضيفها إلى الحقيبة، ثم ترسل طلبك باسمك ومدينتك ورقم هاتفك. نؤكد الطلب عبر الهاتف خلال ساعتين ونجهّزه للشحن أو الاستلام من فرع رام الله.',
    category: 'الدفع والطلب',
  },
  {
    question: 'هل تتوفر خدمة التوصيل لجميع محافظات الضفة الغربية والقدس؟',
    answer:
      'نعم، نوصل الكتب لجميع مدن وقرى الضفة الغربية خلال يومين إلى ثلاثة أيام عمل، وإلى القدس خلال ثلاثة أيام عمل. رسوم التوصيل 15 شيكل، وتصبح مجانية للطلبات فوق 150 شيكل.',
    category: 'الشحن والتوصيل',
  },
  {
    question: 'ما هي طرق الدفع المتاحة في مكتبة زيتون؟',
    answer:
      'نعتمد حالياً الدفع نقداً عند الاستلام سواءً عند استلام الطرد من المندوب أو عند زيارة المكتبة في شارع الإرسال برام الله. لا تحتاج إلى بطاقة ائتمان لإتمام طلبك.',
    category: 'الدفع والطلب',
  },
  {
    question: 'هل يمكنني استبدال كتاب إذا لم يناسبني أو وصل بحالة غير سليمة؟',
    answer:
      'بكل تأكيد. يمكنك استبدال أي كتاب متضرر أو غير مستخدم خلال 7 أيام من تاريخ الاستلام، وسنتحمل كامل تكاليف الاستبدال في حال وجود عيب في الطباعة أو الشحن.',
    category: 'الدفع والطلب',
  },
  {
    question: 'كيف أستخدم ميزة «اختاري لي كتاب» إن لم أعرف من أين أبدأ؟',
    answer:
      'اضغط على زر «اختاري لي كتاب» في صفحة الكتب، ليقترح عليك الموقع عملاً أدبياً متاحاً مع نبذة سريعة وتوصية قيّم الكتب. يمكنك إعادة التدوير حتى تجد العنوان الذي يلامس مزاجك.',
    category: 'الكتب والقراءة',
  },
  {
    question: 'هل تقدّمون بطاقات إهداء وتغليف هدايا للكتب؟',
    answer:
      'نعم، نوفر تغليفاً ورقياً بسيطاً مربوطاً بخيط قطني مع بطاقة إهداء مكتوبة بخط اليد مجاناً تماماً. يكفي أن تكتب نص الإهداء في خانة الملاحظات داخل حقيبة التسوق قبل تأكيد الطلب.',
    category: 'الكتب والقراءة',
  },
  {
    question: 'أين تقع مكتبة زيتون وما هي ساعات عملها؟',
    answer:
      'تقع مكتبة زيتون في شارع الإرسال بجانب دوار الساعة في رام الله، وتفتح أبوابها من السبت حتى الخميس من الساعة 09:30 صباحاً حتى 08:00 مساءً. يوم الجمعة متاح للطلبات عبر الموقع فقط.',
    category: 'الشحن والتوصيل',
  },
];

export const ZAYTOON_ARTICLES: ZaytoonArticle[] = [
  {
    slug: 'article-reading-habit.html',
    title: 'كيف تبني عادة قراءة يومية ثابتة في 15 دقيقة فقط؟',
    description:
      'دليل عملي من لينا الحاج سالم لبناء عادة قراءة يومية مستمرة دون ضغط، عبر ربط الكتاب بروتين الصباح أو المساء واختيار بيئة قراءة هادئة.',
    datePublished: '2026-10-12',
    dateLabel: '12 أكتوبر 2026',
    readTime: '4 دقائق قراءة',
    image: '/images/reading-habit-daily.jpg',
    imageAlt: 'قراءة صباحية هادئة مع كتاب مفتوح وفنجان قهوة وغصن زيتون قرب نافذة مشمسة',
    category: 'عادات القراءة',
  },
  {
    slug: 'article-first-book.html',
    title: 'كيف تختار كتابك الأول دون أن تشعر بالحيرة؟',
    description:
      'خطوات بسيطة تساعد القارئ المبتدئ على اختيار كتابه الأول بحسب اهتمامه وطول الكتاب وأسلوب الكاتب، مع ترشيحات عربية وفلسطينية للبداية.',
    datePublished: '2026-10-20',
    dateLabel: '20 أكتوبر 2026',
    readTime: '5 دقائق قراءة',
    image: '/images/choose-first-book.jpg',
    imageAlt: 'يدان تسحبان كتاباً قماشياً بلون كريمي من رف خشبي مشمس داخل المكتبة',
    category: 'دليل القارئ المبتدئ',
  },
];

export function formatIls(amount: number): string {
  return `${amount.toFixed(0)} ₪`;
}
