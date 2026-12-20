import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, ApplicationCategory } from '../data/products.ts';
import {
  ADVANTAGES,
  CONTACT_CONFIG,
  ENDORSEMENTS,
  Lang,
  UI_TEXT,
} from '../i18n/translations.ts';
import {
  buildWhatsappUrl,
  filterProductsByCategory,
  normalizeDigitsToLatin,
  toLocalizedDigits,
  validatePhoneNumber,
} from './catalog.ts';

const LANGS: Lang[] = ['fa', 'en', 'ar'];

const FORBIDDEN_TERMS = [
  'استیل',
  'stainless',
  'ستانلس',
  '304',
  'G90',
  'کارگاه',
  'اسلب',
  'slab',
  'شهرک خودرو',
  'Shahrak-e Khodro',
  'مدينة السيارات',
  'گالوانیزه گرم',
  'hot-dip',
  'على الساخن',
  'تقویت‌شده',
  'reinforced',
  'reinforcement',
  'مقواة',
  'مباشر',
  'stainless',
  'workshop',
  'ورشة',
  'slab',
  'pricing',
  'أسعار',
  'السعر',
  'دفتر مرکزی',
  '۰۸۶-۳۳۰۰۰۰۰۰',
  '33000000',
  'نمایشی',
  'چسبیده به مسجد',
  'Adjacent to the Mosque',
  'بجوار المسجد',
];

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

test('zero forbidden terminology across translations and products', () => {
  const allCopy = [
    ...collectStrings(UI_TEXT),
    ...collectStrings(ADVANTAGES),
    ...collectStrings(ENDORSEMENTS),
    ...collectStrings(PRODUCTS),
  ];

  for (const text of allCopy) {
    const lower = text.toLowerCase();
    for (const term of FORBIDDEN_TERMS) {
      assert.equal(
        lower.includes(term.toLowerCase()),
        false,
        `Forbidden term "${term}" found in: "${text}"`
      );
    }
  }
});

test('100% of catalog products are exclusively ESCOOPAN with galvanized specs', () => {
  assert.ok(PRODUCTS.length >= 7, 'Expected at least 7 exclusive ESCOOPAN products');
  for (const product of PRODUCTS) {
    assert.equal(product.brand, 'ESCOOPAN');
    for (const lang of LANGS) {
      assert.ok(product.name[lang].trim().length > 0, `Missing name for ${product.id} in ${lang}`);
      assert.ok(product.subtitle[lang].trim().length > 0, `Missing subtitle for ${product.id} in ${lang}`);
      assert.ok(product.summary[lang].trim().length > 0, `Missing summary for ${product.id} in ${lang}`);
      assert.ok(!product.name[lang].includes('همکار'), 'Partner brand copy must not exist');
    }
    assert.ok(product.specs.length >= 4, `Expected full technical specs for ${product.id}`);
  }
});

test('filterProductsByCategory returns accurate slices for every architectural application tab', () => {
  const categories: ApplicationCategory[] = ['all', 'stone', 'brick', 'ceramic', 'accessories'];
  assert.equal(filterProductsByCategory(PRODUCTS, 'all').length, PRODUCTS.length);

  for (const cat of categories.slice(1)) {
    const items = filterProductsByCategory(PRODUCTS, cat);
    assert.ok(items.length >= 1, `Expected at least 1 product in category ${cat}`);
    assert.ok(items.every((item) => item.category === cat));
  }
});

test('trilingual dictionary covers required headings, location, phone, and avatar fields', () => {
  assert.equal(ADVANTAGES.length, 3);
  assert.ok(ENDORSEMENTS.length >= 3);

  assert.equal(CONTACT_CONFIG.phoneHref, '+989134277972');
  assert.equal(UI_TEXT.hero.titleLine2.fa, 'با اسکوپ‌های اسکوپان');
  assert.equal(UI_TEXT.hero.layerStone.fa, 'اسکوپ سنگ');
  assert.equal(UI_TEXT.hero.layerBrick.fa, 'اسکوپ آجر');
  assert.equal(UI_TEXT.hero.layerCeramic.fa, 'اسکوپ سرامیک');
  assert.equal(UI_TEXT.hero.showcaseTabButterfly.fa, 'اسکوپ همه‌کاره');
  assert.equal(UI_TEXT.hero.showcaseTabButterfly.en, 'All-Purpose Clamp');
  assert.equal(UI_TEXT.hero.showcaseTabButterfly.ar, 'مشبك متعدد الاستخدامات');
  assert.equal(PRODUCTS[0].badge?.fa, '۳ بعدی');
  assert.equal(PRODUCTS[0].badge?.en, '3D');
  assert.equal(PRODUCTS[0].badge?.ar, 'ثلاثي الأبعاد');
  assert.equal(UI_TEXT.advantages.title.fa, 'چرا مهندسان و سازندگان برتر اسکوپان را انتخاب می‌کنند؟');
  assert.equal(UI_TEXT.catalog.title.fa, 'اسکوپ‌های اختصاصی اسکوپان');
  assert.equal(UI_TEXT.endorsements.title.fa, 'تأییدیه و دیدگاه استادکاران برجسته');
  assert.equal(UI_TEXT.contact.formTitle.fa, 'ارسال تیکت');
  assert.equal(UI_TEXT.contact.phoneLabel.fa, 'شماره تماس');
  assert.equal(UI_TEXT.about.factoryAddress.fa, 'اراک، شهرک صنعتی حاجی‌آباد');
  assert.equal(UI_TEXT.about.headOfficeAddress.fa, 'اراک، خیابان نوید، جنب حسینیه شهدا');
  assert.equal(UI_TEXT.about.headOfficeAddress.en, 'Next to Shohada Hosseiniyeh, Navid St., Arak, Iran');
  assert.equal(UI_TEXT.about.headOfficeAddress.ar, 'أراك، شارع نويد، بجانب حسينية الشهداء');

  for (const lang of LANGS) {
    for (const endorsement of ENDORSEMENTS) {
      assert.equal(typeof endorsement.avatarUrl, 'string');
      assert.ok(endorsement.name[lang].trim().length > 0);
      assert.ok(endorsement.role[lang].trim().length > 0);
      assert.ok(endorsement.quote[lang].trim().length > 20);
    }
    assert.ok(UI_TEXT.footer.copyright[lang].includes('ESCOOPAN'));
  }
});

test('digit localization and phone validation work across Persian, Arabic, and Latin numerals', () => {
  assert.equal(toLocalizedDigits(8, 'fa'), '۸');
  assert.equal(toLocalizedDigits(8, 'ar'), '٨');
  assert.equal(toLocalizedDigits(8, 'en'), '8');

  assert.equal(normalizeDigitsToLatin('۰۹۱۳-۴۲۷-۷۹۷۲'), '0913-427-7972');
  assert.equal(normalizeDigitsToLatin('٠٩١٣٤٢٧٧٩٧٢'), '09134277972');

  assert.equal(validatePhoneNumber('۰۹۱۳-۴۲۷-۷۹۷۲'), true);
  assert.equal(validatePhoneNumber('+98 913 427 7972'), true);
  assert.equal(validatePhoneNumber('٠٩١٣٤٢٧٧٩٧٢'), true);
  assert.equal(validatePhoneNumber('12345'), false);

  const url = buildWhatsappUrl('ESCOOPAN inquiry');
  assert.ok(url.startsWith('https://wa.me/989134277972?'));
  assert.ok(url.includes(encodeURIComponent('ESCOOPAN inquiry')));
});
