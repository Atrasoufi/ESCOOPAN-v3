import { LocalizedText } from '../i18n/translations';

export type ApplicationCategory = 'all' | 'stone' | 'brick' | 'ceramic' | 'accessories';

export type ProductVisualId =
  | 'butterfly-escoopan'
  | 'z-escoopan'
  | 'slab-heavy-escoopan'
  | 'linear-escoopan'
  | 'wire-escoopan'
  | 'flat-escoopan'
  | 'steel-cable-escoopan'
  | 'glue-123-escoopan';

export interface ProductSpecRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface Product {
  id: string;
  brand: 'ESCOOPAN';
  category: Exclude<ApplicationCategory, 'all'>;
  visualId: ProductVisualId;
  code: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  materialTags: LocalizedText[];
  summary: LocalizedText;
  highlights: LocalizedText[];
  specs: ProductSpecRow[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'escoopan-butterfly-stone',
    brand: 'ESCOOPAN',
    category: 'stone',
    visualId: 'butterfly-escoopan',
    code: 'ESC-BF-01',
    name: {
      fa: 'اسکوپ پروانه‌ای سنگ اسکوپان',
      en: 'ESCOOPAN Butterfly Stone Clamp',
      ar: 'مشبك الفراشة للحجر اسكوبان',
    },
    subtitle: {
      fa: 'تولید اختصاصی کارگاه اراک • گالوانیزه گرم تقویت‌شده',
      en: 'Arak Factory Exclusive • Reinforced Hot-Dip Galvanized',
      ar: 'إنتاج مصنع أراك الحصري • فولاذ مجلفن مقوى',
    },
    materialTags: [
      { fa: 'سنگ تراورتن', en: 'Travertine', ar: 'حجر ترافرتين' },
      { fa: 'مرمریت و گرانیت', en: 'Marble & Granite', ar: 'رخام وجرانيت' },
    ],
    summary: {
      fa: 'پرکاربردترین اسکوپ مهندسی اسکوپان با بال‌های موج‌دار و زبانه شیارگیر دقیق؛ ایجاد درگیری مکانیکی حداکثری در ملات برای جلوگیری قطعی از جداشدگی سنگ نما.',
      en: 'Our flagship stamped butterfly clamp engineered with corrugated mortar wings and a precision kerf tongue to permanently lock natural facade stone against wind and seismic pull-out.',
      ar: 'المشبك الهندسي الأكثر استخداماً من اسكوبان بأجنحة متموجة ولسان تثبيت دقيق يمنح تماسكاً ميكانيكياً فائقاً داخل المونة لمنع انفصال حجر الواجهة.',
    },
    highlights: [
      {
        fa: 'ورق گالوانیزه گرم درجه‌یک با پوشش روی مقاوم در برابر قلیائیت ملات',
        en: 'Grade-A hot-dip galvanized zinc coating resistant to alkaline cement mortar',
        ar: 'صفائح مجلفنة على الساخن عالية الجودة مقاومة لقلوية المونة الإسمنتية',
      },
      {
        fa: 'طراحی بال‌های سوراخ‌دار جهت افزایش قفل مکانیکی داخل ملات پشت سنگ',
        en: 'Perforated interlocking wings maximize mechanical anchor hold in backing mortar',
        ar: 'أجنحة مثقبة تزيد من قوة التشابك الميكانيكي داخل المونة خلف الحجر',
      },
      {
        fa: 'لبه‌های تمیز و بدون پلیسه جهت نصب سریع و ایمن توسط استادکار',
        en: 'Burr-free precision stamped edges for rapid, safe on-site installation',
        ar: 'حواف ناعمة خالية من الزوائد لتركيب سريع وآمن في الموقع',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Alloy / Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه گرم درجه‌یک (G90)', en: 'Grade-A Hot-Dip Galvanized Steel (G90)', ar: 'فولاذ مجلفن على الساخن درجة أولى (G90)' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۰.۸ تا ۱.۰ میلی‌متر (استاندارد سنگین)', en: '0.8 – 1.0 mm (Heavy Gauge)', ar: '٠.٨ إلى ١.٠ ملم (سماكة ثقيلة)' },
      },
      {
        label: { fa: 'کاربرد توصیه‌شده', en: 'Recommended Application', ar: 'التطبيق الموصى به' },
        value: { fa: 'سنگ نمای عرض ۳۰ تا ۶۰ سانتی‌متر', en: 'Stone slabs 30 – 60 cm wide', ar: 'ألواح حجرية بعرض ٣٠ إلى ٦٠ سم' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۵۰۰ و ۱۰۰۰ عددی مقاوم', en: 'Heavy-duty 500 & 1,000 pcs cartons', ar: 'كرتون متين سعة ٥٠٠ و١٠٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-z-stone',
    brand: 'ESCOOPAN',
    category: 'stone',
    visualId: 'z-escoopan',
    code: 'ESC-ZM-02',
    name: {
      fa: 'اسکوپ Z مهندسی اسکوپان',
      en: 'ESCOOPAN Engineered Z-Clamp',
      ar: 'مشبك Z الهندسي اسكوبان',
    },
    subtitle: {
      fa: 'خمکاری زاویه‌دقیق برای لبه‌ها، قرنیزها و درپوش‌های نما',
      en: 'Precision-Bent Profile for Copings, Soffits & Edges',
      ar: 'انحناء هندسي دقيق للحواف والعتبات والكرانيش',
    },
    materialTags: [
      { fa: 'سنگ گرانیت و بازالت', en: 'Granite & Basalt', ar: 'جرانيت وبازلت' },
      { fa: 'قرنیز و نبشی نما', en: 'Copings & Corners', ar: 'حواف وزوايا الواجهة' },
    ],
    summary: {
      fa: 'اسکوپ پله‌ای Z اسکوپان با تحمل بار برشی و کششی بالا، مخصوص سنگ‌های با جذب آب پایین (گرانیت و بازالت)، پیشانی طبقات و سنگ‌های درپوش نما.',
      en: 'Stepped Z-profile structural clamp with high shear resistance, ideal for dense low-porosity stones (granite, basalt), floor fascias, and stone soffit returns.',
      ar: 'مشبك متدرج بشكل Z بمقاومة قص وسحب عالية، مثالي للأحجار قليلة الامتصاص كالجرانيت والبازلت والواجهات المعلقة والزوايا.',
    },
    highlights: [
      {
        fa: 'مقاومت برشی فوق‌العاده در ارتفاع و برابر تنش‌های حرارتی نما',
        en: 'Superior shear resistance at elevation and under thermal expansion cycles',
        ar: 'مقاومة قص استثنائية في الارتفاعات وضد التمدد الحراري',
      },
      {
        fa: 'شیارهای قفل‌شونده دوطرفه برای اتصال ایمن به زیرسازی یا ملات',
        en: 'Dual anchor slots for mechanical fixing to subframes or mortar beds',
        ar: 'فتحات قفل مزدوجة للتثبيت الآمن بالهيكل المعدني أو المونة',
      },
      {
        fa: 'عرضه در دو گرید گالوانیزه ضخیم و استیل ۳۰۴ ضدزنگ',
        en: 'Available in heavy galvanized steel and corrosion-proof 304 stainless steel',
        ar: 'متوفر بخيارين: فولاذ مجلفن سميك وستانلس ستيل ٣٠٤ المقاوم للصدأ',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Alloy / Material', ar: 'نوع المادة' },
        value: { fa: 'گالوانیزه سنگین / استیل ۳۰۴ نگیر', en: 'Heavy Galvanized / 304 Stainless Steel', ar: 'فولاذ مجلفن ثقيل / ستانلس ستيل ٣٠٤' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۱.۰ تا ۱.۵ میلی‌متر مهندسی', en: '1.0 – 1.5 mm Structural Gauge', ar: '١.٠ إلى ١.٥ ملم هندسية' },
      },
      {
        label: { fa: 'مقاومت بارگذاری', en: 'Load Capacity', ar: 'القدرة التحملية' },
        value: { fa: 'مناسب سنگ‌های سنگین و نمای مرتفع', en: 'Rated for heavy stone & high-rise facades', ar: 'مصمم للأحجار الثقيلة وواجهات الأبراج' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'بسته‌های ۲۵۰ و ۵۰۰ عددی', en: '250 & 500 pcs reinforced boxes', ar: 'عبوات مقواة سعة ٢٥٠ و٥٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-slab-heavy',
    brand: 'ESCOOPAN',
    category: 'stone',
    visualId: 'slab-heavy-escoopan',
    code: 'ESC-SL-03',
    name: {
      fa: 'اسکوپ سنگین اسلب نما اسکوپان',
      en: 'ESCOOPAN Heavy Facade Slab Clamp',
      ar: 'مشبك الألواح الحجرية الثقيلة اسكوبان',
    },
    subtitle: {
      fa: 'مخصوص اسلب‌های سنگ طبیعی ابعاد بزرگ و پروژه‌های لوکس',
      en: 'Engineered for Oversized Natural Stone Slabs & Towers',
      ar: 'مصمم لألواح الحجر الطبيعي العملاقة والمشاريع الفاخرة',
    },
    materialTags: [
      { fa: 'اسلب سنگ ابعاد بزرگ', en: 'Oversized Stone Slabs', ar: 'ألواح حجر كبيرة' },
      { fa: 'نمای برج و لابی', en: 'High-Rise & Lobby', ar: 'واجهات الأبراج والمداخل' },
    ],
    summary: {
      fa: 'اسکوپ فوق‌سنگین اسکوپان با ریب تقویتی مرکزی و قفل دوگانه؛ طراحی‌شده برای توزیع یکنواخت وزن در اسلب‌های سنگی ضخیم و نماهای رومی و مدرن مرتفع.',
      en: 'Extra-heavy ESCOOPAN clamp featuring a central stiffening rib and dual locking lugs, built to safely distribute dead loads on thick architectural stone slabs.',
      ar: 'مشبك فائق التحمل من اسكوبان مع ضلع تقوية مركزي وقفل مزدوج لتوزيع وزن الألواح الحجرية السميكة بأمان تام في الواجهات العالية.',
    },
    highlights: [
      {
        fa: 'ریب تقویتی پرس‌شده جهت حذف خمش زیر بار سنگ‌های اسلب سنگین',
        en: 'Stamped central reinforcement rib prevents deflection under heavy slab loads',
        ar: 'ضلع تقوية مركزي مكبوس يمنع الانحناء تحت وزن الألواح الثقيلة',
      },
      {
        fa: 'پوشش ضدخوردگی مضاعف مناسب اقلیم‌های مرطوب و ساحلی',
        en: 'Enhanced anti-corrosion alloy suitable for coastal and humid climates',
        ar: 'حماية مضاعفة ضد التآكل مناسبة للأجواء الرطبة والساحلية',
      },
      {
        fa: 'مورد تأیید مهندسان ناظر در پروژه‌های برج و تجاری شاخص',
        en: 'Specified by Grade-1 supervising engineers on landmark towers',
        ar: 'معتمد من المهندسين المشرفين في أبرز مشاريع الأبراج والمجمعات',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Alloy / Material', ar: 'نوع المادة' },
        value: { fa: 'استیل ۳۰۴ نگیر / گالوانیزه سنگین', en: '304 Stainless / Heavy Galvanized Steel', ar: 'ستانلس ستيل ٣٠٤ / مجلفن ثقيل' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۱.۲۵ تا ۱.۵ میلی‌متر تقویت‌شده', en: '1.25 – 1.5 mm Reinforced', ar: '١.٢٥ إلى ١.٥ ملم مقواة' },
      },
      {
        label: { fa: 'نوع مهار', en: 'Anchoring System', ar: 'نظام التثبيت' },
        value: { fa: 'شیار عمیق + قفل دوگانه در ملات و بکسل', en: 'Deep kerf + dual mortar & wire tie', ar: 'شق عميق + قفل مزدوج بالمونة والكابل' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۲۵۰ عددی صادراتی', en: '250 pcs export-grade cartons', ar: 'كرتون تصديري سعة ٢٥٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-linear-brick',
    brand: 'ESCOOPAN',
    category: 'brick',
    visualId: 'linear-escoopan',
    code: 'ESC-LB-04',
    name: {
      fa: 'اسکوپ خطی و شیاری آجر اسکوپان',
      en: 'ESCOOPAN Linear Grooved Brick Clamp',
      ar: 'المشبك الخطي للطوب والآجر اسكوبان',
    },
    subtitle: {
      fa: 'طراحی ظریف برای بندکشی تمیز در نماهای آجری مدرن و سنتی',
      en: 'Slim Architectural Profile for Clean Brick Mortar Joints',
      ar: 'تصميم رفيع لفواصل نظيفة في واجهات الطوب الحديثة والكلاسيكية',
    },
    materialTags: [
      { fa: 'آجر نسوز و قزاقی', en: 'Refractory & Qazaqi Brick', ar: 'طوب حراري وكلاسيكي' },
      { fa: 'تایل و سنگ باریک', en: 'Slim Stone Strips', ar: 'شرائح الحجر الرفيعة' },
    ],
    summary: {
      fa: 'اسکوپ خطی باریک با ریب طولی و قلاب انتهایی دقیق؛ بدون ایجاد ضخامت اضافه در بندکشی، آجرهای نسوز و نما را به شکل کاملاً ایمن مهار می‌کند.',
      en: 'Low-profile linear clamp with an embossed stiffening spine and bent rear hook that anchors refractory and facing bricks cleanly within narrow mortar joints.',
      ar: 'مشبك خطي نحيف مع عصب تقوية طولي وخطاف خلفي دقيق يثبت الطوب الحراري وطوب الواجهات بأمان تام دون تشويه سماكة الفواصل.',
    },
    highlights: [
      {
        fa: 'حفظ ظرافت بندکشی ۵ تا ۱۰ میلی‌متری در نماهای آجری مدرن',
        en: 'Preserves crisp 5–10 mm architectural joints in brick facades',
        ar: 'يحافظ على دقة الفواصل بسمك ٥ إلى ١٠ ملم في واجهات الآجر',
      },
      {
        fa: 'قلاب انتهایی زاویه‌دار جهت مهار قطعی داخل ملات زیرکار',
        en: 'Angled rear anchor hook locks securely inside the backing bed',
        ar: 'خطاف خلفي بزاوية مدروسة لضمان التثبيت التام داخل المونة',
      },
      {
        fa: 'تولید مستقیم با دقت ابعادی یکنواخت در تیراژ پروژه‌ای',
        en: 'Direct high-volume stamping with strict dimensional consistency',
        ar: 'إنتاج مباشر بدقة أبعاد متجانسة لتغطية المشاريع الكبيرة',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Alloy / Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه ضدزنگ درجه‌یک', en: 'Grade-A Rust-Resistant Galvanized Steel', ar: 'فولاذ مجلفن مقاوم للصدأ درجة أولى' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۰.۸ میلی‌متر ریب‌دار', en: '0.8 mm Embossed Rib', ar: '٠.٨ ملم مع ضلع تقوية' },
      },
      {
        label: { fa: 'سازگاری مصالح', en: 'Compatible Materials', ar: 'المواد المتوافقة' },
        value: { fa: 'انواع آجر نسوز، شاموتی، رستیک و پلاک باریک', en: 'Refractory, chamotte, rustic brick & slim strips', ar: 'الطوب الحراري والريستيك وشرائح الحجر' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۱۰۰۰ عددی', en: '1,000 pcs cartons', ar: 'كرتون سعة ١٠٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-wire-brick',
    brand: 'ESCOOPAN',
    category: 'brick',
    visualId: 'wire-escoopan',
    code: 'ESC-WB-05',
    name: {
      fa: 'اسکوپ فنری استیل آجر اسکوپان',
      en: 'ESCOOPAN Stainless Spring Brick Clamp',
      ar: 'مشبك الآجر الزنبركي ستانلس اسكوبان',
    },
    subtitle: {
      fa: 'مفتول فنری استیل ۳۰۴ با نصب سریع برای آجر شیاردار و تایل نما',
      en: '304 Stainless Spring Wire for Rapid Slotted Brick Anchoring',
      ar: 'سلك زنبركي ستانلس ستيل ٣٠٤ للتركيب السريع للآجر المشقوق',
    },
    materialTags: [
      { fa: 'آجر شیاردار و سفالی', en: 'Slotted & Terracotta Brick', ar: 'طوب مشقوق وتيراكوتا' },
      { fa: 'مناطق مرطوب', en: 'Humid Climates', ar: 'المناطق الرطبة' },
    ],
    summary: {
      fa: 'اسکوپ مفتولی فنری تولید اختصاصی اسکوپان از استیل ۳۰۴ نگیر؛ با خاصیت ارتجاعی کالیبره‌شده که بدون ایجاد تنش ترک در آجر، قفل مکانیکی پایداری ایجاد می‌کند.',
      en: 'Precision-formed 304 stainless spring wire clamp with calibrated tension that locks slotted bricks and terracotta panels securely without inducing cracking stress.',
      ar: 'مشبك سلكي زنبركي حصري من اسكوبان مصنوع من ستانلس ستيل ٣٠٤ بمرونة معايرة توفر تثبيتاً قوياً دون التسبب بتشقق الطوب.',
    },
    highlights: [
      {
        fa: 'ضدزنگ کامل (استیل ۳۰۴) مناسب اقلیم‌های بارانی و رطوبت بالا',
        en: '100% rust-proof 304 stainless steel for rainy and high-humidity regions',
        ar: 'مقاوم تماماً للصدأ (ستانلس ستيل ٣٠٤) ومثالي للأجواء الماطرة والرطبة',
      },
      {
        fa: 'سرعت اجرای بسیار بالا بدون نیاز به چسب اضافه در شیارهای استاندارد',
        en: 'Ultra-fast snap-fit installation in standard factory brick slots',
        ar: 'سرعة تركيب عالية جداً بتثبيت مباشر في شقوق الآجر القياسية',
      },
      {
        fa: 'حلقه‌ی مرکزی برای درگیری عمیق و مطمئن با ملات پشت‌کار',
        en: 'Central tension coil creates deep mechanical interlock in mortar',
        ar: 'حلقة مركزية تضمن تشابكاً عميقاً وآمناً مع المونة الخلفية',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس مفتول', en: 'Wire Grade', ar: 'نوع السلك' },
        value: { fa: 'مفتول فنری استیل ۳۰۴ نگیر', en: '304 Non-Magnetic Stainless Spring Wire', ar: 'سلك زنبركي ستانلس ستيل ٣٠٤' },
      },
      {
        label: { fa: 'قطر مفتول', en: 'Wire Diameter', ar: 'قطر السلك' },
        value: { fa: '۲.۰ تا ۲.۵ میلی‌متر مهندسی', en: '2.0 – 2.5 mm Calibrated Gauge', ar: '٢.٠ إلى ٢.٥ ملم معاير' },
      },
      {
        label: { fa: 'کاربرد تخصصی', en: 'Target Application', ar: 'الاستخدام المتخصص' },
        value: { fa: 'آجر نسوز شیاردار، سفال نما و سنگ‌های سبک', en: 'Slotted bricks, terracotta & light stone', ar: 'الطوب المشقوق والتيراكوتا والأحجار الخفيفة' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۵۰۰ و ۱۰۰۰ عددی', en: '500 & 1,000 pcs cartons', ar: 'كرتون سعة ٥٠٠ و١٠٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-flat-ceramic',
    brand: 'ESCOOPAN',
    category: 'ceramic',
    visualId: 'flat-escoopan',
    code: 'ESC-FC-06',
    name: {
      fa: 'اسکوپ تخت سرامیک پرسلان اسکوپان',
      en: 'ESCOOPAN Flat Porcelain Slab Clamp',
      ar: 'المشبك المسطح للسيراميك والبورسلين اسكوبان',
    },
    subtitle: {
      fa: 'صفحه قفل‌دار مشبک ویژه سرامیک‌های پرسلانی و اسلب‌های خشک و دوغابی',
      en: 'Perforated Grip Plate for Large-Format Porcelain & Ceramic Slabs',
      ar: 'صفيحة تثبيت مثقبة مخصصة لألواح البورسلين والسيراميك الكبيرة',
    },
    materialTags: [
      { fa: 'سرامیک پرسلان', en: 'Porcelain Ceramic', ar: 'سيراميك بورسلين' },
      { fa: 'اسلب ابعاد بزرگ', en: 'Large-Format Slabs', ar: 'ألواح كبيرة المقاس' },
    ],
    summary: {
      fa: 'مهندسی‌شده ویژه سرامیک‌های پرسلانی با جذب آب نزدیک به صفر؛ سطح تماس گسترده همراه با چسبندگی قفل‌شونده، ایمنی کامل اسلب‌های سرامیکی نما را تضمین می‌کند.',
      en: 'Specifically engineered for near-zero-porosity porcelain panels. Wide perforated contact plate maximizes adhesive & mechanical interlock for large-format facade tiles.',
      ar: 'مصمم خصيصاً لألواح البورسلين ذات الامتصاص شبه المعدوم؛ توفر الصفيحة المثقبة الواسعة تماسكاً لاصقاً وميكانيكياً آمناً لواجهات السيراميك الكبيرة.',
    },
    highlights: [
      {
        fa: 'چهار نقطه پانچ مهندسی برای نفوذ یکنواخت چسب و ملات پلیمری',
        en: 'Four engineered perforations ensure full polymer adhesive penetration',
        ar: 'أربع فتحات هندسية لضمان تغلغل اللاصق البوليمري والمونة بشكل كامل',
      },
      {
        fa: 'دندانه گیرنده دقیق بدون آسیب به لعاب و لبه ظریف سرامیک پرسلان',
        en: 'Precision grip lip secures porcelain edges without chipping glaze',
        ar: 'حافة تثبيت دقيقة تحمي طبقة الطلاء وحواف البورسلين من التكسر',
      },
      {
        fa: 'مناسب اجرای نمای سرامیک خشک، ترکیبی و دوغابی با چسب پودری',
        en: 'Compatible with dry, hybrid, and polymer-mortar facade installations',
        ar: 'مناسب للتركيب الجاف والهجين والتركيب باللاصق الإسمنتي البوليمري',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'تولید اختصاصی اسکوپان (اراک)', en: 'Exclusive ESCOOPAN Plant (Arak)', ar: 'إنتاج حصري لمصنع اسكوبان (أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Alloy / Material', ar: 'نوع المادة' },
        value: { fa: 'گالوانیزه سنگین / استیل ۳۰۴', en: 'Heavy Galvanized / 304 Stainless', ar: 'مجلفن ثقيل / ستانلس ستيل ٣٠٤' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۱.۰ میلی‌متر پانچ‌دار', en: '1.0 mm Perforated Plate', ar: '١.٠ ملم مثقبة' },
      },
      {
        label: { fa: 'ابعاد سازگار', en: 'Compatible Tile Sizes', ar: 'المقاسات المتوافقة' },
        value: { fa: 'سرامیک ۶۰×۱۲۰، ۸۰×۱۶۰ و اسلب پرسلان', en: '60×120, 80×160 & large porcelain slabs', ar: 'سيراميك ٦٠×١٢٠ و٨٠×١٦٠ وألواح البورسلين' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۵۰۰ عددی', en: '500 pcs cartons', ar: 'كرتون سعة ٥٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-steel-cable',
    brand: 'ESCOOPAN',
    category: 'accessories',
    visualId: 'steel-cable-escoopan',
    code: 'ESC-WR-07',
    name: {
      fa: 'بکسل اسکوپ گالوانیزه اختصاصی اسکوپان',
      en: 'ESCOOPAN Galvanized Facade Tie Wire Rope',
      ar: 'كابل ربط الواجهات المجلفن اسكوبان',
    },
    subtitle: {
      fa: 'سیم بکسل انعطاف‌پذیر ضدزنگ برای مهار تکمیلی و شاسی‌کشی نما',
      en: 'Flexible Anti-Rust Braided Wire Rope for Secondary Facade Tying',
      ar: 'كابل فولاذي مجدول مرن ومقاوم للصدأ للتثبيت الإضافي للواجهات',
    },
    materialTags: [
      { fa: 'مهار تکمیلی سنگ و سرامیک', en: 'Secondary Stone & Slab Tie', ar: 'ربط إضافي للحجر والسيراميك' },
      { fa: 'بافت فولادی گالوانیزه', en: 'Galvanized Steel Braid', ar: 'جدائل فولاذية مجلفنة' },
    ],
    summary: {
      fa: 'سیم بکسل چندرشته‌ای انعطاف‌پذیر عرضه اختصاصی اسکوپان؛ مناسب مهاربندی ثانویه اسکوپ‌ها به شبکه رابیتس و میلگرد شاسی‌کشی در پروژه‌های مرتفع.',
      en: 'Multi-strand galvanized steel wire rope supplied exclusively under ESCOOPAN standards for secondary anchoring of facade clamps to structural steel subframes.',
      ar: 'كابل فولاذي مجدول متعدد الخيوط ومطلي بالزنك من اسكوبان، مثالي للربط الثانوي بين المشابك وهيكل التسليح المعدني في الواجهات العالية.',
    },
    highlights: [
      {
        fa: 'تحمل کشش بالا همراه با انعطاف‌پذیری عالی برای گره‌زنی سریع در کارگاه',
        en: 'High tensile strength paired with smooth pliability for fast site tying',
        ar: 'قدرة شد عالية مع مرونة فائقة لسرعة الربط والتنفيذ في الموقع',
      },
      {
        fa: 'پوشش گالوانیزه یکنواخت مقاوم در برابر زنگ‌زدگی در محیط مرطوب',
        en: 'Uniform zinc galvanization resists corrosion inside damp cavities',
        ar: 'طلاء جلفنة متجانس مقاوم للصدأ في الفراغات الرطبة خلف الواجهة',
      },
      {
        fa: 'عرضه به صورت کلاف‌های منظم جهت مدیریت مصرف پروژه',
        en: 'Supplied in neat coils for accurate project consumption control',
        ar: 'يُورد في لفات منظمة لسهولة ضبط الاستهلاك في الموقع',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تأمین‌کننده', en: 'Brand / Supplier', ar: 'العلامة التجارية' },
        value: { fa: 'عرضه اختصاصی اسکوپان', en: 'Exclusive ESCOOPAN Supply', ar: 'توريد حصري من اسكوبان' },
      },
      {
        label: { fa: 'ساختار بافت', en: 'Strand Construction', ar: 'بنية الجدائل' },
        value: { fa: 'فولاد گالوانیزه چندرشته‌ای (۶×۷)', en: 'Multi-strand Galvanized Steel (6×7)', ar: 'فولاذ مجلفن متعدد الجدائل (٦×٧)' },
      },
      {
        label: { fa: 'قطر استاندارد', en: 'Standard Diameter', ar: 'القطر القياسي' },
        value: { fa: '۱.۵ و ۲.۰ میلی‌متر', en: '1.5 mm & 2.0 mm', ar: '١.٥ و٢.٠ ملم' },
      },
      {
        label: { fa: 'کاربرد کلیدی', en: 'Primary Use', ar: 'الاستخدام الرئيسي' },
        value: { fa: 'اتصال اسکوپ به شاسی فلزی و مهار ثانویه', en: 'Tying facade clamps to steel subframes', ar: 'ربط المشابك بالهيكل المعدني والتثبيت الثانوي' },
      },
      {
        label: { fa: 'واحد عرضه', en: 'Supply Unit', ar: 'وحدة التوريد' },
        value: { fa: 'کلاف ۱۰۰ و ۲۰۰ متری', en: '100 m & 200 m coils', ar: 'لفات بطول ١٠٠ و٢٠٠ متر' },
      },
    ],
  },
  {
    id: 'escoopan-glue-123',
    brand: 'ESCOOPAN',
    category: 'accessories',
    visualId: 'glue-123-escoopan',
    code: 'ESC-AD-08',
    name: {
      fa: 'چسب یک‌دو‌سه صنعتی اسکوپان',
      en: 'ESCOOPAN Industrial 123 Rapid Adhesive',
      ar: 'لاصق 123 الصناعي السريع اسكوبان',
    },
    subtitle: {
      fa: 'چسبندگی فوری و قدرت گیرایی بالا برای فیکس اولیه اسکوپ و قطعات نما',
      en: 'High-Tack Two-Part Rapid Adhesive for Instant Clamp Positioning',
      ar: 'لاصق ثنائي سريع الجفاف بقوة تثبيت عالية للمشابك وقطع الواجهة',
    },
    materialTags: [
      { fa: 'سنگ، سرامیک و فلز', en: 'Stone, Ceramic & Metal', ar: 'حجر وسيراميك ومعدن' },
      { fa: 'خشک‌شدن فوری', en: 'Instant Cure', ar: 'جفاف فوري' },
    ],
    summary: {
      fa: 'مجموعه چسب مایع غلیظ و اسپری فعال‌کننده صنعتی اختصاصی اسکوپان؛ ایده‌آل برای فیکس کردن فوری اسکوپ در شیار سنگ و ابزارهای نما پیش از دوغاب‌ریزی.',
      en: 'High-viscosity cyanoacrylate gel paired with a rapid activator spray under the ESCOOPAN technical line—engineered to tack-fix clamps and stone trims in seconds before grouting.',
      ar: 'طقم لاصق صناعي عالي اللزوجة مع بخاخ منشط سريع تحت علامة اسكوبان؛ مثالي للتثبيت الفوري للمشابك وحليات الحجر قبل صب المونة.',
    },
    highlights: [
      {
        fa: 'ویسکوزیته بالا و عدم شره کردن روی سطوح عمودی سنگ و سرامیک',
        en: 'High-viscosity gel formula prevents dripping on vertical stone surfaces',
        ar: 'قوام عالي اللزوجة يمنع السيلان على أسطح الحجر والسيراميك العمودية',
      },
      {
        fa: 'گیرایی زیر ۵ ثانیه با اسپری اکتیواتور صنعتی',
        en: 'Sub-5-second bonding cure when paired with activator spray',
        ar: 'تثبيت فوري في أقل من ٥ ثوانٍ باستخدام البخاخ المنشط',
      },
      {
        fa: 'مناسب اتصال موقت و دقیق اسکوپ، ابزارهای رومی و درزهای ظریف',
        en: 'Ideal for precision clamp tacking, miter joints, and decorative stone trims',
        ar: 'مثالي للتثبيت الدقيق للمشابك والزوايا المعمارية والزخارف الحجرية',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تأمین‌کننده', en: 'Brand / Supplier', ar: 'العلامة التجارية' },
        value: { fa: 'عرضه اختصاصی اسکوپان', en: 'Exclusive ESCOOPAN Supply', ar: 'توريد حصري من اسكوبان' },
      },
      {
        label: { fa: 'حجم مجموعه', en: 'Kit Volume', ar: 'حجم العبوة' },
        value: { fa: 'اسپری ۴۰۰ میلی‌لیتر + چسب ۱۰۰ گرم', en: '400 ml Activator + 100 g Gel Adhesive', ar: 'بخاخ ٤٠٠ مل + لاصق ١٠٠ غرام' },
      },
      {
        label: { fa: 'زمان خشک‌شدن', en: 'Cure Time', ar: 'زمن الجفاف' },
        value: { fa: '۳ تا ۵ ثانیه (فوری)', en: '3 – 5 seconds (instant tack)', ar: '٣ إلى ٥ ثوانٍ (فوري)' },
      },
      {
        label: { fa: 'سطوح سازگار', en: 'Compatible Surfaces', ar: 'الأسطح المتوافقة' },
        value: { fa: 'سنگ طبیعی، سرامیک، آجر و فلز اسکوپ', en: 'Natural stone, ceramic, brick & steel clamps', ar: 'الحجر الطبيعي والسيراميك والآجر والمعدن' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'التعبئة القياسية' },
        value: { fa: 'کارتن ۲۵ و ۵۰ عددی', en: '25 & 50 kit master cartons', ar: 'كرتون سعة ٢٥ و٥٠ طقماً' },
      },
    ],
  },
];
