import { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { Product, Review, WorkingHour } from '../types';

interface ManageDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  reviews: Review[];
  workingHours: WorkingHour[];
  onUpdateProduct: (product: Product) => void;
  onUpdateReview: (review: Review) => void;
  onUpdateWorkingHour: (index: number, hour: WorkingHour) => void;
  onResetDefaults: () => void;
}

type ManageTab = 'products' | 'hours' | 'reviews';

export function ManageDrawer({
  open,
  onClose,
  products,
  reviews,
  workingHours,
  onUpdateProduct,
  onUpdateReview,
  onUpdateWorkingHour,
  onResetDefaults,
}: ManageDrawerProps) {
  const [tab, setTab] = useState<ManageTab>('products');

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="İçerik Yönetimi"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E8E2E3] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1F1213]">
              İçerik Yönetimi
            </h2>
            <p className="text-xs text-[#5A5052] mt-0.5">
              Değişiklikler bu tarayıcıda kaydedilir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yönetim panelini kapat"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F7F8F8] text-[#1F1213] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#E8E2E3] flex items-center gap-2">
          {(
            [
              { id: 'products', label: 'Ürünler & Fiyat' },
              { id: 'hours', label: 'Çalışma Saatleri' },
              { id: 'reviews', label: 'Yorumlar' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#007C85] text-white'
                  : 'bg-[#F7F8F8] text-[#3A3133] hover:bg-[#EEF7F8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {tab === 'products' &&
            products.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-[#E8E2E3] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#5A5052]">{product.category}</p>
                    <p className="font-semibold text-sm text-[#1F1213]">
                      {product.name}
                    </p>
                  </div>
                  <div className="w-28 shrink-0">
                    <label className="block text-[11px] text-[#5A5052] mb-1">
                      Fiyat (TL)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={product.price ?? ''}
                      placeholder="Girilmedi"
                      onChange={(e) => {
                        const raw = e.target.value;
                        onUpdateProduct({
                          ...product,
                          price: raw === '' ? null : Number(raw),
                        });
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2E3] text-sm tabular-nums focus:outline-none focus:border-[#007C85]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-[#5A5052] mb-1">
                    İçindekiler
                  </label>
                  <input
                    type="text"
                    value={product.ingredients}
                    onChange={(e) =>
                      onUpdateProduct({ ...product, ingredients: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2E3] text-xs focus:outline-none focus:border-[#007C85]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#5A5052] mb-1">
                    Alerjen Bilgisi
                  </label>
                  <input
                    type="text"
                    value={product.allergens}
                    onChange={(e) =>
                      onUpdateProduct({ ...product, allergens: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2E3] text-xs focus:outline-none focus:border-[#007C85]"
                  />
                </div>
              </div>
            ))}

          {tab === 'hours' &&
            workingHours.map((row, index) => (
              <div
                key={row.day}
                className="flex flex-col sm:flex-row sm:items-center gap-3 pb-4 border-b border-[#F0ECEC]"
              >
                <span className="w-24 text-sm font-semibold text-[#1F1213] shrink-0">
                  {row.day}
                </span>
                <input
                  type="text"
                  disabled={row.closed}
                  value={row.hours}
                  onChange={(e) =>
                    onUpdateWorkingHour(index, { ...row, hours: e.target.value })
                  }
                  placeholder="Örn. 09:00 - 23:00"
                  className="flex-1 px-3 py-2 rounded-lg border border-[#E8E2E3] text-sm disabled:bg-[#F7F8F8] disabled:text-[#8A8082] focus:outline-none focus:border-[#007C85]"
                />
                <label className="inline-flex items-center gap-1.5 text-xs text-[#5A5052] shrink-0 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(row.closed)}
                    onChange={(e) =>
                      onUpdateWorkingHour(index, {
                        ...row,
                        closed: e.target.checked,
                      })
                    }
                  />
                  <span>Kapalı</span>
                </label>
              </div>
            ))}

          {tab === 'reviews' &&
            reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl border border-[#E8E2E3] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    value={review.author}
                    onChange={(e) =>
                      onUpdateReview({ ...review, author: e.target.value })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-[#E8E2E3] text-sm font-semibold focus:outline-none focus:border-[#007C85]"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#5A5052] shrink-0 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!review.isDemo}
                      onChange={(e) =>
                        onUpdateReview({
                          ...review,
                          isDemo: !e.target.checked,
                          date: e.target.checked ? 'Google Yorumu' : 'Demo içerik',
                        })
                      }
                    />
                    <span>Gerçek yorum</span>
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={review.text}
                  onChange={(e) =>
                    onUpdateReview({ ...review, text: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E2E3] text-xs leading-relaxed focus:outline-none focus:border-[#007C85]"
                />
              </div>
            ))}
        </div>

        <div className="px-6 py-4 border-t border-[#E8E2E3] bg-[#F7F8F8] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE1018] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılanlara Sıfırla</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#1E191A] text-white text-xs font-semibold hover:bg-[#3A3133] transition-colors cursor-pointer"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
}
