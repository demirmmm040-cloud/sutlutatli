import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import type { Product } from '../types';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1213]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFFBF8] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Detayı kapat"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#1F1213] hover:text-[#BE1018] shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:w-1/2 aspect-[4/5] md:aspect-auto bg-[#FAF5F1] shrink-0">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            fallbackSubtitle={`${product.category} · Başlangıç katalog kaydı`}
            className={`w-full h-full ${
              product.fitMode === 'cover' ? 'object-cover' : 'object-contain'
            }`}
          />
        </div>

        <div className="flex-1 p-7 sm:p-8 overflow-y-auto flex flex-col">
          <p className="text-xs font-semibold text-[#007C85] mb-1.5">
            {product.category} ·{' '}
            {product.isRealPhoto ? 'Gerçek fotoğraf' : 'Temsili görsel'}
          </p>

          <h2
            id="product-modal-title"
            className="font-display text-3xl font-bold text-[#1F1213]"
          >
            {product.name}
          </h2>

          <p className="mt-3 text-sm text-[#4D3B3C] leading-relaxed">
            {product.shortDescription}
          </p>

          <dl className="mt-5 space-y-3 text-sm border-y border-[#E6DDD8] py-4">
            <div>
              <dt className="font-bold text-[#1F1213]">İçindekiler</dt>
              <dd className="mt-0.5 text-[#4D3B3C] leading-relaxed">
                {product.ingredients}
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#BE1018]">Alerjen Bilgisi</dt>
              <dd className="mt-0.5 text-[#4D3B3C] leading-relaxed">
                {product.allergens}
              </dd>
            </div>
          </dl>

          {product.note && (
            <p className="mt-3 text-xs text-[#4D3B3C] leading-relaxed">
              {product.note}
            </p>
          )}

          <div className="mt-auto pt-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xl font-bold text-[#1F1213] tabular-nums">
                  {product.price && product.price > 0
                    ? formatPrice(product.price * quantity)
                    : 'Fiyat sorunuz'}
                </p>
                <p className="text-xs text-[#4D3B3C]">
                  {quantity} {product.unitLabel}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD8] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Adedi azalt"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#FAF5F1] text-[#1F1213] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Adedi artır"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#FAF5F1] text-[#1F1213] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="px-4 py-3 rounded-full bg-[#1F1213] text-white hover:bg-[#007C85] text-sm font-bold transition-colors cursor-pointer"
              >
                Listeye Ekle
              </button>
              <a
                href={buildWhatsAppUrl(
                  buildProductOrderMessage(product, quantity),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
