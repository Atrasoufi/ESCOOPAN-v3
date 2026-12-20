export type Lang = 'fa' | 'en' | 'ar';

export interface LocalizedText {
  fa: string;
  en: string;
  ar: string;
}

export interface EndorsementItem {
  id: string;
  initials: string;
  accent: 'amber' | 'cyan';
  name: LocalizedText;
  role: LocalizedText;
  project: LocalizedText;
  sealLabel: LocalizedText;
  quote: LocalizedText;
}

export interface FactoryMetric {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface AdvantageItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
}

export const LANG_META: Record<Lang, { dir: 'rtl' | 'ltr'; shortLabel: string; nativeLabel: string }> = {
  fa: { dir: 'rtl', shortLabel: 'FA', nativeLabel: 'فارسی' },
  en: { dir: 'ltr', shortLabel: 'EN', nativeLabel: 'EN' },
  ar: { dir: 'rtl', shortLabel: 'AR', nativeLabel: 'العربية' },
};

export const CONTACT_CONFIG = {
  // TODO: Replace these placeholder contact details with verified production numbers.
  phoneHref: '+988633000000',
  phoneDisplay: {
    fa: '۰۸۶-۳۳۰۰۰۰۰۰',
    en: '+98 86 3300 0000',
    ar: '٠٨٦-٣٣٠٠٠٠٠٠',
  } as LocalizedText,
  mobileDisplay: {
    fa: '۰۹۱۲-۳۴۵-۶۷۸۹',
    en: '+98 912 345 6789',
    ar: '٠٩١٢-٣٤٥-٦٧٨٩',
  } as LocalizedText,
  whatsappNumber: '989123456789',
  telegramHandle: 'escoopan_factory',
};

export const FACTORY_METRICS: FactoryMetric[] = [
  {
    id: 'exclusive-production',
    value: { fa: '۱۰۰٪', en: '100%', ar: '١٠٠٪' },
    label: {
      fa: 'تولید اختصاصی کارگاه اسکوپان',
      en: 'Exclusive ESCOOPAN Factory Production',
      ar: 'إنتاج حصري في مصنع اسكوبان',
    },
    detail: {
      fa: 'طراحی قالب و پرس مستقیم در شهرک خودرو اراک',
      en: 'In-house tooling & precision stamping in Arak',
      ar: 'تصميم القوالب والكبس المباشر في أراك',
    },
  },
  {
    id: 'grade-a-material',
    value: { fa: 'G90 / 304', en: 'G90 / 304', ar: 'G90 / 304' },
    label: {
      fa: 'متریال درجه‌یک گالوانیزه و استیل',
      en: 'Grade-A Galvanized & 304 Stainless',
      ar: 'فولاذ مجلفن وستانلس ستيل درجة أولى',
    },
    detail: {
      fa: 'مقاوم در برابر رطوبت ملات و خوردگی بلندمدت',
      en: 'High corrosion immunity in wet mortar & humid climates',
      ar: 'مقاومة عالية لرطوبة المونة والتآكل طويل الأمد',
    },
  },
  {
    id: 'facade-compatibility',
    value: { fa: '۳ سیستم', en: '3 Systems', ar: '٣ أنظمة' },
    label: {
      fa: 'سازگار با سنگ، آجر و سرامیک',
      en: 'Stone, Brick & Ceramic Compatible',
      ar: 'متوافق مع الحجر والآجر والسيراميك',
    },
    detail: {
      fa: 'پوشش کامل نماهای کلاسیک، مدرن و اسلب سنگین',
      en: 'Complete anchoring for classic, modern & heavy slab facades',
      ar: 'تثبيت شامل للواجهات الكلاسيكية والحديثة والألواح الثقيلة',
    },
  },
  {
    id: 'nationwide-export',
    value: { fa: '۲۴ ساعته', en: '24h Dispatch', ar: 'خلال ٢٤ ساعة' },
    label: {
      fa: 'ارسال سراسری و آماده همکاری صادراتی',
      en: 'Nationwide & Export-Ready Supply',
      ar: 'شحن شامل وجاهزية للتصدير الإقليمي',
    },
    detail: {
      fa: 'تأمین مستقیم پروژه‌های ایران و بازارهای منطقه‌ای',
      en: 'Direct supply for projects across Iran & regional markets',
      ar: 'توريد مباشر لمشاريع إيران والأسواق الإقليمية',
    },
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'direct-manufacturer',
    title: {
      fa: 'تولید ۱۰۰٪ اختصاصی بدون واسطه',
      en: '100% Exclusive Direct Manufacturing',
      ar: 'إنتاج حصري ١٠٠٪ مباشرة من المصنع',
    },
    description: {
      fa: 'تمامی اسکوپ‌ها و قطعات مهار نمای اسکوپان مستقیماً در خط تولید اختصاصی کارگاه شهرک خودرو اراک تحت کنترل کیفی پیوسته تولید و بسته‌بندی می‌شوند.',
      en: 'Every ESCOOPAN facade clamp is engineered, stamped, and quality-inspected exclusively on our dedicated manufacturing line in Shahrak-e Khodro, Arak.',
      ar: 'يتم تصنيع وفحص جميع مشابك اسكوبان حصرياً وبشكل مباشر في خط الإنتاج الخاص بنا في مدينة السيارات الصناعية بأراك دون أي وسطاء.',
    },
    highlight: {
      fa: 'تولید مستقیم کارخانه',
      en: 'Direct Plant Supply',
      ar: 'توريد مباشر من المصنع',
    },
  },
  {
    id: 'engineering-precision',
    title: {
      fa: 'دقت ابعادی و متریال مهندسی درجه‌یک',
      en: 'Dimensional Precision & Grade-A Alloys',
      ar: 'دقة أبعاد فائقة وخامات هندسية معتمدة',
    },
    description: {
      fa: 'استفاده از ورق گالوانیزه گرم با پوشش روی استاندارد و استیل ۳۰۴ نگیر، لبه‌های ایمن بدون پلیسه و ضخامت واقعی برای قفل مکانیکی پایدار در نما.',
      en: 'Precision-punched hot-dip galvanized and 304 stainless steel sheets with burr-free edges and verified gauge thickness for reliable mechanical facade interlocking.',
      ar: 'استخدام صفائح مجلفنة على الساخن وستانلس ستيل ٣٠٤ بحواف ناعمة خالية من الزوائد وسماكة حقيقية لضمان تثبيت ميكانيكي آمن للواجهات.',
    },
    highlight: {
      fa: 'تضمین ایمنی نما',
      en: 'Verified Safety Grade',
      ar: 'ضمان أمان الواجهات',
    },
  },
  {
    id: 'complete-system-logistics',
    title: {
      fa: 'تکمیل پکیج اجرایی و ارسال سریع',
      en: 'Complete Anchoring System & Fast Logistics',
      ar: 'منظومة تثبيت متكاملة وشحن سريع',
    },
    description: {
      fa: 'از اسکوپ سنگ، آجر و سرامیک تا بکسل اسکوپ و چسب یک‌دو‌سه اختصاصی اسکوپان؛ همگی با ارسال منظم به سراسر ایران و بسته‌بندی استاندارد صادراتی.',
      en: 'From stone, brick, and porcelain clamps to dedicated tie wire ropes and industrial 123 adhesive—dispatched rapidly nationwide and ready for regional export.',
      ar: 'من مشابك الحجر والآجر والسيراميك إلى كابلات الربط ولاصق ١٢٣ الصناعي من اسكوبان؛ بشحن منتظم لكافة المدن وتعبئة جاهزة للتصدير.',
    },
    highlight: {
      fa: 'پشتیبانی پروژه‌های بزرگ',
      en: 'Project-Scale Capacity',
      ar: 'قدرة توريد للمشاريع الكبرى',
    },
  },
];

