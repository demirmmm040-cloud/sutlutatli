import type { CartItem, Product, SpecialOrderFormData } from '../types';

export const WHATSAPP_NUMBER = '905491190301';
export const PHONE_DISPLAY = '0549 119 03 01';
export const PHONE_TEL_URL = 'tel:+905491190301';
export const INSTAGRAM_HANDLE = '@tatliruyalarantep';
export const INSTAGRAM_URL = 'https://www.instagram.com/tatliruyalarantep/';
export const BUSINESS_ADDRESS =
  'Yeditepe, 85043 Nolu Sokak No:76A, 27470 Şahinbey/Gaziantep';
export const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Tatlı Rüyalar Sütlü Tatlılar, ' + BUSINESS_ADDRESS,
)}`;
export const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  BUSINESS_ADDRESS,
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export function formatPrice(price: number | null): string {
  if (price === null || Number.isNaN(price) || price <= 0) {
    return 'Fiyat sorunuz';
  }
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(price);
}

export function buildProductOrderMessage(product: Product, quantity = 1): string {
  const lines = [
    'Merhaba Tatlı Rüyalar Sütlü Tatlılar,',
    `Sipariş / bilgi almak istiyorum:`,
    `- Ürün: ${product.name} (${product.category})`,
    `- Adet / Porsiyon: ${quantity} ${product.unitLabel}`,
  ];
  if (product.price && product.price > 0) {
    lines.push(
      `- Liste fiyatı bilgisi: ${formatPrice(product.price * quantity)} (güncel fiyat teyidi rica ederim)`,
    );
  }
  lines.push('Uygunluk ve teslimat/gel-al bilgisi paylaşabilir misiniz?');
  return lines.join('\n');
}

export function buildCartOrderMessage(
  items: CartItem[],
  products: Product[],
): string {
  const lines = [
    'Merhaba Tatlı Rüyalar Sütlü Tatlılar,',
    'Aşağıdaki ürünler için sipariş ve teyit almak istiyorum:',
    '',
  ];

  let hasAllPrices = true;
  let total = 0;

  items.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    if (product.price && product.price > 0) {
      const lineTotal = product.price * item.quantity;
      total += lineTotal;
      lines.push(
        `• ${product.name} — ${item.quantity} ${product.unitLabel} (${formatPrice(lineTotal)})`,
      );
    } else {
      hasAllPrices = false;
      lines.push(
        `• ${product.name} — ${item.quantity} ${product.unitLabel} (fiyat teyidi)`,
      );
    }
  });

  lines.push('');
  if (hasAllPrices && total > 0) {
    lines.push(`Tahmini Toplam: ${formatPrice(total)}`);
  }
  lines.push(
    'Siparişimin teyidi, güncel fiyat ve hazırlık süresi hakkında bilgi alabilir miyim?',
  );
  return lines.join('\n');
}

export function buildSpecialOrderMessage(data: SpecialOrderFormData): string {
  const lines = [
    'Merhaba Tatlı Rüyalar Sütlü Tatlılar,',
    'Özel gün / toplu sipariş talebim bulunmaktadır:',
    '',
    `• Ad Soyad: ${data.fullName.trim()}`,
    `• Telefon: ${data.phone.trim()}`,
    `• Sipariş Türü: ${data.orderType}`,
    `• Sipariş Tarihi: ${data.eventDate || 'Belirtilmedi'}`,
    `• Kişi / Porsiyon Sayısı: ${data.servingCount.trim() || 'Belirtilmedi'}`,
  ];
  if (data.notes.trim()) {
    lines.push(`• Açıklama / Özel İstekler: ${data.notes.trim()}`);
  }
  lines.push('');
  lines.push(
    'Not: Bu mesaj sipariş talebidir. Uygunluk, içerik ve fiyat teyidi için dönüşünüzü bekliyorum.',
  );
  return lines.join('\n');
}
