export type Lang = 'fa' | 'en' | 'ar';

export interface LocalizedText {
  fa: string;
  en: string;
  ar: string;
}

export interface EndorsementItem {
  id: string;
  initials: string;
  avatarUrl?: string;
  accent: 'amber' | 'cyan';
  name: LocalizedText;
  role: LocalizedText;
  project: LocalizedText;
  sealLabel: LocalizedText;
  quote: LocalizedText;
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
  phoneHref: '+989134277972',
  phoneDisplay: {
    fa: '+98 913 427 7972',
    en: '+98 913 427 7972',
    ar: '+98 913 427 7972',
  } as LocalizedText,
  whatsappNumber: '989134277972',
  telegramHandle: 'escoopan_factory',
};

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'factory-manufacturer',
    title: {
      fa: 'تولید تخصصی در کارخانه اسکوپان',
      en: 'Specialized Factory Manufacturing',
      ar: 'تصنيع متخصص في مصنع اسكوبان',
    },
    description: {
      fa: 'تمامی اسکوپ‌ها و قطعات مهار نمای اسکوپان در خط تولید تخصصی کارخانه شهرک صنعتی حاجی‌آباد اراک تحت کنترل کیفی پیوسته تولید و بسته‌بندی می‌شوند.',
      en: 'Every ESCOOPAN facade clamp is engineered, stamped, and quality-inspected on our dedicated line in Hajiabad Industrial Town, Arak.',
      ar: 'يتم تصنيع وفحص جميع مشابك اسكوبان في خط الإنتاج المتخصص بمصنع المدينة الصناعية حاجي آباد بأراك تحت رقابة جودة مستمرة.',
    },
    highlight: {
      fa: 'تولید کارخانه',
      en: 'Factory Supply',
      ar: 'إنتاج المصنع',
    },
  },
  {
    id: 'engineering-precision',
    title: {
      fa: 'دقت ابعادی و ورق گالوانیزه درجه‌یک',
      en: 'Dimensional Precision & Galvanized Sheet',
      ar: 'دقة أبعاد فائقة وصاج مجلفن درجة أولى',
    },
    description: {
      fa: 'استفاده از ورق گالوانیزه درجه‌یک با پوشش روی استاندارد، لبه‌های ایمن بدون پلیسه و ضخامت واقعی برای قفل مکانیکی پایدار در نما.',
      en: 'Precision-punched Grade-A galvanized sheet with burr-free edges and verified gauge thickness for reliable mechanical facade interlocking.',
      ar: 'استخدام صاج مجلفن درجة أولى بطلاء زنك معياري وحواف ناعمة خالية من الزوائد وسماكة حقيقية لضمان تثبيت ميكانيكي آمن.',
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
      fa: 'از اسکوپ سنگ، آجر و سرامیک تا بکسل اسکوپ و چسب یک‌دو‌سه اسکوپان؛ همگی با ارسال منظم به سراسر ایران و بسته‌بندی استاندارد صادراتی.',
      en: 'From stone, brick, and ceramic clamps to tie wire ropes and industrial 123 adhesive—dispatched rapidly nationwide and ready for regional export.',
      ar: 'من مشابك الحجر والآجر والسيراميك إلى كابلات الربط ولاصق ١٢٣ الصناعي من اسكوبان؛ بشحن منتظم لكافة المدن وتعبئة جاهزة للتصدير.',
    },
    highlight: {
      fa: 'پشتیبانی ساختمانی',
      en: 'Builder-Scale Capacity',
      ar: 'قدرة توريد واسعة',
    },
  },
];

