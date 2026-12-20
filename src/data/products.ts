import { LocalizedText } from '../i18n/translations';

export type ApplicationCategory = 'all' | 'stone' | 'brick' | 'ceramic' | 'accessories';

export type ProductVisualId =
  | 'butterfly-escoopan'
  | 'z-escoopan'
  | 'heavy-stone-escoopan'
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
      fa: 'اسکوپ پروانه‌ای سنگ نما اسکوپان',
      en: 'ESCOOPAN Butterfly Stone Clamp',
      ar: 'مشبك الفراشة لحجر الواجهات اسكوبان',
    },
    subtitle: {
      fa: 'تولید کارخانه اراک • ورق گالوانیزه درجه‌یک',
      en: 'Arak Factory Production • Grade-A Galvanized Sheet',
      ar: 'إنتاج مصنع أراك • صاج مجلفن درجة أولى',
    },
    materialTags: [
      { fa: 'اسکوپ سنگ نما', en: 'Stone Facade Clamp', ar: 'مشبك حجر الواجهات' },
      { fa: 'ورق گالوانیزه', en: 'Galvanized Sheet', ar: 'صاج مجلفن' },
    ],
    summary: {
      fa: 'بهترین گزینه برای خرید اسکوپ گالوانیزه سنگ تراورتن، مرمریت و گرانیت؛ طراحی بال‌های موج‌دار و زبانه شیارگیر دقیق در اسکوپ پروانه‌ای اسکوپان قفل مکانیکی پایداری در ملات ایجاد می‌کند.',
      en: 'Engineered galvanized butterfly clamp for travertine, marble, and granite stone facades. Corrugated wings and a precision kerf tongue deliver permanent mechanical locking inside mortar.',
      ar: 'الخيار الأمثل لمشابك الفراشة المجلفنة لحجر الترافرتين والرخام والجرانيت؛ أجنحة متموجة ولسان دقيق يمنحان تثبيتاً ميكانيكياً دائماً داخل المونة.',
    },
    highlights: [
      {
        fa: 'تولیدشده از ورق گالوانیزه درجه‌یک مقاوم در برابر رطوبت و قلیائیت ملات',
        en: 'Stamped from Grade-A galvanized sheet resistant to moisture and alkaline mortar',
        ar: 'مصنوع من صاج مجلفن درجة أولى مقاوم لرطوبة وقلوية المونة الإسمنتية',
      },
      {
        fa: 'طراحی بال‌های سوراخ‌دار جهت افزایش درگیری مکانیکی داخل ملات پشت سنگ',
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
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه درجه‌یک', en: 'Grade-A Galvanized Sheet', ar: 'صاج مجلفن درجة أولى' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۰.۸ تا ۱.۰ میلی‌متر استاندارد', en: '0.8 – 1.0 mm Standard Gauge', ar: '٠.٨ إلى ١.٠ ملم قياسية' },
      },
      {
        label: { fa: 'کاربرد توصیه‌شده', en: 'Recommended Application', ar: 'التطبيق الموصى به' },
        value: { fa: 'سنگ نمای عرض ۳۰ تا ۶۰ سانتی‌متر', en: 'Facade stones 30 – 60 cm wide', ar: 'حجر الواجهات بعرض ٣٠ إلى ٦٠ سم' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'خمکاری زاویه‌دقیق برای لبه‌ها، قرنیزها و درپوش‌های سنگ نما',
      en: 'Precision-Bent Profile for Copings, Soffits & Stone Edges',
      ar: 'انحناء هندسي دقيق للحواف والعتبات والكرانيش الحجرية',
    },
    materialTags: [
      { fa: 'سنگ گرانیت و بازالت', en: 'Granite & Basalt', ar: 'جرانيت وبازلت' },
      { fa: 'ورق گالوانیزه', en: 'Galvanized Sheet', ar: 'صاج مجلفن' },
    ],
    summary: {
      fa: 'اسکوپ پله‌ای Z اسکوپان با ورق گالوانیزه ضخیم و تحمل بار برشی بالا، انتخاب تخصصی برای مهار سنگ نما با جذب آب پایین مثل گرانیت، پیشانی طبقات و سنگ‌های درپوش.',
      en: 'Stepped Z-profile galvanized clamp with high shear resistance, ideal for dense stone facades such as granite and basalt, floor fascias, and stone copings.',
      ar: 'مشبك متدرج بشكل Z من الصاج المجلفن بمقاومة قص عالية، مثالي لتثبيت حجر الواجهات الكثيف كالجرانيت والبازلت والكرانيش والحواف.',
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
        fa: 'ساخته‌شده از ورق گالوانیزه ضدخوردگی با زاویه خم یکنواخت',
        en: 'Fabricated from corrosion-resistant galvanized sheet with uniform bends',
        ar: 'مصنوع من صاج مجلفن مقاوم للتآكل بانحناءات هندسية موحدة',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه درجه‌یک', en: 'Grade-A Galvanized Sheet', ar: 'صاج مجلفن درجة أولى' },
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
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
        value: { fa: 'بسته‌های ۲۵۰ و ۵۰۰ عددی', en: '250 & 500 pcs reinforced boxes', ar: 'عبوات مقواة سعة ٢٥٠ و٥٠٠ قطعة' },
      },
    ],
  },
  {
    id: 'escoopan-heavy-stone',
    brand: 'ESCOOPAN',
    category: 'stone',
    visualId: 'heavy-stone-escoopan',
    code: 'ESC-HS-03',
    name: {
      fa: 'اسکوپ سنگین سنگ نما اسکوپان',
      en: 'ESCOOPAN Heavy-Duty Stone Clamp',
      ar: 'مشبك حجر الواجهات الثقيل اسكوبان',
    },
    subtitle: {
      fa: 'مخصوص سنگ‌های ضخیم، نماهای رومی و سازه‌های بلندمرتبه',
      en: 'Engineered for Thick Facade Stones & High-Rise Buildings',
      ar: 'مصمم للأحجار السميكة والواجهات الكلاسيكية والأبراج',
    },
    materialTags: [
      { fa: 'سنگ نمای سنگین', en: 'Heavy Facade Stone', ar: 'حجر واجهات ثقيل' },
      { fa: 'نمای برج و لابی', en: 'High-Rise & Lobby', ar: 'واجهات الأبراج والمداخل' },
    ],
    summary: {
      fa: 'اسکوپ فوق‌سنگین اسکوپان با ریب تقویتی مرکزی و قفل دوگانه؛ مناسب خرید اسکوپ گالوانیزه برای سنگ‌های ابعاد بزرگ، ستون‌ها و نماهای کلاسیک و مدرن مرتفع.',
      en: 'Heavy-duty galvanized clamp featuring a central stiffening rib and dual locking lugs, built to evenly distribute dead loads for large facade stones and towers.',
      ar: 'مشبك فائق التحمل من اسكوبان مع ضلع تقوية مركزي وقفل مزدوج لتوزيع وزن الأحجار الكبيرة والسميكة بأمان تام في الواجهات العالية.',
    },
    highlights: [
      {
        fa: 'ریب تقویتی پرس‌شده جهت حذف خمش زیر بار سنگ‌های نمای سنگین',
        en: 'Stamped central reinforcement rib prevents deflection under heavy stone loads',
        ar: 'ضلع تقوية مركزي مكبوس يمنع الانحناء تحت وزن الأحجار الثقيلة',
      },
      {
        fa: 'پوشش مقاوم ورق گالوانیزه مناسب اقلیم‌های مرطوب و ساحلی',
        en: 'Protective galvanized sheet coating suitable for coastal and humid climates',
        ar: 'طلاء صاج مجلفن مقاوم للتآكل ومناسب للأجواء الرطبة والساحلية',
      },
      {
        fa: 'مورد تأیید مهندسان ناظر و استادکاران در نماهای تجاری شاخص',
        en: 'Trusted by supervising engineers and master craftsmen on landmark facades',
        ar: 'معتمد من المهندسين والفنيين في أبرز الواجهات التجارية والسكنية',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه درجه‌یک', en: 'Grade-A Galvanized Sheet', ar: 'صاج مجلفن درجة أولى' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۱.۲۵ تا ۱.۵ میلی‌متر مهندسی', en: '1.25 – 1.5 mm Reinforced', ar: '١.٢٥ إلى ١.٥ ملم مقواة' },
      },
      {
        label: { fa: 'نوع مهار', en: 'Anchoring System', ar: 'نظام التثبيت' },
        value: { fa: 'شیار عمیق + قفل دوگانه در ملات و بکسل', en: 'Deep kerf + dual mortar & wire tie', ar: 'شق عميق + قفل مزدوج بالمونة والكابل' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'اسکوپ خطی و شیاری آجر نما اسکوپان',
      en: 'ESCOOPAN Linear Grooved Brick Clamp',
      ar: 'المشبك الخطي لآجر الواجهات اسكوبان',
    },
    subtitle: {
      fa: 'طراحی ظریف برای بندکشی تمیز در نماهای آجری مدرن و سنتی',
      en: 'Slim Architectural Profile for Clean Brick Mortar Joints',
      ar: 'تصميم رفيع لفواصل نظيفة في واجهات الطوب الحديثة والكلاسيكية',
    },
    materialTags: [
      { fa: 'اسکوپ آجر نما', en: 'Brick Facade Clamp', ar: 'مشبك آجر الواجهات' },
      { fa: 'آجر نسوز و قزاقی', en: 'Refractory & Qazaqi Brick', ar: 'طوب حراري وكلاسيكي' },
    ],
    summary: {
      fa: 'اسکوپ آجر نما مدل خطی با ورق گالوانیزه باریک، ریب طولی و قلاب انتهایی دقیق؛ بدون ایجاد ضخامت اضافه در بندکشی، آجرهای نسوز، شاموتی و رستیک را ایمن مهار می‌کند.',
      en: 'Low-profile galvanized brick clamp with an embossed stiffening spine and bent rear hook that anchors refractory and facing bricks cleanly within narrow mortar joints.',
      ar: 'مشبك خطي مجلفن نحيف مع عصب تقوية طولي وخطاف خلفي دقيق يثبت الطوب الحراري وطوب الواجهات بأمان تام دون زيادة سماكة الفواصل.',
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
        fa: 'تولید یکنواخت کارخانه اسکوپان با دقت ابعادی بالا در تیراژ انبوه',
        en: 'High-volume factory stamping with strict dimensional consistency',
        ar: 'إنتاج متجانس من مصنع اسكوبان بدقة أبعاد عالية للكميات الكبيرة',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه درجه‌یک', en: 'Grade-A Galvanized Sheet', ar: 'صاج مجلفن درجة أولى' },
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
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'اسکوپ مفتولی گالوانیزه آجر اسکوپان',
      en: 'ESCOOPAN Galvanized Wire Brick Clamp',
      ar: 'مشبك الآجر السلكي المجلفن اسكوبان',
    },
    subtitle: {
      fa: 'مفتول گالوانیزه فنری با نصب سریع برای آجر شیاردار و سفال نما',
      en: 'Spring Galvanized Wire for Rapid Slotted Brick Anchoring',
      ar: 'سلك مجلفن مرن للتركيب السريع للآجر المشقوق والتيراكوتا',
    },
    materialTags: [
      { fa: 'آجر شیاردار و سفالی', en: 'Slotted & Terracotta Brick', ar: 'طوب مشقوق وتيراكوتا' },
      { fa: 'مقاوم در برابر رطوبت', en: 'Moisture Resistant', ar: 'مقاوم للرطوبة' },
    ],
    summary: {
      fa: 'اسکوپ آجر نما مدل مفتولی از مفتول گالوانیزه مقاوم در برابر خوردگی؛ با خاصیت ارتجاعی کالیبره‌شده که بدون ایجاد ترک در آجر، قفل مکانیکی ایمن و سریعی می‌سازد.',
      en: 'Precision-formed galvanized spring wire clamp with calibrated tension that locks slotted bricks and terracotta panels securely without cracking stress.',
      ar: 'مشبك آجر سلكي مصنوع من سلك مجلفن مقاوم للتآكل بمرونة معايرة توفر تثبيتاً ميكانيكياً آمناً وسريعاً دون التسبب بتشقق الطوب.',
    },
    highlights: [
      {
        fa: 'پوشش گالوانیزه استاندارد مقاوم در برابر رطوبت و زنگ‌زدگی',
        en: 'Standard galvanized coating resistant to moisture and rust',
        ar: 'طلاء جلفنة معياري مقاوم للرطوبة والصدأ',
      },
      {
        fa: 'سرعت اجرای بسیار بالا در شیارهای استاندارد آجر نسوز و نما',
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
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'مفتول گالوانیزه فنری درجه‌یک', en: 'Grade-A Galvanized Spring Wire', ar: 'سلك مجلفن مرن درجة أولى' },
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
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'اسکوپ تخت سرامیک اسکوپان',
      en: 'ESCOOPAN Flat Ceramic Clamp',
      ar: 'المشبك المسطح للسيراميك اسكوبان',
    },
    subtitle: {
      fa: 'صفحه قفل‌دار مشبک با ورق گالوانیزه ویژه سرامیک پرسلان',
      en: 'Perforated Galvanized Plate for Porcelain & Ceramic Facades',
      ar: 'صفيحة مجلفنة مثقبة مخصصة لواجهات السيراميك والبورسلين',
    },
    materialTags: [
      { fa: 'اسکوپ سرامیک', en: 'Ceramic Clamp', ar: 'مشبك السيراميك' },
      { fa: 'سرامیک پرسلان', en: 'Porcelain Ceramic', ar: 'سيراميك بورسلين' },
    ],
    summary: {
      fa: 'اسکوپ سرامیک تخت با ورق گالوانیزه پانچ‌دار ویژه سرامیک‌های پرسلانی با جذب آب بسیار پایین؛ سطح تماس گسترده همراه با قفل مکانیکی، ایمنی کامل نمای سرامیکی را تضمین می‌کند.',
      en: 'Engineered galvanized flat clamp for low-porosity porcelain facade tiles. Its wide perforated plate maximizes adhesive and mechanical interlock.',
      ar: 'مشبك سيراميك مسطح من صاج مجلفن مثقب مخصص لبلاط البورسلين قليل الامتصاص؛ توفر الصفيحة الواسعة تماسكاً لاصقاً وميكانيكياً آمناً.',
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
        en: 'Compatible with dry, hybrid, and polymer-mortar ceramic installations',
        ar: 'مناسب للتركيب الجاف والهجين والتركيب باللاصق الإسمنتي البوليمري',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تولیدکننده', en: 'Manufacturer', ar: 'الشركة المصنعة' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'جنس متریال', en: 'Material', ar: 'نوع المادة' },
        value: { fa: 'ورق گالوانیزه درجه‌یک', en: 'Grade-A Galvanized Sheet', ar: 'صاج مجلفن درجة أولى' },
      },
      {
        label: { fa: 'ضخامت ورق', en: 'Sheet Thickness', ar: 'سماكة الصفيحة' },
        value: { fa: '۱.۰ میلی‌متر پانچ‌دار', en: '1.0 mm Perforated Plate', ar: '١.٠ ملم مثقبة' },
      },
      {
        label: { fa: 'ابعاد سازگار', en: 'Compatible Tile Sizes', ar: 'المقاسات المتوافقة' },
        value: { fa: 'سرامیک ۶۰×۱۲۰، ۸۰×۱۶۰ و پرسلان ابعاد بزرگ', en: '60×120, 80×160 & large porcelain tiles', ar: 'سيراميك ٦٠×١٢٠ و٨٠×١٦٠ وبورسلين كبير' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'بکسل اسکوپ گالوانیزه اسکوپان',
      en: 'ESCOOPAN Galvanized Facade Tie Wire Rope',
      ar: 'كابل ربط الواجهات المجلفن اسكوبان',
    },
    subtitle: {
      fa: 'سیم بکسل انعطاف‌پذیر ضدزنگ برای مهار تکمیلی و شاسی‌کشی نما',
      en: 'Flexible Anti-Rust Braided Wire Rope for Secondary Facade Tying',
      ar: 'كابل فولاذي مجدول مرن ومقاوم للصدأ للتثبيت الإضافي للواجهات',
    },
    materialTags: [
      { fa: 'مهار تکمیلی سنگ و سرامیک', en: 'Secondary Stone & Ceramic Tie', ar: 'ربط إضافي للحجر والسيراميك' },
      { fa: 'بافت گالوانیزه', en: 'Galvanized Braid', ar: 'جدائل مجلفنة' },
    ],
    summary: {
      fa: 'سیم بکسل چندرشته‌ای گالوانیزه عرضه کارخانه اسکوپان؛ مناسب مهاربندی ثانویه اسکوپ سنگ و سرامیک به شبکه رابیتس و میلگرد شاسی‌کشی در نماهای مرتفع.',
      en: 'Multi-strand galvanized wire rope supplied by the ESCOOPAN factory for secondary anchoring of stone and ceramic clamps to structural subframes.',
      ar: 'كابل مجلفن متعدد الخيوط من مصنع اسكوبان، مثالي للربط الثانوي بين مشابك الحجر والسيراميك وهيكل التسليح المعدني في الواجهات العالية.',
    },
    highlights: [
      {
        fa: 'تحمل کشش بالا همراه با انعطاف‌پذیری عالی برای گره‌زنی سریع در اجرا',
        en: 'High tensile strength paired with smooth pliability for fast site tying',
        ar: 'قدرة شد عالية مع مرونة فائقة لسرعة الربط والتنفيذ في الموقع',
      },
      {
        fa: 'پوشش گالوانیزه یکنواخت مقاوم در برابر زنگ‌زدگی در محیط مرطوب',
        en: 'Uniform zinc galvanization resists corrosion inside damp cavities',
        ar: 'طلاء جلفنة متجانس مقاوم للصدأ في الفراغات الرطبة خلف الواجهة',
      },
      {
        fa: 'عرضه به صورت کلاف‌های منظم جهت مدیریت مصرف مصالح ساختمان',
        en: 'Supplied in neat coils for accurate material consumption control',
        ar: 'يُورد في لفات منظمة لسهولة ضبط الاستهلاك في الموقع',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تأمین‌کننده', en: 'Brand / Supplier', ar: 'العلامة التجارية' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
      },
      {
        label: { fa: 'ساختار بافت', en: 'Strand Construction', ar: 'بنية الجدائل' },
        value: { fa: 'بکسل گالوانیزه چندرشته‌ای (۶×۷)', en: 'Multi-strand Galvanized Rope (6×7)', ar: 'كابل مجلفن متعدد الجدائل (٦×٧)' },
      },
      {
        label: { fa: 'قطر استاندارد', en: 'Standard Diameter', ar: 'القطر القياسي' },
        value: { fa: '۱.۵ و ۲.۰ میلی‌متر', en: '1.5 mm & 2.0 mm', ar: '١.٥ و٢.٠ ملم' },
      },
      {
        label: { fa: 'کاربرد کلیدی', en: 'Primary Use', ar: 'الاستخدام الرئيسي' },
        value: { fa: 'اتصال اسکوپ به شاسی فلزی و مهار ثانویه', en: 'Tying facade clamps to subframes', ar: 'ربط المشابك بالهيكل المعدني والتثبيت الثانوي' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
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
      fa: 'چسبندگی فوری و قدرت گیرایی بالا برای فیکس اولیه اسکوپ نما',
      en: 'High-Tack Two-Part Rapid Adhesive for Instant Clamp Positioning',
      ar: 'لاصق ثنائي سريع الجفاف بقوة تثبيت عالية للمشابك وقطع الواجهة',
    },
    materialTags: [
      { fa: 'سنگ، آجر و سرامیک', en: 'Stone, Brick & Ceramic', ar: 'حجر وآجر وسيراميك' },
      { fa: 'خشک‌شدن فوری', en: 'Instant Cure', ar: 'جفاف فوري' },
    ],
    summary: {
      fa: 'مجموعه چسب مایع غلیظ و اسپری فعال‌کننده صنعتی اسکوپان؛ مناسب فیکس کردن فوری اسکوپ سنگ، آجر و سرامیک در شیار مصالح پیش از دوغاب‌ریزی.',
      en: 'High-viscosity gel adhesive paired with a rapid activator spray from ESCOOPAN—engineered to tack-fix facade clamps and trims in seconds before grouting.',
      ar: 'طقم لاصق صناعي عالي اللزوجة مع بخاخ منشط سريع من اسكوبان؛ مثالي للتثبيت الفوري لمشابك الحجر والآجر والسيراميك قبل صب المونة.',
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
        fa: 'مناسب اتصال موقت و دقیق اسکوپ گالوانیزه و ابزارهای نما',
        en: 'Ideal for precision galvanized clamp tacking and facade trims',
        ar: 'مثالي للتثبيت الدقيق للمشابك المجلفنة وحليات الواجهة',
      },
    ],
    specs: [
      {
        label: { fa: 'برند و تأمین‌کننده', en: 'Brand / Supplier', ar: 'العلامة التجارية' },
        value: { fa: 'کارخانه اسکوپان (شهرک صنعتی حاجی‌آباد اراک)', en: 'ESCOOPAN Factory (Hajiabad Industrial Town, Arak)', ar: 'مصنع اسكوبان (المدينة الصناعية حاجي آباد، أراك)' },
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
        value: { fa: 'سنگ طبیعی، سرامیک، آجر و ورق گالوانیزه', en: 'Natural stone, ceramic, brick & galvanized clamps', ar: 'الحجر الطبيعي والسيراميك والآجر والصاج المجلفن' },
      },
      {
        label: { fa: 'بسته‌بندی کارخانه', en: 'Factory Packaging', ar: 'تعبئة المصنع' },
        value: { fa: 'کارتن ۲۵ و ۵۰ عددی', en: '25 & 50 kit master cartons', ar: 'كرتون سعة ٢٥ و٥٠ طقماً' },
      },
    ],
  },
];
