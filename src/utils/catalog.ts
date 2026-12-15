import { ApplicationCategory, Product } from '../data/products';
import { CONTACT_CONFIG, Lang } from '../i18n/translations';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toLocalizedDigits(value: string | number, lang: Lang): string {
  const str = String(value);
  if (lang === 'en') return str;
  const table = lang === 'ar' ? ARABIC_DIGITS : PERSIAN_DIGITS;
  return str.replace(/\d/g, (digit) => table[Number(digit)] ?? digit);
}

export function normalizeDigitsToLatin(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));
}

export function filterProductsByCategory(
  products: Product[],
  category: ApplicationCategory
): Product[] {
  if (category === 'all') return products;
  return products.filter((product) => product.category === category);
}

export function validatePhoneNumber(rawPhone: string): boolean {
  const normalized = normalizeDigitsToLatin(rawPhone).replace(/[\s\-()+]/g, '');
  return /^\d{10,15}$/.test(normalized);
}

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
