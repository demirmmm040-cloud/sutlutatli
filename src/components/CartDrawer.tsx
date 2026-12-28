import { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, Product } from '../types';
import {
  buildCartOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from '../utils/whatsapp';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  products: Product[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  products,
  onUpdateQuantity,
  onClear,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const detailedItems = items
    .map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }))
    .filter((entry): entry is { productId: string; quantity: number; product: Product } =>
      Boolean(entry.product),
    );

  const hasAllPrices =
    detailedItems.length > 0 &&
    detailedItems.every((e) => e.product.price !== null && e.product.price > 0);
  const totalAmount = hasAllPrices
    ? detailedItems.reduce(
        (sum, e) => sum + (e.product.price || 0) * e.quantity,
        0,
      )
    : 0;

  const whatsappMessage = buildCartOrderMessage(items, products);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sipariş listesi"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E8E2E3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#BE1018]" />
            <h2 className="font-display text-xl font-bold text-[#1F1213]">
              Sipariş Listeniz
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sepeti kapat"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F7F8F8] text-[#1F1213] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {detailedItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl font-bold text-[#1F1213]">
                Listeniz şu an boş
              </p>
              <p className="mt-2 text-sm text-[#5A5052]">
                Ürünler sayfasından beğendiğiniz tatlıları ekleyip tek mesajla
                WhatsApp&apos;tan sipariş oluşturabilirsiniz.
              </p>
            </div>
          ) : (
            detailedItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-start justify-between gap-4 pb-4 border-b border-[#F0ECEC]"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-[#1F1213]">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#5A5052] mt-0.5 tabular-nums">
                    {product.price && product.price > 0
                      ? `${formatPrice(product.price)} / ${product.unitLabel}`
                      : `Fiyat teyidi · ${product.unitLabel}`}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2E3] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, -1)}
                    aria-label={`${product.name} azalt`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#F7F8F8] text-[#1F1213] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-xs font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQuantity(product.id, 1)}
                    aria-label={`${product.name} artır`}
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#F7F8F8] text-[#1F1213] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E8E2E3] bg-[#F7F8F8] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5A5052]">
                {hasAllPrices ? 'Tahmini Toplam' : 'Fiyat Durumu'}
              </span>
              <span className="font-bold text-[#1F1213] tabular-nums">
                {hasAllPrices
                  ? formatPrice(totalAmount)
                  : 'WhatsApp teyidi ile belirlenir'}
              </span>
            </div>

            <p className="text-xs text-[#5A5052] leading-relaxed">
              Siparişiniz otomatik onaylanmaz; WhatsApp üzerinden işletmemizle
              teyitleştiğinizde hazırlanır.
            </p>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ile Sipariş Oluştur</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#CBD6D8] bg-white text-xs font-semibold text-[#1E191A] hover:border-[#007C85] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1A8F48]" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Mesajı Kopyala</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#D6151C] hover:bg-[#FDF3F3] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Temizle</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
