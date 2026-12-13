import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addQuoteItem,
  filterProducts,
  formatWhatsAppQuoteSummary,
  getTotalQuoteUnits,
  normalizeDigits,
  removeQuoteItem,
  toPersianDigits,
  updateQuoteItemQty,
  validateIranPhone,
} from './catalog';

test('catalog contains all 9 expected Skopan, partner, and accessory items', () => {
  assert.equal(PRODUCTS.length, 9);
  assert.equal(filterProducts(PRODUCTS, 'skopan', 'all').length, 4);
  assert.equal(filterProducts(PRODUCTS, 'partner', 'all').length, 2);
  assert.equal(filterProducts(PRODUCTS, 'accessories', 'all').length, 3);
});

test('filtering by material and Persian search query works accurately', () => {
  const brickItems = filterProducts(PRODUCTS, 'all', 'brick');
  assert.ok(brickItems.some((p) => p.id === 'skopan-linear-groove'));
  assert.ok(brickItems.every((p) => p.materials.includes('brick')));

  const cableSearch = filterProducts(PRODUCTS, 'all', 'all', 'بکسل');
  assert.equal(cableSearch.length, 1);
  assert.equal(cableSearch[0].id, 'acc-steel-cable');
});

test('quote list operations add, increment, update, remove, and sum units', () => {
  let items = addQuoteItem([], 'skopan-butterfly', 2);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 2);

  items = addQuoteItem(items, 'skopan-butterfly', 3);
  assert.equal(items[0].quantity, 5);

  items = addQuoteItem(items, 'acc-glue-123', 1);
  assert.equal(getTotalQuoteUnits(items), 6);

  items = updateQuoteItemQty(items, 'skopan-butterfly', 4);
  assert.equal(getTotalQuoteUnits(items), 5);

  items = updateQuoteItemQty(items, 'acc-glue-123', 0);
  assert.equal(items.length, 1);

  items = removeQuoteItem(items, 'skopan-butterfly');
  assert.equal(items.length, 0);
});

test('Iranian phone validation accepts Latin and Persian numerals and rejects invalid numbers', () => {
  assert.equal(validateIranPhone('09181234567'), true);
  assert.equal(validateIranPhone('۰۹۱۲-۳۴۵-۶۷۸۹'), true);
  assert.equal(validateIranPhone('08633000000'), true);
  assert.equal(validateIranPhone('12345'), false);
  assert.equal(validateIranPhone(''), false);
});

test('WhatsApp quote summary formats products and Persian digits cleanly', () => {
  assert.equal(toPersianDigits('2026'), '۲۰۲۶');
  assert.equal(normalizeDigits('۰۹۱۸۱۲۳۴۵۶۷'), '09181234567');

  const summary = formatWhatsAppQuoteSummary(
    [{ productId: 'skopan-butterfly', quantity: 3 }],
    PRODUCTS,
    { phone: '09181234567', city: 'تهران' }
  );

  assert.ok(summary.includes('اسکوپ پروانه‌ای اسکوپان'));
  assert.ok(summary.includes('۳ کارتن ۵۰۰ عددی'));
  assert.ok(summary.includes('تهران'));
  assert.ok(summary.includes('۰۹۱۸۱۲۳۴۵۶۷'));
});
