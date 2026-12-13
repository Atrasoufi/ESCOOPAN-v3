import { MaterialFilterId, Product, ProductCategoryId } from '../data/products';

export interface QuoteItem {
  productId: string;
  quantity: number;
}

export interface QuoteCustomerInfo {
  phone: string;
  city: string;
  name?: string;
  notes?: string;
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function normalizeDigits(input: string): string {
  const persianMap: Record<string, string> = {
    '۰': '0',
    '۱': '1',
    '۲': '2',
    '۳': '3',
    '۴': '4',
    '۵': '5',
    '۶': '6',
    '۷': '7',
    '۸': '8',
    '۹': '9',
    '٠': '0',
    '١': '1',
    '٢': '2',
    '٣': '3',
    '٤': '4',
    '٥': '5',
    '٦': '6',
    '٧': '7',
    '٨': '8',
    '٩': '9',
  };
  return input.replace(/[۰-۹٠-٩]/g, (char) => persianMap[char] ?? char);
}

export function filterProducts(
  products: Product[],
  category: ProductCategoryId,
  material: MaterialFilterId,
  searchQuery = ''
): Product[] {
  const query = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesMaterial = material === 'all' || product.materials.includes(material);
    if (!matchesCategory || !matchesMaterial) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = [
      product.name,
      product.subtitle,
      product.summary,
      product.badgeText,
      ...product.materialLabels,
      ...product.highlights,
      ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function addQuoteItem(items: QuoteItem[], productId: string, delta = 1): QuoteItem[] {
  const safeDelta = Math.max(1, Math.floor(delta));
  const existing = items.find((item) => item.productId === productId);
  if (existing) {
    return items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + safeDelta }
        : item
    );
  }
  return [...items, { productId, quantity: safeDelta }];
}

export function updateQuoteItemQty(
  items: QuoteItem[],
  productId: string,
  quantity: number
): QuoteItem[] {
  if (quantity <= 0) {
    return items.filter((item) => item.productId !== productId);
  }
  return items.map((item) =>
    item.productId === productId
      ? { ...item, quantity: Math.floor(quantity) }
      : item
  );
}

export function removeQuoteItem(items: QuoteItem[], productId: string): QuoteItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function getTotalQuoteUnits(items: QuoteItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function validateIranPhone(rawPhone: string): boolean {
  const cleaned = normalizeDigits(rawPhone).replace(/[\s\-()]/g, '');
  return /^(?:\+98|0098|0)?9\d{9}$/.test(cleaned) || /^0[1-8]\d{9}$/.test(cleaned);
}

export function formatWhatsAppQuoteSummary(
  items: QuoteItem[],
  products: Product[],
  customer: QuoteCustomerInfo
): string {
  const lines: string[] = [
    'سلام، درخواست استعلام قیمت عمده از وب‌سایت اسکوپان:',
    '',
  ];

  items.forEach((item, index) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    lines.push(
      `${toPersianDigits(index + 1)}. ${product.name} — ${toPersianDigits(item.quantity)} ${product.unitLabel}`
    );
  });

  lines.push('');
  if (customer.name?.trim()) {
    lines.push(`نام / شرکت: ${customer.name.trim()}`);
  }
  lines.push(`شماره تماس: ${toPersianDigits(normalizeDigits(customer.phone.trim()))}`);
  lines.push(`شهر پروژه: ${customer.city.trim()}`);
  if (customer.notes?.trim()) {
    lines.push(`توضیحات: ${customer.notes.trim()}`);
  }

  return lines.join('\n');
}