export const ENDORSEMENTS: EndorsementItem[] = [
  {
    id: 'craft-moradi',
    initials: 'ام',
    avatarUrl: '',
    accent: 'amber',
    name: {
      fa: 'استاد آرش مرادی',
      en: 'Master Arash Moradi',
      ar: 'الفني آرش مرادي',
    },
    role: {
      fa: 'استادکار ارشد اجرای نمای سنگی',
      en: 'Senior Stone Facade Master Craftsman',
      ar: 'فني أول تنفيذ واجهات الحجر',
    },
    project: {
      fa: 'مجتمع تجاری و اداری سپهر • تهران',
      en: 'Sepehr Commercial & Office Complex • Tehran',
      ar: 'مجمع سبهير التجاري والإداري • طهران',
    },
    sealLabel: {
      fa: 'تأییدیه استادکار نما',
      en: 'Master Craftsman Verified',
      ar: 'اعتماد فني الواجهات',
    },
    quote: {
      fa: 'در اجرای نمای تراورتن و گرانیت، یکنواختی ضخامت ورق گالوانیزه اسکوپ‌های اسکوپان کاملاً متمایز است. نشست دقیق زبانه در شیار سنگ و لبه‌های بدون پلیسه، سرعت و ایمنی کار تیم ما را بالا برده است.',
      en: 'In travertine and granite facade installation, the consistent galvanized sheet thickness of ESCOOPAN clamps truly stands out. Clean kerf seating and burr-free edges make our crew faster and safer.',
      ar: 'في تنفيذ واجهات الترافرتين والجرانيت، يتميز الصاج المجلفن لمشابك اسكوبان بسماكة متجانسة وحواف ناعمة. الاستقرار الدقيق في شق الحجر يرفع سرعة وأمان عمل فريقنا.',
    },
  },
  {
    id: 'craft-karimi',
    initials: 'حک',
    avatarUrl: '',
    accent: 'cyan',
    name: {
      fa: 'استاد حمید کریمی',
      en: 'Master Hamid Karimi',
      ar: 'الفني حميد كريمي',
    },
    role: {
      fa: 'سرپرست اجرای نمای آجری مدرن و سنتی',
      en: 'Modern & Classic Brick Facade Lead',
      ar: 'مشرف تنفيذ واجهات الآجر الحديثة والكلاسيكية',
    },
    project: {
      fa: 'مجموعه مسکونی نارون • اراک و اصفهان',
      en: 'Narvan Residential Complex • Arak & Isfahan',
      ar: 'مجمع نارون السكني • أراك وأصفهان',
    },
    sealLabel: {
      fa: 'توصیه استادکار آجرنما',
      en: 'Brick Facade Lead Pick',
      ar: 'توصية خبير واجهات الآجر',
    },
    quote: {
      fa: 'در نماهای ترکیبی سنگ و آجر، دقت هندسی اسکوپ به‌طور کامل روی بندکشی تمیز و هم‌ترازی سطوح اثر می‌گذارد. اسکوپ خطی آجر و اسکوپ Z اسکوپان بدون کوچک‌ترین مزاحمت اجرایی، ظرافت کار را حفظ می‌کنند.',
      en: 'In hybrid stone and brick facades, clamp geometry directly affects crisp mortar joints and surface alignment. ESCOOPAN linear brick and Z-clamps install cleanly without disrupting the finish.',
      ar: 'في الواجهات المركبة من الحجر والآجر، تؤثر الدقة الهندسية للمشبك على نظافة الفواصل واستقامة الأسطح. مشابك اسكوبان الخطية ومشابك Z تحافظ على جودة التشطيب بدقة تامة.',
    },
  },
  {
    id: 'craft-hashemi',
    initials: 'ره',
    avatarUrl: '',
    accent: 'amber',
    name: {
      fa: 'استاد رضا هاشمی‌نژاد',
      en: 'Master Reza Hasheminejad',
      ar: 'الفني رضا هاشمي نجاد',
    },
    role: {
      fa: 'مسئول اجرایی نمای برج و سازه‌های بلندمرتبه',
      en: 'High-Rise Stone Cladding Execution Lead',
      ar: 'مسؤول تنفيذ واجهات الأبراج الشاهقة',
    },
    project: {
      fa: 'برج‌های دوقلوی آفتاب • کرج و قم',
      en: 'Aftab Twin Towers • Karaj & Qom',
      ar: 'أبراج آفتاب التوأم • كرج وقم',
    },
    sealLabel: {
      fa: 'تأیید عملکرد در ارتفاع',
      en: 'High-Rise Performance Approved',
      ar: 'معتمد للأداء في الارتفاعات',
    },
    quote: {
      fa: 'برای اجرای بیش از ۱۲٬۰۰۰ مترمربع نمای سنگی در ارتفاع، ثبات کیفیت در تیراژ بالا حیاتی بود. کارخانه اسکوپان تمامی سفارش‌ها را با ورق گالوانیزه یکدست، بسته‌بندی دقیق و طبق زمان‌بندی تحویل داد.',
      en: 'For over 12,000 sqm of high-rise stone cladding, batch-to-batch consistency was critical. ESCOOPAN delivered every shipment from their Arak factory with uniform galvanized sheet quality and zero delays.',
      ar: 'لتنفيذ أكثر من ١٢٬٠٠٠ متر مربع من واجهات الحجر في الأبراج، كان ثبات الجودة أمراً حاسماً. التزم مصنع اسكوبان بتوريد جميع الشحنات بصاج مجلفن متجانس وفي الموعد المحدد.',
    },
  },
  {
    id: 'craft-bahrami',
    initials: 'مب',
    avatarUrl: '',
    accent: 'cyan',
    name: {
      fa: 'استاد مسعود بهرامی',
      en: 'Master Masoud Bahrami',
      ar: 'الفني مسعود بهرامي',
    },
    role: {
      fa: 'استادکار تخصصی اجرای نمای سرامیک',
      en: 'Specialist Ceramic Facade Craftsman',
      ar: 'فني متخصص في تنفيذ واجهات السيراميك',
    },
    project: {
      fa: 'مرکز تخصصی پارس • تبریز',
      en: 'Pars Specialty Medical Center • Tabriz',
      ar: 'مركز بارس الطبي التخصصي • تبريز',
    },
    sealLabel: {
      fa: 'تأییدیه اجرایی سرامیک‌کاران',
      en: 'Ceramic Installer Endorsed',
      ar: 'توصية فنيي السيراميك',
    },
    quote: {
      fa: 'مهار سرامیک‌های پرسلانی ابعاد بزرگ به اسکوپ تخت با سطح قفل‌شوندگی بالا نیاز دارد. اسکوپ تخت و چسب یک‌دو‌سه اسکوپان سرعت نصب اکیپ اجرایی ما را افزایش داد و در تست کشش میدانی عالی عمل کرد.',
      en: 'Securing large porcelain facade tiles requires flat clamps with strong mechanical grip. ESCOOPAN perforated flat clamps paired with 123 adhesive sped up installation and excelled in site pull tests.',
      ar: 'يتطلب تثبيت سيراميك البورسلين الكبير مشابك مسطحة بقوة تماسك عالية. ساهمت مشابك اسكوبان المسطحة ولاصق ١٢٣ في تسريع عمل فريقنا وتحقيق أداء ممتاز في اختبارات السحب.',
    },
  },
];

