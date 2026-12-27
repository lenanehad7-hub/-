import type { Book, BookshopEvent, ReadingList } from '../types/bookstore';

export const HERO_IMAGE = '/src/assets/images/hero_bookshelf.jpg';
export const READING_ROOM_IMAGE = '/src/assets/images/reading_room_evening_1798365472666.jpg';
export const FLATLAY_IMAGE = '/src/assets/images/staff_picks_flatlay_1798365472782.jpg';

export const BOOKS: Book[] = [
  {
    id: 'the-overstory',
    title: 'ما فوق الغابة',
    subtitle: 'The Overstory',
    author: 'ريتشارد باورز',
    category: 'الرواية',
    publisher: 'دار نورتون الأدبية',
    year: 2018,
    synopsis:
      'تسعة غرباء تتقاطع دروبهم حول الحياة الخفية للأشجار، فيكتشفون ذكاءً أبطأ وأقدم يسري تحت أرض الغابة. رحلة تمتد من بساتين الكستناء في القرن التاسع عشر حتى غابات السيكويا العتيقة، لتغيّر نظرتك إلى كل شجرة تصادفها في طريقك.',
    staffPick: true,
    staffPickBy: 'هناء',
    staffNote:
      'أكثر كتاب نرشّحه للزوّار من الرف العلوي. اقرأ المئة صفحة الأولى قرب النافذة مع كوب شاي، ولن تنظر إلى أشجار الشارع بالطريقة نفسها بعد ذلك أبداً.',
    featuredOnShelf: true,
    jacket: {
      clothColor: '#3A4A3A',
      textColor: '#F3EDE2',
      accentColor: '#C5AE8A',
      spineBandColor: '#253126',
      motif: 'leaf',
    },
    editions: [
      { format: 'غلاف ورقي', price: 18.95, isbn: '978-0-393-35668-7', pages: 512, inStock: true, copiesLeft: 9 },
      { format: 'غلاف مقوّى', price: 32.00, isbn: '978-0-393-63552-2', pages: 512, inStock: true, copiesLeft: 3 },
    ],
    tags: ['جائزة بوليتزر', 'طبيعة', 'رواية جماعية'],
    readingListIds: ['from-the-shelf', 'botanical-craft'],
  },
  {
    id: 'norwegian-wood',
    title: 'الغابة النرويجية',
    subtitle: 'Norwegian Wood',
    author: 'هاروكي موراكامي',
    translator: 'سعيد الغانمي',
    category: 'الأدب العالمي',
    publisher: 'منشورات الكلاسيكيات الحديثة',
    year: 1987,
    synopsis:
      'حين يسمع تورو واتانابي عزفاً أوركسترالياً لأغنية قديمة عند هبوط الطائرة في هامبورغ، يعود بذاكرته إلى طوكيو في أواخر الستينيات — موسمٌ من أسطوانات الجاز، وممرات السكن الجامعي الممطرة، والفقد الأول، والصمود الهادئ.',
    staffPick: true,
    staffPickBy: 'داوود',
    staffNote:
      'في كل خريف يلتقط أحد القراء هذه النسخة الكريمية من الرف الأمامي، ثم يعود بعد أسبوع يطلب كل ما كتبه موراكامي. رواية شفيفة، حزينة، ولا تُنسى.',
    featuredOnShelf: true,
    jacket: {
      clothColor: '#EDE5D7',
      textColor: '#2A221C',
      accentColor: '#9E462A',
      spineBandColor: '#9E462A',
      motif: 'horizon',
    },
    editions: [
      { format: 'غلاف ورقي', price: 17.00, isbn: '978-0-375-70402-4', pages: 389, inStock: true, copiesLeft: 12 },
      { format: 'غلاف مقوّى', price: 29.50, isbn: '978-0-525-56422-1', pages: 389, inStock: true, copiesLeft: 4 },
    ],
    tags: ['مترجم عن اليابانية', 'رواية نضج', 'كلاسيكي'],
    readingListIds: ['from-the-shelf', 'quiet-autumn'],
  },
  {
    id: 'the-oak-and-the-moss',
    title: 'السنديان والطحلب',
    subtitle: 'The Oak & The Moss',
    author: 'إليزا فينش',
    category: 'الشعر والطبيعة',
    publisher: 'مطبعة أركانا',
    year: 2025,
    synopsis:
      'دفتر ميداني من التأملات الموسمية والقصائد القصيرة جُمعت خلال أربعة فصول شتاء في الممرات المحاطة بالسياج الأخضر. طُبع على ورق كريمي غير مطلي وتجليد كتان مخيط ليرافقك قرب مصباح المساء.',
    staffPick: true,
    staffPickBy: 'مريم',
    staffNote:
      'أحدث طبعة مجلدة بالقماش على طاولة النافذة. يتوقف الزوار فقط لتمرير أصابعهم على ورقة السنديان المحفورة، ثم يمكثون عشر دقائق يقرؤون بصوت خافت.',
    imageUrl: '/src/assets/images/cover_overstory_1798365470526.jpg',
    jacket: {
      clothColor: '#93A08C',
      textColor: '#232B21',
      accentColor: '#E8E0D1',
      spineBandColor: '#768270',
      motif: 'botanical',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 28.00, isbn: '978-1-914-20841-3', pages: 214, inStock: true, copiesLeft: 6 },
      { format: 'غلاف ورقي', price: 18.00, isbn: '978-1-914-20842-0', pages: 214, inStock: true, copiesLeft: 11 },
    ],
    tags: ['تجليد قماشي', 'يوميات طبيعة', 'وصل حديثاً'],
    readingListIds: ['botanical-craft', 'quiet-autumn'],
  },
  {
    id: 'midsummers-end',
    title: 'أواخر منتصف الصيف',
    subtitle: "Midsummer's End",
    author: 'كيكو تاكاهاشي',
    translator: 'ناصر فؤاد',
    category: 'الأدب العالمي',
    publisher: 'إصدارات بورتوبيللو',
    year: 2024,
    synopsis:
      'خلال أسبوع آب الرطب في نُزل يطل على البحيرة، يقوم ثلاثة إخوة متباعدين بجرد مجموعة أسطوانات جدّهم الراحل، فيكتشفون شيئاً فشيئاً العهد الصامت الذي حفظ للبيت دفئه.',
    staffPick: true,
    staffPickBy: 'طارق',
    staffNote:
      'كتاب ذكي ودافئ وعميق الملاحظة حول اللغة غير المنطوقة داخل العائلات. الأجمل قراءته مع فنجان قهوة سوداء بينما تتحرك شمس العصر على الطاولة.',
    imageUrl: '/src/assets/images/cover_norwegian_wood_1798365470982.jpg',
    jacket: {
      clothColor: '#EFE9DC',
      textColor: '#24201C',
      accentColor: '#9E462A',
      spineBandColor: '#3B523F',
      motif: 'lines',
    },
    editions: [
      { format: 'غلاف ورقي', price: 16.50, isbn: '978-0-802-16234-8', pages: 268, inStock: true, copiesLeft: 14 },
      { format: 'غلاف مقوّى', price: 26.00, isbn: '978-0-802-16233-1', pages: 268, inStock: true, copiesLeft: 5 },
    ],
    tags: ['أدب مترجم', 'العائلة', 'نادي الكتاب'],
    readingListIds: ['quiet-autumn'],
  },
  {
    id: 'the-boundless-sea',
    title: 'البحر بلا ضفاف',
    subtitle: 'The Boundless Sea · ملحمة بحرية',
    author: 'إليانور فانس',
    category: 'المقال والسيرة',
    publisher: 'دار أكسفورد ميريديان',
    year: 2025,
    synopsis:
      'من مكاتب رسم الخرائط الخشبية في لشبونة إلى سفن الأرصاد التي تتقاذفها رياح الأطلسي الشمالي في القرن التاسع عشر، تتتبّع فانس كيف حوّل البحارة الرياح والنجوم والدفاتر المكتوبة بخط اليد إلى لغة مشتركة للمسافة.',
    staffPick: false,
    imageUrl: '/src/assets/images/cover_japanese_tales_1798365471293.jpg',
    jacket: {
      clothColor: '#1F2D3E',
      textColor: '#EBD9B4',
      accentColor: '#C5A568',
      spineBandColor: '#16202C',
      motif: 'wave',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 34.00, isbn: '978-0-198-88412-5', pages: 448, inStock: true, copiesLeft: 7 },
      { format: 'غلاف ورقي', price: 21.00, isbn: '978-0-198-88413-2', pages: 448, inStock: true, copiesLeft: 5 },
    ],
    tags: ['تاريخ', 'تجليد قماشي', 'رحلات بحرية'],
    readingListIds: ['quiet-autumn'],
  },
  {
    id: 'the-alchemists-path',
    title: 'درب الخيميائية',
    subtitle: "The Alchemist's Path · سيرة إليزا ريد",
    author: 'إيزوبيل هاربر',
    category: 'المقال والسيرة',
    publisher: 'ألدر برس',
    year: 2024,
    synopsis:
      'بورتريه ثريّ للعشّابة والرسّامة وكاتبة الرسائل في القرن التاسع عشر، التي نجت دفاترها النباتية الخاصة في صندوق قديم بقبو خارج إدنبرة لقرابة قرن كامل.',
    staffPick: false,
    imageUrl: '/src/assets/images/cover_literary_lives_1798365472261.jpg',
    jacket: {
      clothColor: '#252B31',
      textColor: '#E7DCC4',
      accentColor: '#B89B67',
      spineBandColor: '#1A1F24',
      motif: 'frame',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 31.00, isbn: '978-1-529-14002-7', pages: 392, inStock: true, copiesLeft: 4 },
      { format: 'غلاف ورقي', price: 19.50, isbn: '978-1-529-14003-4', pages: 392, inStock: true, copiesLeft: 8 },
    ],
    tags: ['سيرة ذاتية', 'أرشيف', 'تجليد مخيط'],
    readingListIds: ['botanical-craft'],
  },
  {
    id: 'japanese-tales',
    title: 'حكايات يابانية',
    subtitle: 'Japanese Tales',
    author: 'رويال تايلر',
    translator: 'ديمة العبدالله',
    category: 'الأدب العالمي',
    publisher: 'كلاسيكيات بانثيون',
    year: 1987,
    synopsis:
      'مئتان وعشرون حكاية موجزة، ماكرة وآسرة من العصور الوسطى اليابانية عن رهبان جوالين، وأرواح الجبال، وتجار بارعين، وجسور مسكونة بالأحلام.',
    staffPick: false,
    featuredOnShelf: true,
    jacket: {
      clothColor: '#223144',
      textColor: '#F1EADB',
      accentColor: '#D4B788',
      spineBandColor: '#182331',
      motif: 'wave',
    },
    editions: [
      { format: 'غلاف ورقي', price: 19.95, isbn: '978-0-394-75656-1', pages: 352, inStock: true, copiesLeft: 6 },
      { format: 'غلاف مقوّى', price: 30.00, isbn: '978-0-394-52187-9', pages: 352, inStock: false, copiesLeft: 0 },
    ],
    tags: ['فلكلور', 'مختارات', 'من الرف الأمامي'],
    readingListIds: ['from-the-shelf'],
  },
  {
    id: 'literary-lives',
    title: 'حيوات أدبية',
    subtitle: 'Literary Lives',
    author: 'إدوارد مندلسون',
    category: 'المقال والسيرة',
    publisher: 'أرشيف فارار',
    year: 2022,
    synopsis:
      'دراسات سيريّة حميمية تتأمل المكاتب، والعادات اليومية، والصداقات، والتعديلات الصغيرة التي شكّلت اثنتي عشرة رواية خالدة من القرن العشرين.',
    staffPick: false,
    featuredOnShelf: true,
    jacket: {
      clothColor: '#2F3640',
      textColor: '#ECE5D6',
      accentColor: '#9E462A',
      spineBandColor: '#20252C',
      motif: 'arch',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 29.00, isbn: '978-0-374-29842-2', pages: 318, inStock: true, copiesLeft: 5 },
      { format: 'غلاف ورقي', price: 18.50, isbn: '978-0-374-53911-5', pages: 318, inStock: true, copiesLeft: 9 },
    ],
    tags: ['نقد أدبي', 'رسائل', 'من الرف الأمامي'],
    readingListIds: ['from-the-shelf'],
  },
  {
    id: 'the-silent-hours',
    title: 'الساعات الصامتة',
    subtitle: 'The Silent Hours',
    author: 'كلارا ليندكفيست',
    category: 'الرواية',
    publisher: 'كوبرفيلد برس',
    year: 2023,
    synopsis:
      'يستقبل ساعاتيّ متقاعد متدرّباً أخيراً في بلدة ساحلية سويدية خلال شتاء يهبط فيه الغسق باكراً، ليتبادلا حكايات هادئة عن الصبر والفقد ومراقبة الزمن.',
    staffPick: false,
    jacket: {
      clothColor: '#E5DCC9',
      textColor: '#1F2A38',
      accentColor: '#1F2A38',
      spineBandColor: '#1F2A38',
      motif: 'frame',
    },
    editions: [
      { format: 'غلاف ورقي', price: 16.00, isbn: '978-1-784-11902-1', pages: 284, inStock: true, copiesLeft: 10 },
      { format: 'غلاف مقوّى', price: 25.00, isbn: '978-1-784-11901-4', pages: 284, inStock: true, copiesLeft: 3 },
    ],
    tags: ['أدب اسكندنافي', 'رواية هادئة'],
    readingListIds: ['quiet-autumn'],
  },
  {
    id: 'wilderness-and-wonder',
    title: 'البرّية والدهشة',
    subtitle: 'Wilderness & Wonder',
    author: 'مارتن هالفورسن',
    category: 'الشعر والطبيعة',
    publisher: 'دار البتولا',
    year: 2024,
    synopsis:
      'مقالات قصيرة في التاريخ الطبيعي ترصد جدران الطحالب، وبرك المد والجزر الشتوية، وأسراب الزرزور المهاجرة، والدفاتر الصغيرة التي احتفظ بها علماء الطبيعة في جيوب معاطفهم.',
    staffPick: false,
    jacket: {
      clothColor: '#233852',
      textColor: '#F3EDE2',
      accentColor: '#C5B391',
      spineBandColor: '#18283B',
      motif: 'leaf',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 27.50, isbn: '978-1-908-64219-4', pages: 256, inStock: true, copiesLeft: 8 },
      { format: 'غلاف ورقي', price: 17.50, isbn: '978-1-908-64220-0', pages: 256, inStock: true, copiesLeft: 15 },
    ],
    tags: ['تاريخ طبيعي', 'مقالات'],
    readingListIds: ['botanical-craft'],
  },
  {
    id: 'rust-and-bone',
    title: 'الصدأ والعظم',
    subtitle: 'Rust & Bone · تأملات في الترميم البطيء',
    author: 'غاريث أوسي',
    category: 'المقال والسيرة',
    publisher: 'دار القماش المحروق',
    year: 2025,
    synopsis:
      'بيان حميمي حول إصلاح الكراسي الخشبية، والأوعية الخزفية، ومعاطف الصوف، والدراجات القديمة — يحتفي بفكرة أن كل غُرزة مرمّمة تحفظ أثراً للعناية.',
    staffPick: false,
    jacket: {
      clothColor: '#9E4B2E',
      textColor: '#FAF4EA',
      accentColor: '#E5CFAF',
      spineBandColor: '#7B371F',
      motif: 'lines',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 26.00, isbn: '978-1-646-09128-3', pages: 240, inStock: true, copiesLeft: 6 },
      { format: 'غلاف ورقي', price: 17.00, isbn: '978-1-646-09129-0', pages: 240, inStock: true, copiesLeft: 11 },
    ],
    tags: ['حِرفة', 'تصميم', 'مقالات'],
    readingListIds: ['botanical-craft'],
  },
  {
    id: 'aged-oak-and-memory',
    title: 'خشب السنديان والذاكرة',
    subtitle: 'Aged Oak & Memory',
    author: 'سونيا باتيل',
    category: 'الرواية',
    publisher: 'جونبر آند ليف',
    year: 2023,
    synopsis:
      'ثلاثة أجيال من مجلّدي الكتب يديرون متجراً ضيقاً مشمساً على زاوية الشارع، تحفظ أدراجه المعمولة من الأرز بطاقات بريدية ضائعة، وأعشاباً مجفّفة، ورسائل غير مكتملة لمُلّاك قادمين.',
    staffPick: false,
    jacket: {
      clothColor: '#56643E',
      textColor: '#F5EFE4',
      accentColor: '#D6C49E',
      spineBandColor: '#414D2E',
      motif: 'botanical',
    },
    editions: [
      { format: 'غلاف مقوّى', price: 27.00, isbn: '978-0-593-41190-5', pages: 328, inStock: true, copiesLeft: 4 },
      { format: 'غلاف ورقي', price: 16.95, isbn: '978-0-593-41191-2', pages: 328, inStock: true, copiesLeft: 13 },
    ],
    tags: ['مكتبات', 'رواية أدبية'],
    readingListIds: ['quiet-autumn'],
  },
];

