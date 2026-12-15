import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, ApplicationCategory } from '../data/products.ts';
import {
  ADVANTAGES,
  ENDORSEMENTS,
  FACTORY_METRICS,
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

test('100% of catalog products are exclusively ESCOOPAN with zero partner brands', () => {
  assert.ok(PRODUCTS.length >= 7, 'Expected at least 7 exclusive ESCOOPAN products');
  for (const product of PRODUCTS) {
    assert.equal(product.brand, 'ESCOOPAN');
    for (const lang of LANGS) {
      assert.ok(product.name[lang].trim().length > 0, `Missing name for ${product.id} in ${lang}`);
      assert.ok(product.subtitle[lang].trim().length > 0, `Missing subtitle for ${product.id} in ${lang}`);
      assert.ok(product.summary[lang].trim().length > 0, `Missing summary for ${product.id} in ${lang}`);
      assert.ok(!product.name[lang].includes('همکار'), 'Partner brand copy must not exist');
      assert.ok(!product.summary[lang].includes('همکار'), 'Partner brand copy must not exist');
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

test('trilingual dictionary covers FA, EN, and AR across metrics, advantages, and endorsements', () => {
  assert.equal(FACTORY_METRICS.length, 4);
  assert.equal(ADVANTAGES.length, 3);
  assert.ok(ENDORSEMENTS.length >= 3);

  for (const lang of LANGS) {
    for (const metric of FACTORY_METRICS) {
      assert.ok(metric.value[lang].trim().length > 0);
      assert.ok(metric.label[lang].trim().length > 0);
      assert.ok(metric.detail[lang].trim().length > 0);
    }
    for (const endorsement of ENDORSEMENTS) {
      assert.ok(endorsement.name[lang].trim().length > 0);
      assert.ok(endorsement.role[lang].trim().length > 0);
      assert.ok(endorsement.project[lang].trim().length > 0);
      assert.ok(endorsement.quote[lang].trim().length > 20);
    }
    assert.ok(UI_TEXT.about.headOfficeAddress[lang].trim().length > 0);
    assert.ok(UI_TEXT.about.workshopAddress[lang].trim().length > 0);
    assert.ok(UI_TEXT.footer.copyright[lang].includes('ESCOOPAN'));
  }
});

test('digit localization and phone validation work across Persian, Arabic, and Latin numerals', () => {
  assert.equal(toLocalizedDigits(8, 'fa'), '۸');
  assert.equal(toLocalizedDigits(8, 'ar'), '٨');
  assert.equal(toLocalizedDigits(8, 'en'), '8');

  assert.equal(normalizeDigitsToLatin('۰۹۱۲-۳۴۵-۶۷۸۹'), '0912-345-6789');
  assert.equal(normalizeDigitsToLatin('٠٩١٢٣٤٥٦٧٨٩'), '09123456789');

  assert.equal(validatePhoneNumber('۰۹۱۲-۳۴۵-۶۷۸۹'), true);
  assert.equal(validatePhoneNumber('+98 912 345 6789'), true);
  assert.equal(validatePhoneNumber('٠٩١٢٣٤٥٦٧٨٩'), true);
  assert.equal(validatePhoneNumber('12345'), false);

  const url = buildWhatsappUrl('ESCOOPAN inquiry');
  assert.ok(url.startsWith('https://wa.me/'));
  assert.ok(url.includes(encodeURIComponent('ESCOOPAN inquiry')));
});