export const UI_TEXT = {
  documentTitle: {
    fa: 'اسکوپان | کارخانه تولید تخصصی اسکوپ سنگ، آجر و سرامیک گالوانیزه در اراک',
    en: 'ESCOOPAN | Galvanized Stone, Brick & Ceramic Facade Clamps Factory in Arak',
    ar: 'اسكوبان | مصنع إنتاج مشابك الحجر والآجر والسيراميك المجلفن في أراك',
  },
  brandName: {
    fa: 'اسکوپان',
    en: 'ESCOOPAN',
    ar: 'اسكوبان',
  },
  brandTagline: {
    fa: 'کارخانه تولید تخصصی اسکوپ نما • اراک',
    en: 'Specialized Facade Clamps Factory • Arak',
    ar: 'مصنع مشابك الواجهات المتخصص • أراك',
  },
  topBarAnnouncement: {
    fa: 'تولید تخصصی کارخانه شهرک صنعتی حاجی‌آباد اراک • ارسال سراسری و آمادگی تأمین منطقه‌ای',
    en: 'Specialized Production in Hajiabad Industrial Town, Arak • Nationwide & Regional Supply',
    ar: 'إنتاج متخصص في المدينة الصناعية حاجي آباد بأراك • شحن شامل وتوريد إقليمي',
  },
  whatsappLabel: {
    fa: 'واتساپ',
    en: 'WhatsApp',
    ar: 'واتساب',
  },
  directCallLabel: {
    fa: 'شماره تماس',
    en: 'Contact Us',
    ar: 'اتصال',
  },
  nav: {
    home: { fa: 'صفحه اصلی', en: 'Home', ar: 'الرئيسية' },
    products: { fa: 'محصولات', en: 'Products', ar: 'المنتجات' },
    endorsements: { fa: 'تأییدیه استادکاران', en: 'Endorsements', ar: 'شهادات الفنيين' },
    about: { fa: 'درباره اسکوپان', en: 'About ESCOOPAN', ar: 'عن اسكوبان' },
    contact: { fa: 'تماس با ما', en: 'Contact', ar: 'اتصل بنا' },
    menuAria: { fa: 'باز و بسته کردن منو', en: 'Toggle menu', ar: 'فتح وإغلاق القائمة' },
    langSwitcherAria: { fa: 'انتخاب زبان وب‌سایت', en: 'Select website language', ar: 'اختيار لغة الموقع' },
  },
  hero: {
    badge: {
      fa: 'تولیدکننده تخصصی • شهرک صنعتی حاجی‌آباد اراک',
      en: 'Specialized Manufacturer • Hajiabad Industrial Town, Arak',
      ar: 'مُصنّع متخصص • المدينة الصناعية حاجي آباد، أراك',
    },
    titleLine1: {
      fa: 'مهندسی مهار ایمن نما',
      en: 'Engineered Facade Anchoring',
      ar: 'هندسة التثبيت الآمن للواجهات',
    },
    titleLine2: {
      fa: 'با اسکوپ‌های اسکوپان',
      en: 'with ESCOOPAN Clamps',
      ar: 'بمشابك اسكوبان',
    },
    description: {
      fa: 'تولیدکننده تخصصی انواع اسکوپ سنگ، آجر، سرامیک و ملزومات اجرای نما. تمامی محصولات کارخانه اسکوپان با برند ESCOOPAN، ورق گالوانیزه درجه‌یک و کنترل کیفی مهندسی برای ایمنی ماندگار ساختمان‌ها تولید می‌شوند.',
      en: 'Specialized manufacturer of stone, brick, and ceramic facade clamps plus installation accessories. Every ESCOOPAN factory product is made from Grade-A galvanized sheet under engineered quality control for lasting building safety.',
      ar: 'مُصنّع متخصص لمشابك الحجر والآجر والسيراميك ومستلزمات تنفيذ الواجهات. تُنتج كافة منتجات مصنع اسكوبان تحت علامة ESCOOPAN من صاج مجلفن درجة أولى وبإشراف هندسي دقيق لضمان أمان المباني.',
    },
    ctaCatalog: {
      fa: 'مشاهده کاتالوگ محصولات',
      en: 'Explore Product Catalog',
      ar: 'استعراض كتالوج المنتجات',
    },
    ctaContact: {
      fa: 'مشاوره فنی و سفارش',
      en: 'Technical Inquiry & Order',
      ar: 'استشارة فنية وطلب',
    },
    stat1Label: { fa: 'تولید کارخانه', en: 'Factory Production', ar: 'إنتاج المصنع' },
    stat1Value: { fa: '۱۰۰٪ اسکوپان', en: '100% ESCOOPAN', ar: '١٠٠٪ اسكوبان' },
    stat2Label: { fa: 'محل کارخانه', en: 'Factory Location', ar: 'موقع المصنع' },
    stat2Value: { fa: 'شهرک صنعتی حاجی‌آباد اراک', en: 'Hajiabad Industrial Town, Arak', ar: 'حاجي آباد، أراك' },
    stat3Label: { fa: 'پوشش تأمین', en: 'Supply Coverage', ar: 'نطاق التوريد' },
    stat3Value: { fa: 'سراسر ایران و منطقه', en: 'Nationwide & Regional', ar: 'إيران والمنطقة' },
    showcaseTitle: {
      fa: 'نمای سه‌بعدی اسکوپ سنگ، آجر و سرامیک اسکوپان',
      en: '3D Facade Stone, Brick & Ceramic Clamp Assembly',
      ar: 'عرض ثلاثي الأبعاد لمشابك الحجر والآجر والسيراميك اسكوبان',
    },
    showcaseTabButterfly: { fa: 'اسکوپ همه‌کاره', en: 'All-Purpose Clamp', ar: 'مشبك متعدد الاستخدامات' },
    showcaseTabZ: { fa: 'اسکوپ Z مهندسی', en: 'Engineered Z-Clamp', ar: 'مشبك Z الهندسي' },
    showcaseTabLinear: { fa: 'اسکوپ خطی آجر', en: 'Linear Brick Clamp', ar: 'المشبك الخطي للآجر' },
    pill1: { fa: 'ورق گالوانیزه', en: 'Galvanized Sheet', ar: 'صاج مجلفن' },
    pill2: { fa: 'مهار ایمن نما', en: 'Safe Facade Lock', ar: 'تثبيت آمن للواجهة' },
    pill3: { fa: 'تولید کارخانه', en: 'Factory Made', ar: 'إنتاج المصنع' },
    layerStone: { fa: 'اسکوپ سنگ', en: 'Stone Clamp', ar: 'مشبك الحجر' },
    layerBrick: { fa: 'اسکوپ آجر', en: 'Brick Clamp', ar: 'مشبك الآجر' },
    layerCeramic: { fa: 'اسکوپ سرامیک', en: 'Ceramic Clamp', ar: 'مشبك السيراميك' },
    product3dBadge: { fa: '۳ بعدی', en: '3D', ar: 'ثلاثي الأبعاد' },
  },
  advantages: {
    eyebrow: {
      fa: 'استاندارد تولید کارخانه اسکوپان',
      en: 'ESCOOPAN Factory Standards',
      ar: 'معايير التصنيع في مصنع اسكوبان',
    },
    title: {
      fa: 'چرا مهندسان و سازندگان برتر اسکوپان را انتخاب می‌کنند؟',
      en: 'Why Leading Engineers & Builders Choose ESCOOPAN',
      ar: 'لماذا يختار كبار المهندسين والبناة منتجات اسكوبان؟',
    },
    subtitle: {
      fa: 'تمرکز ۱۰۰ درصدی بر تولید تخصصی، کنترل کیفی ورق گالوانیزه و ارسال سریع از کارخانه اسکوپان در شهرک صنعتی حاجی‌آباد اراک.',
      en: '100% focused on specialized manufacturing, verified galvanized sheet quality, and fast dispatch from our Hajiabad Industrial Town factory in Arak.',
      ar: 'تركيز كامل على التصنيع المتخصص وجودة الصاج المجلفن والشحن السريع من مصنع اسكوبان في المدينة الصناعية حاجي آباد بأراك.',
    },
  },
  catalog: {
    eyebrow: {
      fa: 'کاتالوگ محصولات ESCOOPAN',
      en: 'ESCOOPAN Product Catalog',
      ar: 'كتالوج منتجات ESCOOPAN',
    },
    title: {
      fa: 'اسکوپ‌های اختصاصی اسکوپان',
      en: 'Exclusive ESCOOPAN Clamps',
      ar: 'مشابك اسكوبان الحصرية',
    },
    subtitle: {
      fa: 'مرجع تخصصی خرید اسکوپ گالوانیزه سنگ نما، اسکوپ آجر نما، اسکوپ سرامیک و ملزومات اجرا؛ همگی تولید و عرضه کارخانه اسکوپان.',
      en: 'Your specialized catalog for galvanized stone clamps, brick clamps, ceramic clamps, and installation accessories from the ESCOOPAN factory.',
      ar: 'دليلك المتخصص لمشابك الحجر والآجر والسيراميك المصنوعة من صاج مجلفن ومستلزمات التركيب من مصنع اسكوبان.',
    },
    exclusiveBadge: {
      fa: 'تولید کارخانه اسکوپان',
      en: 'ESCOOPAN Factory',
      ar: 'مصنع اسكوبان',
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
      ceramic: { fa: 'اسکوپ سرامیک', en: 'Ceramic Clamps', ar: 'مشابك السيراميك' },
      accessories: { fa: 'ملزومات اجرا', en: 'Installation Accessories', ar: 'مستلزمات التركيب' },
    },
  },
  modal: {
    closeAria: { fa: 'بستن پنجره مشخصات فنی', en: 'Close technical specifications modal', ar: 'إغلاق نافذة المواصفات الفنية' },
    specsTitle: { fa: 'جدول مشخصات فنی و مهندسی', en: 'Technical & Engineering Specifications', ar: 'جدول المواصفات الفنية والهندسية' },
    highlightsTitle: { fa: 'مزایای کلیدی اجرایی', en: 'Key Installation Advantages', ar: 'أبرز المزايا التنفيذية' },
    compatibleTitle: { fa: 'مصالح و کاربردهای سازگار', en: 'Compatible Facade Materials', ar: 'المواد والتطبيقات المتوافقة' },
    consultationNote: {
      fa: 'برای دریافت اطلاعات فنی و مشاوره درباره هماهنگی ارسال، با واحد فروش کارخانه اسکوپان در تماس باشید.',
      en: 'Contact the ESCOOPAN Arak factory sales desk for technical guidance and dispatch coordination.',
      ar: 'تواصل مع وحدة المبيعات في مصنع اسكوبان بأراك للاستشارات الفنية وتنسيق الشحن.',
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
      fa: 'سلام، برای دریافت اطلاعات فنی و هماهنگی ارسال محصول «{product}» از کارخانه اسکوپان پیام می‌دهم.',
      en: 'Hello ESCOOPAN team, I would like technical guidance and dispatch coordination for "{product}".',
      ar: 'مرحباً فريق اسكوبان، أود الاستفسار الفني وتنسيق شحن منتج "{product}".',
    },
  },
  endorsements: {
    eyebrow: {
      fa: 'اعتماد استادکاران و مجریان نما',
      en: 'Trusted by Master Facade Craftsmen',
      ar: 'ثقة نخبة فنيي ومقاولي الواجهات',
    },
    title: {
      fa: 'تأییدیه و دیدگاه استادکاران برجسته',
      en: 'Endorsements from Master Craftsmen',
      ar: 'شهادات وآراء كبار الفنيين',
    },
    subtitle: {
      fa: 'دیدگاه استادکاران ارشد اجرای نمای سنگ، آجر و سرامیک درباره کیفیت ورق گالوانیزه، دقت ابعادی و سرعت نصب اسکوپ‌های اسکوپان.',
      en: 'Real-world feedback from master stone, brick, and ceramic facade craftsmen on ESCOOPAN galvanized sheet quality, precision, and install speed.',
      ar: 'آراء وتجارب كبار فنيي واجهات الحجر والآجر والسيراميك حول جودة الصاج المجلفن ودقة الأبعاد وسرعة تركيب مشابك اسكوبان.',
    },
  },
  about: {
    eyebrow: {
      fa: 'درباره کارخانه اسکوپان',
      en: 'About ESCOOPAN Factory',
      ar: 'عن مصنع اسكوبان',
    },
    title: {
      fa: 'تولیدکننده تخصصی سیستم‌های مهار نمای ساختمان در اراک',
      en: 'Specialized Facade Anchoring Manufacturer in Arak',
      ar: 'المُصنّع المتخصص لأنظمة تثبيت واجهات المباني في أراك',
    },
    p1: {
      fa: 'کارخانه اسکوپان (ESCOOPAN) به عنوان تولیدکننده تخصصی انواع اسکوپ سنگ، آجر و سرامیک در شهرک صنعتی حاجی‌آباد اراک، فعالیت خود را بر ارتقای استاندارد ایمنی نمای ساختمان‌های مدرن و کلاسیک متمرکز کرده است.',
      en: 'Operating from Hajiabad Industrial Town in Arak, ESCOOPAN is a specialized factory dedicated to precision stone, brick, and ceramic facade clamps for modern and classic architecture.',
      ar: 'انطلاقاً من المدينة الصناعية حاجي آباد في أراك، يركز مصنع اسكوبان (ESCOOPAN) على التصنيع المتخصص لمشابك الحجر والآجر والسيراميك للعمارة الحديثة والكلاسيكية.',
    },
    p2: {
      fa: 'تمامی محصولات این مجموعه از طراحی قالب‌های دقیق، انتخاب ورق گالوانیزه درجه‌یک تا کنترل ابعادی و بسته‌بندی کارخانه، تحت برند اسکوپان تولید می‌شوند تا سازندگان، مهندسان و استادکاران با اطمینان کامل پروژه‌های خود را اجرا کنند.',
      en: 'From precision stamping dies and Grade-A galvanized sheet selection to dimensional checks and factory packaging, every item is produced under ESCOOPAN standards for dependable on-site execution.',
      ar: 'بدءاً من تصميم القوالب الدقيقة واختيار الصاج المجلفن درجة أولى وحتى الفحص النهائي وتعبئة المصنع، تُصنع جميع القطع وفق معايير اسكوبان لضمان تنفيذ آمن ومتين.',
    },
    headOfficeTitle: { fa: 'نشانی فروش و هماهنگی', en: 'Sales & Coordination Office', ar: 'عنوان المبيعات والتنسيق' },
    headOfficeAddress: {
      fa: 'اراک، خیابان نوید، جنب حسینیه شهدا',
      en: 'Next to Shohada Hosseiniyeh, Navid St., Arak, Iran',
      ar: 'أراك، شارع نويد، بجانب حسينية الشهداء',
    },
    factoryTitle: { fa: 'محل کارخانه', en: 'Factory Location', ar: 'موقع المصنع' },
    factoryAddress: {
      fa: 'اراک، شهرک صنعتی حاجی‌آباد',
      en: 'Hajiabad Industrial Town, Arak, Iran',
      ar: 'المدينة الصناعية حاجي آباد، أراك، إيران',
    },
    shippingTitle: { fa: 'ارسال سراسری و منطقه‌ای', en: 'Nationwide & Regional Dispatch', ar: 'الشحن الشامل والتوريد الإقليمي' },
    shippingAddress: {
      fa: 'ارسال سریع به اراک، تمامی شهرهای ایران و آمادگی تأمین بازارهای منطقه‌ای',
      en: 'Express dispatch across Arak, all Iranian cities, and export-ready regional markets',
      ar: 'شحن سريع إلى أراك وجميع مدن إيران وجاهزية كاملة لتوريد الأسواق الإقليمية',
    },
  },
  contact: {
    eyebrow: {
      fa: 'ارتباط با واحد فروش کارخانه اسکوپان',
      en: 'ESCOOPAN Factory Sales & Support',
      ar: 'التواصل مع مبيعات مصنع اسكوبان',
    },
    title: {
      fa: 'تماس با اسکوپان و ثبت درخواست',
      en: 'Contact ESCOOPAN & Submit a Ticket',
      ar: 'تواصل مع اسكوبان وإرسال تذكرة',
    },
    subtitle: {
      fa: 'برای مشاوره فنی انتخاب اسکوپ، هماهنگی بازدید کارخانه در شهرک صنعتی حاجی‌آباد اراک یا خرید اسکوپ گالوانیزه، از طریق فرم زیر یا شماره تماس با ما در ارتباط باشید.',
      en: 'Reach our Arak factory team for technical guidance, bulk supply planning, or galvanized clamp orders via the ticket form below or phone.',
      ar: 'تواصل مع فريق مصنع أراك للاستشارات الفنية أو تنسيق التوريد أو طلب المشابك المجلفنة عبر نموذج التذكرة أدناه أو الهاتف.',
    },
    infoCardTitle: { fa: 'اطلاعات تماس', en: 'Contact Information', ar: 'معلومات التواصل' },
    workingHoursLabel: { fa: 'ساعات پاسخگویی', en: 'Working Hours', ar: 'ساعات العمل' },
    workingHoursValue: {
      fa: 'شنبه تا پنجشنبه • ۸:۰۰ الی ۱۸:۰۰',
      en: 'Sat – Thu • 08:00 – 18:00 (IRST)',
      ar: 'السبت إلى الخميس • ٨:٠٠ صباحاً – ٦:٠٠ مساءً',
    },
    phoneLabel: { fa: 'شماره تماس', en: 'Contact Number', ar: 'رقم الهاتف' },
    telegramLabel: { fa: 'تلگرام اسکوپان', en: 'ESCOOPAN Telegram', ar: 'تيليجرام اسكوبان' },
    formTitle: { fa: 'ارسال تیکت', en: 'Submit a Ticket', ar: 'إرسال تذكرة' },
    fieldName: { fa: 'نام و نام خانوادگی', en: 'Full Name', ar: 'الاسم الكامل' },
    fieldNamePlaceholder: {
      fa: 'مثلاً: علی رضایی',
      en: 'e.g., Ali Rezaei',
      ar: 'مثال: علي رضائي',
    },
    fieldPhone: { fa: 'شماره تماس', en: 'Phone Number', ar: 'رقم الهاتف' },
    fieldPhonePlaceholder: {
      fa: '+98 913 427 7972',
      en: '+98 913 427 7972',
      ar: '+98 913 427 7972',
    },
    fieldCity: { fa: 'شهر / ساختمان', en: 'City / Building', ar: 'المدينة / المشروع' },
    fieldCityPlaceholder: {
      fa: 'مثلاً: اراک — مجتمع تجاری اطلس',
      en: 'e.g., Arak — Atlas Commercial Complex',
      ar: 'مثال: أراك — مجمع أطلس التجاري',
    },
    fieldMessage: { fa: 'شرح تیکت و پیام شما', en: 'Ticket Details', ar: 'تفاصيل التذكرة والرسالة' },
    fieldMessagePlaceholder: {
      fa: 'نوع مصالح نما (سنگ، آجر، سرامیک)، متراژ تقریبی یا پرسش فنی خود را بنویسید...',
      en: 'Describe your facade material (stone, brick, ceramic), approximate area, or technical question...',
      ar: 'اذكر نوع واجهة المبنى (حجر، آجر، سيراميك) أو المساحة التقريبية أو استفسارك الفني...',
    },
    submitBtn: { fa: 'ارسال تیکت', en: 'Submit Ticket', ar: 'إرسال التذكرة' },
    errorRequired: {
      fa: 'لطفاً نام، شماره تماس معتبر و شرح تیکت خود را تکمیل کنید.',
      en: 'Please enter your name, a valid phone number, and ticket details.',
      ar: 'يرجى إدخال الاسم ورقم هاتف صحيح وتفاصيل التذكرة.',
    },
    errorPhone: {
      fa: 'شماره تماس واردشده معتبر نیست. لطفاً حداقل ۱۰ رقم معتبر وارد کنید.',
      en: 'Invalid phone number. Please enter at least 10 valid digits.',
      ar: 'رقم الهاتف غير صالح. يرجى إدخال ١٠ أرقام صحيحة على الأقل.',
    },
    successTitle: {
      fa: 'تیکت شما با موفقیت ثبت شد',
      en: 'Ticket Submitted Successfully',
      ar: 'تم إرسال التذكرة بنجاح',
    },
    successBody: {
      fa: 'کارشناسان فروش کارخانه اسکوپان در کوتاه‌ترین زمان با شما تماس خواهند گرفت.',
      en: 'Our ESCOOPAN factory sales specialists will contact you shortly.',
      ar: 'سيتواصل معك فريق مبيعات مصنع اسكوبان في أقرب وقت ممكن.',
    },
    toastSuccess: {
      fa: 'تیکت شما با موفقیت برای واحد فروش کارخانه اسکوپان ثبت شد.',
      en: 'Your ticket has been registered with the ESCOOPAN factory desk.',
      ar: 'تم تسجيل تذكرتك بنجاح لدى وحدة مبيعات مصنع اسكوبان.',
    },
    formFallbackNotice: {
      fa: 'برای پیگیری سریع درخواست، از تماس یا واتساپ استفاده کنید.',
      en: 'For a quick response, please contact us by phone or WhatsApp.',
      ar: 'للحصول على رد سريع، يرجى التواصل هاتفياً أو عبر واتساب.',
    },
  },
  footer: {
    description: {
      fa: 'کارخانه تولید تخصصی انواع اسکوپ سنگ، آجر، سرامیک و ملزومات اجرای نما با ورق گالوانیزه درجه‌یک در شهرک صنعتی حاجی‌آباد اراک.',
      en: 'Specialized factory manufacturing galvanized stone, brick, and ceramic facade clamps and installation accessories in Hajiabad Industrial Town, Arak.',
      ar: 'مصنع متخصص لإنتاج مشابك الحجر والآجر والسيراميك ومستلزمات تثبيت الواجهات من صاج مجلفن في المدينة الصناعية حاجي آباد بأراك.',
    },
    quickLinksTitle: { fa: 'دسترسی سریع', en: 'Quick Links', ar: 'روابط سريعة' },
    locationsTitle: { fa: 'نشانی کارخانه و تماس', en: 'Factory Address & Contact', ar: 'عنوان المصنع والتواصل' },
    copyright: {
      fa: '© ۱۴۰۵ / 2026 ESCOOPAN (اسکوپان) — تمامی حقوق برای کارخانه تولیدی اسکوپان محفوظ است.',
      en: '© 2026 / 1405 ESCOOPAN — All rights reserved. Specialized Facade Clamps Factory.',
      ar: '© ١٤٠٥ / 2026 ESCOOPAN (اسكوبان) — جميع الحقوق محفوظة لمصنع اسكوبان.',
    },
  },
} as const;

export function t(entry: LocalizedText, lang: Lang): string {
  return entry[lang];
}