export const READING_LISTS: ReadingList[] = [
  {
    id: 'from-the-shelf',
    title: 'من الرف الأمامي',
    curator: 'هناء وداوود',
    season: 'الطاولة الدائمة',
    description:
      'الطبعات المجلّدة بالقماش والنسخ الورقية المصفوفة قرب النافذة المشمسة — كتب عن الغابات، والذاكرة، والحكايات اليابانية الكلاسيكية، وحِرفة السرد الأدبي.',
    bookIds: ['the-overstory', 'norwegian-wood', 'japanese-tales', 'literary-lives'],
    coverImage: HERO_IMAGE,
    accentTone: '#1F2A38',
  },
  {
    id: 'botanical-craft',
    title: 'السنديان والورق والحِرفة',
    curator: 'مريم',
    season: 'اختيار الخريف',
    description:
      'أربعة كتب هادئة مربوطة بخيط قطني لعشّاق التاريخ الطبيعي، والدفاتر النباتية، والتجليد المخيط، وفلسفة ترميم الأشياء القديمة.',
    bookIds: ['the-oak-and-the-moss', 'the-alchemists-path', 'wilderness-and-wonder', 'rust-and-bone'],
    coverImage: FLATLAY_IMAGE,
    accentTone: '#3F513D',
  },
  {
    id: 'quiet-autumn',
    title: 'أمسيات ما بعد الغسق',
    curator: 'طارق',
    season: 'غرفة القراءة',
    description:
      'روايات متأمّلة وسير بحرية اختيرت بعناية للأمسيات الطويلة تحت المصابيح الدافئة حول طاولاتنا الخشبية.',
    bookIds: ['midsummers-end', 'the-silent-hours', 'the-boundless-sea', 'aged-oak-and-memory'],
    coverImage: READING_ROOM_IMAGE,
    accentTone: '#9A462A',
  },
];