export const ENDORSEMENTS: EndorsementItem[] = [
  {
    id: 'eng-moradi',
    initials: 'ام',
    accent: 'amber',
    name: {
      fa: 'مهندس آرش مرادی',
      en: 'Eng. Arash Moradi',
      ar: 'المهندس آرش مرادي',
    },
    role: {
      fa: 'مهندس ناظر پایه یک معماری',
      en: 'Grade-1 Supervising Architect',
      ar: 'مهندس مشرف معماري درجة أولى',
    },
    project: {
      fa: 'مجتمع تجاری و اداری سپهر • تهران',
      en: 'Sepehr Commercial & Office Complex • Tehran',
      ar: 'مجمع سبهير التجاري والإداري • طهران',
    },
    sealLabel: {
      fa: 'تأییدیه نظارت عالیه نما',
      en: 'Verified Structural Facade Audit',
      ar: 'اعتماد الإشراف الهندسي للواجهات',
    },
    quote: {
      fa: 'در بازدیدهای نظارتی نمای تراورتن و گرانیت، یکنواختی ضخامت ورق و پوشش گالوانیزه اسکوپ‌های اسکوپان کاملاً متمایز است. نشست دقیق زبانه در شیار سنگ و مقاومت خمشی بالا، خیال تیم نظارت را از ایمنی بلندمدت نما آسوده می‌کند.',
      en: 'Across our travertine and granite facade inspections, ESCOOPAN clamps consistently stand out for uniform steel gauge and clean hot-dip galvanization. Precise kerf seating and high bend rigidity give supervising engineers complete confidence in long-term facade safety.',
      ar: 'خلال فحوصاتنا الإشرافية لواجهات الترافرتين والجرانيت، تميزت مشابك اسكوبان بتجانس سماكة الفولاذ وجودة الجلفنة العالية. الاستقرار الدقيق في شق الحجر ومقاومة الانحناء تمنح فريق الإشراف ثقة كاملة بأمان الواجهة على المدى الطويل.',
    },
  },
  {
    id: 'eng-karimi',
    initials: 'سک',
    accent: 'cyan',
    name: {
      fa: 'مهندس سارا کریمی',
      en: 'Arch. Sara Karimi',
      ar: 'المعمارية سارا كريمي',
    },
    role: {
      fa: 'آرشیتکت و مدیر طراحی نما',
      en: 'Lead Facade Architect & Design Director',
      ar: 'معمارية رائدة ومديرة تصميم الواجهات',
    },
    project: {
      fa: 'برج مسکونی نارون • اراک و اصفهان',
      en: 'Narvan Residential Tower • Arak & Isfahan',
      ar: 'برج نارون السكني • أراك وأصفهان',
    },
    sealLabel: {
      fa: 'توصیه طراح ارشد نما',
      en: 'Senior Facade Architect Pick',
      ar: 'توصية مصممة الواجهات الأولى',
    },
    quote: {
      fa: 'در نماهای ترکیبی سنگ اسلب و آجر مدرن، دقت هندسی اسکوپ مستقیماً روی بندکشی تمیز و هم‌ترازی سطوح اثر می‌گذارد. اسکوپ خطی آجر و اسکوپ Z اسکوپان بدون کوچک‌ترین مزاحمت اجرایی، ظرافت طرح معماری را کاملاً حفظ می‌کنند.',
      en: 'In hybrid slab-stone and contemporary brick facades, clamp geometry directly determines joint precision and planar alignment. ESCOOPAN linear brick clamps and Z-clamps integrate invisibly, preserving crisp architectural lines without site interference.',
      ar: 'في الواجهات المركبة من الألواح الحجرية والآجر الحديث، تؤثر الدقة الهندسية للمشبك مباشرة على نظافة الفواصل واستقامة الأسطح. مشابك اسكوبان الخطية ومشابك Z تحافظ على جمالية التصميم المعماري بدقة تامة.',
    },
  },
  {
    id: 'eng-hashemi',
    initials: 'ره',
    accent: 'amber',
    name: {
      fa: 'مهندس رضا هاشمی‌نژاد',
      en: 'Eng. Reza Hasheminejad',
      ar: 'المهندس رضا هاشمي نجاد',
    },
    role: {
      fa: 'مدیر پروژه نمای برج و سازه‌های بلندمرتبه',
      en: 'High-Rise Facade Project Director',
      ar: 'مدير مشاريع واجهات الأبراج الشاهقة',
    },
    project: {
      fa: 'برج‌های دوقلوی آفتاب • کرج و قم',
      en: 'Aftab Twin Towers • Karaj & Qom',
      ar: 'أبراج آفتاب التوأم • كرج وقم',
    },
    sealLabel: {
      fa: 'تأیید عملکرد در ارتفاع',
      en: 'High-Rise Performance Approved',
      ar: 'معتمد للأداء في الارتفاعات الشاهقة',
    },
    quote: {
      fa: 'برای اجرای بیش از ۱۲٬۰۰۰ مترمربع نمای سنگی در ارتفاع، ثبات کیفیت در تیراژ بالا حیاتی بود. کارگاه اسکوپان تمامی محموله‌ها را با متریال یکدست، بسته‌بندی دقیق و طبق زمان‌بندی کارگاه بدون حتی یک روز تأخیر تحویل داد.',
      en: 'For over 12,000 sqm of high-rise stone cladding, batch-to-batch consistency was critical. ESCOOPAN delivered every single shipment directly from their Arak plant with identical metallurgical quality and zero schedule delays.',
      ar: 'لتنفيذ أكثر من ١٢٬٠٠٠ متر مربع من واجهات الحجر في الأبراج، كان ثبات الجودة في الكميات الكبيرة أمراً حاسماً. التزم مصنع اسكوبان بتوريد جميع الشحنات بجودة موحدة وفي الموعد المحدد دون أي تأخير.',
    },
  },
  {
    id: 'eng-bahrami',
    initials: 'مب',
    accent: 'cyan',
    name: {
      fa: 'مهندس مسعود بهرامی',
      en: 'Eng. Masoud Bahrami',
      ar: 'المهندس مسعود بهرامي',
    },
    role: {
      fa: 'سرپرست اجرای نمای خشک و سرامیک اسلب',
      en: 'Dry Facade & Porcelain Slab Execution Lead',
      ar: 'مشرف تنفيذ الواجهات الجافة وألواح البورسلين',
    },
    project: {
      fa: 'پروژه بیمارستان تخصصی پارس • تبریز',
      en: 'Pars Specialty Medical Center • Tabriz',
      ar: 'مشروع مستشفى بارس التخصصي • تبريز',
    },
    sealLabel: {
      fa: 'تأییدیه اجرایی پیمانکاران نما',
      en: 'Master Contractor Endorsed',
      ar: 'توصية كبار مقاولي الواجهات',
    },
    quote: {
      fa: 'مهار سرامیک‌های پرسلان ابعاد بزرگ به اسکوپ تخت با سطح قفل‌شوندگی بالا نیاز دارد. اسکوپ تخت و چسب یک‌دو‌سه اختصاصی اسکوپان سرعت نصب اکیپ‌های اجرایی ما را افزایش داد و در تست کشش میدانی نمره کامل گرفت.',
      en: 'Large-format porcelain slabs demand flat clamps with superior mechanical grip. ESCOOPAN perforated flat clamps paired with their industrial 123 adhesive accelerated our installation crews and passed every on-site pull-out test.',
      ar: 'يتطلب تثبيت ألواح البورسلين الكبيرة مشابك مسطحة بقوة تماسك عالية. ساهمت مشابك اسكوبان المسطحة ولاصق ١٢٣ الصناعي في تسريع عمل فرق التنفيذ واجتياز جميع اختبارات السحب الميدانية بنجاح تام.',
    },
  },
];

