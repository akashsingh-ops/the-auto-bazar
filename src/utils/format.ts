import type { PartItem, SubmittedEnquiry } from '../types';

export const WHATSAPP_NUMBER = '919811045678';
export const DISPLAY_PHONE = '+91 98110 45678';
export const DISPLAY_EMAIL = 'support@theautobazaar.in';
export const DISPLAY_CITY = 'Kashmere Gate, New Delhi';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function formatPrimaryCarFit(part: PartItem): string {
  const first = part.fitment[0];
  if (!first) return 'Universal fit';
  const years = first.yearFrom === first.yearTo ? `${first.yearFrom}` : `${first.yearFrom}–${first.yearTo}`;
  return `${first.brand} ${first.model} (${years})`;
}

export function formatShortCarFit(part: PartItem): string {
  const first = part.fitment[0];
  if (!first) return 'Multi-model';
  const years = first.yearFrom === first.yearTo ? `${first.yearFrom}` : `${first.yearFrom}–${first.yearTo}`;
  const extra = part.fitment.length > 1 ? ` +${part.fitment.length - 1}` : '';
  return `${first.model} · ${years}${extra}`;
}

export function buildSinglePartWhatsAppUrl(part: PartItem, quantity = 1): string {
  const fit = formatPrimaryCarFit(part);
  const text = [
    `Hello The Auto Bazaar,`,
    `I would like to enquire about this part:`,
    `• ${part.name}`,
    `• Part code: ${part.sku}`,
    `• Car: ${fit}`,
    `• Quantity: ${quantity}`,
    `• Listed price: ${formatINR(part.price)} (MRP ${formatINR(part.mrp)})`,
    `Please share availability and delivery details.`,
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildEnquiryWhatsAppMessage(enquiry: SubmittedEnquiry): string {
  const lines = enquiry.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.sku}) × ${item.quantity} — ${formatINR(item.price * item.quantity)}`
  );
  return [
    `Hello The Auto Bazaar,`,
    `Enquiry No: ${enquiry.number}`,
    `Name: ${enquiry.customerName}`,
    `Phone: ${enquiry.phone}`,
    `Car: ${enquiry.carBrand} ${enquiry.carModel} ${enquiry.carYear}`.trim(),
    ``,
    `Parts requested:`,
    ...lines,
    ``,
    `Estimated Total: ${formatINR(enquiry.estimatedTotal)}`,
    enquiry.message ? `Note: ${enquiry.message}` : '',
    `Please confirm availability and delivery timeline.`,
  ]
    .filter((line, index, arr) => !(line === '' && arr[index - 1] === ''))
    .join('\n');
}

export function buildEnquiryWhatsAppUrl(enquiry: SubmittedEnquiry): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildEnquiryWhatsAppMessage(enquiry))}`;
}

export function generateEnquiryNumber(): string {
  const seq = Math.floor(1003 + Math.random() * 8990);
  return `AB-${seq}`;
}

export function formatReadableDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}