export const BOOKSHOP_EVENTS: BookshopEvent[] = [
  {
    id: 'evening-reading-group',
    title: 'حلقة القراءة المسائية: ترجمات هادئة',
    speaker: 'باستضافة داوود ومريم',
    dateLabel: 'الخميس، 15 أكتوبر',
    timeLabel: '18:30 – 20:00',
    kind: 'نادي كتاب',
    description:
      'أحضر معك كتاب هذا الشهر «أواخر منتصف الصيف». نقدّم شاي الأعشاب وبسكويت الزبدة على طاولة السنديان الوسطى بدءاً من الساعة 18:15.',
    seatsTotal: 24,
    seatsTaken: 17,
    featuredBookId: 'midsummers-end',
  },
  {
    id: 'eliza-finch-reading',
    title: 'أمسية مع الكاتبة إليزا فينش',
    speaker: 'إليزا فينش · مطبعة أركانا',
    dateLabel: 'الأربعاء، 21 أكتوبر',
    timeLabel: '19:00 – 20:30',
    kind: 'أمسية قراءة',
    description:
      'قراءات مختارة من كتاب «السنديان والطحلب» يتبعها حوار مفتوح حول تدوين اليوميات الموسمية وطباعة النسخ الكتانية المخيطة.',
    seatsTotal: 36,
    seatsTaken: 28,
    featuredBookId: 'the-oak-and-the-moss',
  },
  {
    id: 'slow-repair-talk',
    title: 'ورشة التجليد وترميم الكتب',
    speaker: 'غاريث أوسي',
    dateLabel: 'السبت، 24 أكتوبر',
    timeLabel: '14:00 – 16:00',
    kind: 'ورشة حِرفية',
    description:
      'تعلّم أساسيات التجليد الياباني وترميم كعوب النسخ الورقية المفضلة لديك. نوفر خيوط الكتان وأدوات الطيّ والورق القطني.',
    seatsTotal: 16,
    seatsTaken: 13,
    featuredBookId: 'rust-and-bone',
  },
  {
    id: 'autumn-poetry-night',
    title: 'ليلة الشعر تحت الفوانيس',
    speaker: 'قراء من الحي',
    dateLabel: 'الجمعة، 6 نوفمبر',
    timeLabel: '19:00 – 21:00',
    kind: 'أمسية شعرية',
    description:
      'يشارك ثمانية قراء بقصيدتين لكل منهم — واحدة من تأليفهم والأخرى مستعارة من رفوف المكتبة — تحت أضواء القراءة الدافئة بعد الإغلاق.',
    seatsTotal: 30,
    seatsTaken: 19,
    featuredBookId: 'wilderness-and-wonder',
  },
];

export const SHOP_DETAILS = {
  name: 'زيزفون وورق',
  fullName: 'مكتبة زيزفون وورق',
  address: '412 شارع ألدر، الحي القديم',
  hours: 'يومياً 10:00 – 20:00',
  phone: '(503) 555-0148',
  email: 'hello@lindenandleaf.com',
  freeShippingThreshold: 50,
  standardShipping: 5.5,
  taxRate: 0.08,
};

export function getBookPriceRange(book: Book): { min: number; max: number } {
  const prices = book.editions.map((e) => e.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getDefaultEdition(book: Book) {
  return book.editions.find((e) => e.inStock) ?? book.editions[0];
}

export function formatMoney(value: number): string {
  return `$${value.toFixed(2)}`;
}