export const UI_TEXT = {
  documentTitle: {
    fa: 'اسکوپان (ESCOOPAN) | تولیدکننده تخصصی اسکوپ سنگ، آجر و سرامیک',
    en: 'ESCOOPAN | Exclusive Manufacturer of Engineered Facade Clamps',
    ar: 'اسكوبان (ESCOOPAN) | المُصنّع الحصري لمشابك الحجر والآجر والسيراميك',
  },
  brandName: {
    fa: 'اسکوپان',
    en: 'ESCOOPAN',
    ar: 'اسكوبان',
  },
  brandTagline: {
    fa: 'تولیدکننده مستقیم اسکوپ نما • اراک',
    en: 'Exclusive Facade Clamps Factory • Arak',
    ar: 'مصنع مشابك الواجهات الحصري • أراك',
  },
  topBarAnnouncement: {
    fa: '۱۰۰٪ تولید مستقیم و اختصاصی کارگاه شهرک خودرو اراک • ارسال سراسری و آمادگی تأمین پروژه‌های منطقه‌ای',
    en: '100% Exclusive Direct Production in Shahrak-e Khodro, Arak • Nationwide & Regional Project Supply',
    ar: 'إنتاج مباشر وحصري ١٠٠٪ في مصنع مدينة السيارات بأراك • شحن شامل وتوريد للمشاريع الإقليمية',
  },
  whatsappLabel: {
    fa: 'واتساپ',
    en: 'WhatsApp',
    ar: 'واتساب',
  },
  directCallLabel: {
    fa: 'تماس مستقیم',
    en: 'Direct Call',
    ar: 'اتصال مباشر',
  },
  nav: {
    home: { fa: 'صفحه اصلی', en: 'Home', ar: 'الرئيسية' },
    products: { fa: 'محصولات', en: 'Products', ar: 'المنتجات' },
    endorsements: { fa: 'تأییدیه مهندسان', en: 'Endorsements', ar: 'اعتمادات المهندسين' },
    about: { fa: 'درباره اسکوپان', en: 'About ESCOOPAN', ar: 'عن اسكوبان' },
    contact: { fa: 'تماس با ما', en: 'Contact', ar: 'اتصل بنا' },
    menuAria: { fa: 'باز و بسته کردن منو', en: 'Toggle menu', ar: 'فتح وإغلاق القائمة' },
    langSwitcherAria: { fa: 'انتخاب زبان وب‌سایت', en: 'Select website language', ar: 'اختيار لغة الموقع' },
  },
  hero: {
    badge: {
      fa: 'تولیدکننده مستقیم و اختصاصی • شهرک خودرو اراک',
      en: 'Exclusive Direct Manufacturer • Shahrak-e Khodro, Arak',
      ar: 'المُصنّع المباشر والحصري • مدينة السيارات الصناعية بأراك',
    },
    titleLine1: {
      fa: 'مهندسی مهار ایمن نما',
      en: 'Engineered Facade Anchoring',
      ar: 'هندسة التثبيت الآمن للواجهات',
    },
    titleLine2: {
      fa: 'با اسکوپ‌های اختصاصی اسکوپان',
      en: 'Exclusive ESCOOPAN Clamps',
      ar: 'بمشابك اسكوبان الحصرية',
    },
    description: {
      fa: 'تولیدکننده تخصصی و مستقیم انواع اسکوپ سنگ، آجر و سرامیک و ملزومات اختصاصی اجرای نما. تمامی محصولات ما با برند انحصاری ESCOOPAN، متریال درجه‌یک گالوانیزه و استیل و کنترل کیفی مهندسی برای ایمنی ماندگار ساختمان‌ها تولید می‌شوند.',
      en: 'Direct and exclusive manufacturer of engineered stone, brick, and ceramic facade clamps plus specialized installation accessories. Every ESCOOPAN product is stamped in-house from Grade-A galvanized and 304 stainless steel for permanent architectural safety.',
      ar: 'المُصنّع المباشر والمتخصص لجميع أنواع مشابك الحجر والآجر والسيراميك ومستلزمات تثبيت الواجهات الحصرية. تُنتج كافة منتجات اسكوبان من الفولاذ المجلفن وستانلس ستيل درجة أولى وفق أعلى معايير الأمان المعماري.',
    },
    ctaCatalog: {
      fa: 'مشاهده کاتالوگ محصولات',
      en: 'Explore Product Catalog',
      ar: 'استعراض كتالوج المنتجات',
    },
    ctaContact: {
      fa: 'مشاوره فنی و سفارش مستقیم',
      en: 'Technical Inquiry & Direct Order',
      ar: 'استشارة فنية وطلب مباشر',
    },
    stat1Label: { fa: 'تولید اختصاصی کارخانه', en: 'Exclusive In-House Brand', ar: 'إنتاج حصري مباشر' },
    stat1Value: { fa: '۱۰۰٪ اسکوپان', en: '100% ESCOOPAN', ar: '١٠٠٪ اسكوبان' },
    stat2Label: { fa: 'پایگاه تولیدی', en: 'Production Hub', ar: 'موقع المصنع' },
    stat2Value: { fa: 'شهرک خودرو اراک', en: 'Arak Industrial Plant', ar: 'أراك • مدينة السيارات' },
    stat3Label: { fa: 'پوشش تأمین', en: 'Supply Coverage', ar: 'نطاق التوريد' },
    stat3Value: { fa: 'سراسر ایران و منطقه', en: 'Nationwide & Regional', ar: 'إيران والمشاريع الإقليمية' },
    showcaseTitle: {
      fa: 'نمای سه‌بعدی سیستم مهار سنگ و اسکوپ اختصاصی اسکوپان',
      en: '3D Facade Slab & Exclusive ESCOOPAN Clamp Assembly',
      ar: 'عرض ثلاثي الأبعاد لنظام تثبيت الحجر بمشبك اسكوبان الحصري',
    },
    showcaseTabButterfly: { fa: 'اسکوپ پروانه‌ای', en: 'Butterfly Clamp', ar: 'مشبك الفراشة' },
    showcaseTabZ: { fa: 'اسکوپ Z مهندسی', en: 'Engineered Z-Clamp', ar: 'مشبك Z الهندسي' },
    showcaseTabLinear: { fa: 'اسکوپ خطی آجر', en: 'Linear Brick Clamp', ar: 'المشبك الخطي للآجر' },
    pill1: { fa: 'متریال درجه‌یک', en: 'Grade-A Steel', ar: 'خامات درجة أولى' },
    pill2: { fa: 'مهار ایمن نما', en: 'Safe Facade Lock', ar: 'تثبيت آمن للواجهة' },
    pill3: { fa: 'تولید اختصاصی', en: 'Exclusive Factory', ar: 'إنتاج حصري' },
    layerStone: { fa: 'اسلب سنگ نمای ساختمان', en: 'Architectural Stone Slab', ar: 'لوح حجر الواجهة المعماري' },
    layerClamp: { fa: 'اسکوپ اختصاصی ESCOOPAN', en: 'Exclusive ESCOOPAN Clamp', ar: 'مشبك ESCOOPAN الحصري' },
    layerMortar: { fa: 'بستر ملات و قفل مکانیکی', en: 'Mortar Bed & Mechanical Lock', ar: 'طبقة المونة والقفل الميكانيكي' },
  },
  advantages: {
    eyebrow: {
      fa: 'استاندارد تولید مستقیم اسکوپان',
      en: 'ESCOOPAN Direct Factory Standards',
      ar: 'معايير التصنيع المباشر في اسكوبان',
    },
    title: {
      fa: 'چرا مهندسان و پروژه‌های برتر اسکوپان را انتخاب می‌کنند؟',
      en: 'Why Leading Engineers & Projects Specify ESCOOPAN',
      ar: 'لماذا يختار كبار المهندسين والمشاريع منتجات اسكوبان؟',
    },
    subtitle: {
      fa: 'تمرکز ۱۰۰ درصدی بر تولید اختصاصی، کنترل کیفی ورق و ارسال مستقیم از کارگاه تولیدی اراک بدون هیچ‌گونه واسطه.',
      en: '100% focused on exclusive manufacturing, verified sheet metallurgy, and direct dispatch from our Arak plant with zero intermediaries.',
      ar: 'تركيز كامل بنسبة ١٠٠٪ على الإنتاج الحصري وضبط جودة الصفائح الفولاذية والتوريد المباشر من مصنعنا في أراك.',
    },
    metricsHeading: {
      fa: 'شاخص‌های مهندسی و ظرفیت کارگاه تولیدی',
      en: 'Engineering Standards & Factory Metrics',
      ar: 'المؤشرات الهندسية ومعايير المصنع',
    },
  },
  catalog: {
    eyebrow: {
      fa: 'کاتالوگ محصولات انحصاری ESCOOPAN',
      en: 'Exclusive ESCOOPAN Product Catalog',
      ar: 'كتالوج منتجات ESCOOPAN الحصرية',
    },
    title: {
      fa: 'محصولات تولید اختصاصی اسکوپان',
      en: 'Exclusive ESCOOPAN Product Line',
      ar: 'خط الإنتاج الحصري من اسكوبان',
    },
    subtitle: {
      fa: 'دسته‌بندی‌شده بر اساس نوع مصالح و کاربرد معماری؛ تمامی اقلام منحصراً تحت برند و کنترل کیفیت اسکوپان تولید و عرضه می‌شوند.',
      en: 'Organized by architectural facade application. Every clamp and accessory is manufactured and supplied exclusively under ESCOOPAN quality standards.',
      ar: 'مصنفة حسب نوع المواد والتطبيق المعماري؛ جميع المنتجات تُصنع وتُورد حصرياً تحت علامة وجودة اسكوبان.',
    },
    exclusiveBadge: {
      fa: 'تولید اختصاصی اسکوپان',
      en: 'Exclusive ESCOOPAN',
      ar: 'إنتاج حصري اسكوبان',
    },
    viewSpecsBtn: {
      fa: 'مشاهده مشخصات فنی',
      en: 'View Technical Specs',
      ar: 'عرض المواصفات الفنية',
    },
    productsCountSuffix: {
      fa: 'محصول تخصصی',
      en: 'engineered products',
      ar: 'منتجاً هندسياً',
    },
    tabs: {
      all: { fa: 'همه محصولات', en: 'All Products', ar: 'جميع المنتجات' },
      stone: { fa: 'اسکوپ سنگ نما', en: 'Stone Clamps', ar: 'مشابك حجر الواجهات' },
      brick: { fa: 'اسکوپ آجر نما', en: 'Brick Clamps', ar: 'مشابك الطوب والآجر' },
      ceramic: { fa: 'اسکوپ سرامیک', en: 'Ceramic & Porcelain', ar: 'مشابك السيراميك' },
      accessories: { fa: 'ملزومات اختصاصی اجرا', en: 'Installation Accessories', ar: 'مستلزمات التركيب الحصرية' },
    },
  },
  modal: {
    closeAria: { fa: 'بستن پنجره مشخصات فنی', en: 'Close technical specifications modal', ar: 'إغلاق نافذة المواصفات الفنية' },
    specsTitle: { fa: 'جدول مشخصات فنی و مهندسی', en: 'Technical & Engineering Specifications', ar: 'جدول المواصفات الفنية والهندسية' },
    highlightsTitle: { fa: 'مزایای کلیدی اجرایی', en: 'Key Architectural Advantages', ar: 'أبرز المزايا التنفيذية' },
    compatibleTitle: { fa: 'مصالح و کاربردهای سازگار', en: 'Compatible Facade Materials', ar: 'المواد والتطبيقات المتوافقة' },
    consultationNote: {
      fa: 'برای دریافت کاتالوگ فنی پروژه، برآورد تیراژ و مشاوره مستقیم با واحد فروش کارگاه اسکوپان در تماس باشید.',
      en: 'Contact the ESCOOPAN Arak factory desk directly for project quantity takeoffs, technical datasheets, and dispatch scheduling.',
      ar: 'تواصل مباشرة مع وحدة المبيعات الفنية في مصنع اسكوبان بأراك للحصول على المواصفات وتقدير الكميات للمشاريع.',
    },
    whatsappConsultBtn: {
      fa: 'مشاوره فنی در واتساپ',
      en: 'WhatsApp Technical Desk',
      ar: 'استشارة فنية عبر واتساب',
    },
    callConsultBtn: {
      fa: 'تماس با واحد فروش کارخانه',
      en: 'Call Factory Sales Desk',
      ar: 'اتصال بمبيعات المصنع',
    },
    whatsappPrefillPrefix: {
      fa: 'سلام، برای دریافت مشخصات فنی و سفارش مستقیم محصول «{product}» از کارخانه اسکوپان تماس می‌گیرم.',
      en: 'Hello ESCOOPAN team, I would like technical specs and direct factory inquiry for "{product}".',
      ar: 'مرحباً فريق اسكوبان، أرغب في الحصول على المواصفات الفنية والاستفسار المباشر عن منتج "{product}".',
    },
  },
  endorsements: {
    eyebrow: {
      fa: 'اعتماد جامعه مهندسی و معماری',
      en: 'Trusted by Senior Engineers & Architects',
      ar: 'ثقة نخبة المهندسين والمعماريين',
    },
    title: {
      fa: 'تأییدیه و دیدگاه مهندسان برجسته',
      en: 'Prominent Engineers & Architects Endorsements',
      ar: 'اعتمادات وآراء كبار المهندسين والمعماريين',
    },
    subtitle: {
      fa: 'دیدگاه مهندسان ناظر پایه یک، آرشیتکت‌های طراح نما و مدیران پروژه‌های ساختمانی درباره کیفیت متریال، دقت ابعادی و ایمنی محصولات اختصاصی اسکوپان.',
      en: 'Real-world technical evaluations from Grade-1 supervising engineers, facade architects, and high-rise contractors specifying ESCOOPAN anchoring systems.',
      ar: 'تقييمات هندسية حقيقية من مهندسين مشرفين من الدرجة الأولى ومصممي واجهات ومديري مشاريع حول متانة ودقة منتجات اسكوبان الحصرية.',
    },
  },
  about: {
    eyebrow: {
      fa: 'درباره کارخانه تولیدی اسکوپان',
      en: 'About ESCOOPAN Manufacturing',
      ar: 'عن مصنع اسكوبان للإنتاج الهندسي',
    },
    title: {
      fa: 'تولیدکننده مستقیم و تخصصی سیستم‌های مهار نمای ساختمان در اراک',
      en: 'Direct & Specialized Facade Anchoring Manufacturer in Arak',
      ar: 'المُصنّع المباشر والمتخصص لأنظمة تثبيت واجهات المباني في أراك',
    },
    p1: {
      fa: 'مجموعه صنعتی اسکوپان (ESCOOPAN) به عنوان تولیدکننده مستقیم و انحصاری انواع اسکوپ سنگ، آجر و سرامیک در شهرک خودرو اراک، مأموریت خود را بر ارتقای استاندارد ایمنی نمای ساختمان‌های مدرن و بلندمرتبه بنا نهاده است.',
      en: 'Operating directly from Shahrak-e Khodro Industrial Zone in Arak, ESCOOPAN is an exclusive manufacturer dedicated to precision stone, brick, and porcelain facade clamps engineered for modern and high-rise architecture.',
      ar: 'انطلاقاً من مصنعها في مدينة السيارات الصناعية بأراك، تكرّس شركة اسكوبان (ESCOOPAN) خبرتها للتصنيع المباشر والحصري لمشابك الحجر والآجر والسيراميك وفق أعلى معايير الأمان للعمارة الحديثة.',
    },
    p2: {
      fa: 'تمامی محصولات این مجموعه از طراحی قالب‌های دقیق، انتخاب ورق‌های گالوانیزه گرم و استیل درجه‌یک تا کنترل ابعادی و بسته‌بندی کارگاهی، به صورت ۱۰۰٪ اختصاصی تحت نام اسکوپان تولید می‌شوند تا پیمانکاران، مهندسان ناظر و کارفرمایان با اطمینان کامل پروژه‌های خود را اجرا کنند.',
      en: 'From bespoke stamping dies and certified hot-dip galvanized or 304 stainless steel coils to dimensional inspection and project-ready packaging, every component is produced 100% under the ESCOOPAN mark—giving architects, supervisors, and developers complete peace of mind.',
      ar: 'بدءاً من تصميم القوالب الدقيقة واختيار صفائح الفولاذ المجلفن وستانلس ستيل درجة أولى وحتى الفحص النهائي والتعبئة القياسية، تُصنع جميع القطع حصرياً تحت اسم اسكوبان لضمان راحة بال المهندسين والمقاولين.',
    },
    headOfficeTitle: { fa: 'دفتر مرکزی و فروش', en: 'Head Office & Sales', ar: 'المكتب الرئيسي والمبيعات' },
    headOfficeAddress: {
      fa: 'اراک، خیابان نوید، چسبیده به مسجد',
      en: 'Navid St., Adjacent to the Mosque, Arak, Iran',
      ar: 'أراك، شارع نويد، بجوار المسجد',
    },
    workshopTitle: { fa: 'کارگاه تولیدی اختصاصی', en: 'Exclusive Manufacturing Plant', ar: 'المصنع وورشة الإنتاج الحصرية' },
    workshopAddress: {
      fa: 'اراک، شهرک خودرو',
      en: 'Shahrak-e Khodro Industrial Zone, Arak, Iran',
      ar: 'أراك، مدينة السيارات الصناعية',
    },
    shippingTitle: { fa: 'ارسال سراسری و منطقه‌ای', en: 'Nationwide & Regional Dispatch', ar: 'الشحن الشامل والتوريد الإقليمي' },
    shippingAddress: {
      fa: 'ارسال سریع به اراک، تمامی شهرهای ایران و آمادگی تأمین پروژه‌های منطقه‌ای',
      en: 'Express dispatch across Arak, all Iranian cities, and export-ready regional projects',
      ar: 'شحن سريع إلى أراك وجميع مدن إيران وجاهزية كاملة لتوريد المشاريع الإقليمية',
    },
  },
  contact: {
    eyebrow: {
      fa: 'ارتباط مستقیم با واحد فروش و فنی اسکوپان',
      en: 'Direct Factory & Technical Inquiry',
      ar: 'تواصل مباشر مع المبيعات والدعم الفني',
    },
    title: {
      fa: 'تماس با اسکوپان و ثبت پیام پروژه',
      en: 'Contact ESCOOPAN & Send Your Project Message',
      ar: 'تواصل مع اسكوبان وأرسل تفاصيل مشروعك',
    },
    subtitle: {
      fa: 'برای مشاوره مهندسی انتخاب اسکوپ، هماهنگی بازدید کارگاه تولیدی در اراک یا ثبت سفارش مستقیم کارخانه، از طریق فرم زیر یا راه‌های ارتباطی مستقیم با ما در ارتباط باشید.',
      en: 'Reach our Arak head office and factory engineers directly for technical guidance, bulk supply planning, or regional export coordination.',
      ar: 'تواصل مع مهندسي المبيعات في أراك للاستشارات الفنية أو تنسيق التوريد المباشر للمشاريع والتصدير الإقليمي.',
    },
    infoCardTitle: { fa: 'اطلاعات تماس مستقیم', en: 'Direct Contact Channels', ar: 'قنوات التواصل المباشر' },
    workingHoursLabel: { fa: 'ساعات پاسخگویی', en: 'Working Hours', ar: 'ساعات العمل' },
    workingHoursValue: {
      fa: 'شنبه تا پنجشنبه • ۸:۰۰ الی ۱۸:۰۰',
      en: 'Sat – Thu • 08:00 – 18:00 (IRST)',
      ar: 'السبت إلى الخميس • ٨:٠٠ صباحاً – ٦:٠٠ مساءً',
    },
    phoneLabel: { fa: 'تلفن دفتر مرکزی', en: 'Head Office Phone', ar: 'هاتف المكتب الرئيسي' },
    mobileLabel: { fa: 'خط مستقیم فروش و واتساپ', en: 'Direct Sales & WhatsApp', ar: 'خط المبيعات المباشر وواتساب' },
    telegramLabel: { fa: 'تلگرام اسکوپان', en: 'ESCOOPAN Telegram', ar: 'تيليجرام اسكوبان' },
    formTitle: { fa: 'ارسال پیام مستقیم به تیم فنی', en: 'Send a Direct Message', ar: 'أرسل رسالة مباشرة للفريق الفني' },
    fieldName: { fa: 'نام و نام خانوادگی', en: 'Full Name', ar: 'الاسم الكامل' },
    fieldNamePlaceholder: {
      fa: 'مثلاً: مهندس علی رضایی',
      en: 'e.g., Eng. Ali Rezaei',
      ar: 'مثال: المهندس علي رضائي',
    },
    fieldPhone: { fa: 'شماره تماس', en: 'Phone Number', ar: 'رقم الهاتف' },
    fieldPhonePlaceholder: {
      fa: '۰۹۱۲۳۴۵۶۷۸۹',
      en: '+98 912 345 6789',
      ar: '٠٩١٢٣٤٥٦٧٨٩',
    },
    fieldCity: { fa: 'شهر / پروژه', en: 'City / Project', ar: 'المدينة / المشروع' },
    fieldCityPlaceholder: {
      fa: 'مثلاً: تهران — پروژه تجاری اطلس',
      en: 'e.g., Tehran — Atlas Commercial Tower',
      ar: 'مثال: أراك — مشروع برج أطلس',
    },
    fieldMessage: { fa: 'پیام شما', en: 'Your Message', ar: 'رسالتك' },
    fieldMessagePlaceholder: {
      fa: 'نوع مصالح نما (سنگ، آجر، سرامیک)، متراژ تقریبی یا پرسش فنی خود را بنویسید...',
      en: 'Describe your facade material (stone, brick, porcelain), approximate area, or technical inquiry...',
      ar: 'اذكر نوع واجهة المبنى (حجر، آجر، سيراميك) أو المساحة التقريبية أو استفسارك الفني...',
    },
    submitBtn: { fa: 'ارسال پیام', en: 'Send Message', ar: 'إرسال الرسالة' },
    errorRequired: {
      fa: 'لطفاً نام، شماره تماس معتبر و متن پیام خود را تکمیل کنید.',
      en: 'Please enter your name, a valid phone number, and your message.',
      ar: 'يرجى إدخال الاسم ورقم هاتف صحيح ونص الرسالة.',
    },
    errorPhone: {
      fa: 'شماره تماس واردشده معتبر نیست. لطفاً حداقل ۱۰ رقم معتبر وارد کنید.',
      en: 'Invalid phone number. Please enter at least 10 valid digits.',
      ar: 'رقم الهاتف غير صالح. يرجى إدخال ١٠ أرقام صحيحة على الأقل.',
    },
    errorNotConfigured: {
      fa: 'این فرم نمایشی است و پیام شما ارسال نشد. لطفاً از راه‌های تماس مستقیم استفاده کنید.',
      en: 'This is a demo form; your message was not sent. Please use the direct contact options.',
      ar: 'هذا نموذج تجريبي؛ لم تُرسل رسالتك. يرجى استخدام وسائل الاتصال المباشر.',
    },
    formDemoNotice: {
      fa: 'فرم نمایشی است؛ پیام‌ها در این صفحه ارسال یا ذخیره نمی‌شوند.',
      en: 'Demo form: messages are not sent or stored from this page.',
      ar: 'نموذج تجريبي: لا يتم إرسال الرسائل أو حفظها من هذه الصفحة.',
    },
    successTitle: {
      fa: 'پیام شما با موفقیت ثبت شد',
      en: 'Message Received Successfully',
      ar: 'تم إرسال رسالتك بنجاح',
    },
    successBody: {
      fa: 'کارشناسان فنی اسکوپان در کوتاه‌ترین زمان با شما تماس خواهند گرفت.',
      en: 'Our ESCOOPAN engineering and sales specialists will contact you shortly.',
      ar: 'سيتواصل معك فريق المبيعات والدعم الفني في اسكوبان في أقرب وقت ممكن.',
    },
    toastSuccess: {
      fa: 'پیام شما با موفقیت برای واحد فروش اسکوپان ارسال شد.',
      en: 'Your message has been sent to the ESCOOPAN sales desk.',
      ar: 'تم إرسال رسالتك بنجاح إلى فريق مبيعات اسكوبان.',
    },
  },
  footer: {
    description: {
      fa: 'تولیدکننده مستقیم و انحصاری انواع اسکوپ سنگ، آجر، سرامیک و ملزومات اختصاصی اجرای نما در کارگاه شهرک خودرو اراک.',
      en: 'Exclusive direct manufacturer of engineered stone, brick, and porcelain facade clamps and installation accessories in Shahrak-e Khodro, Arak.',
      ar: 'المُصنّع المباشر والحصري لجميع أنواع مشابك الحجر والآجر والسيراميك ومستلزمات تثبيت الواجهات في أراك.',
    },
    quickLinksTitle: { fa: 'دسترسی سریع', en: 'Quick Links', ar: 'روابط سريعة' },
    locationsTitle: { fa: 'نشانی و کارگاه تولیدی', en: 'Locations & Factory', ar: 'العناوين والمصنع' },
    copyright: {
      fa: '© ۱۴۰۵ / 2026 ESCOOPAN (اسکوپان) — تمامی حقوق برای مجموعه تولیدی اسکوپان محفوظ است.',
      en: '© 2026 / 1405 ESCOOPAN — All rights reserved. Exclusive Facade Clamps Manufacturer.',
      ar: '© ١٤٠٥ / 2026 ESCOOPAN (اسكوبان) — جميع الحقوق محفوظة لمصنع اسكوبان.',
    },
  },
} as const;

export function t(entry: LocalizedText, lang: Lang): string {
  return entry[lang];
}
