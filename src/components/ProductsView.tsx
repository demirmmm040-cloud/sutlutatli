import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Plus,
  Search,
  Settings2,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/storeData';
import type { Product, ProductCategory } from '../types';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface ProductsViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenManage: () => void;
}

export function ProductsView({
  products,
  onSelectProduct,
  onAddToCart,
  onOpenManage,
}: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | ProductCategory>('Tümü');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLocaleLowerCase('tr-TR');
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLocaleLowerCase('tr-TR').includes(q) ||
        product.shortDescription.toLocaleLowerCase('tr-TR').includes(q) ||
        product.ingredients.toLocaleLowerCase('tr-TR').includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  return (
    <div>
      {/* Editorial Header Band */}
      <section className="bg-[#007C85] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B8F0F4] mb-2">
              Ürün Kataloğu
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Ürünler ve İçerikler
            </h1>
            <p className="mt-4 text-base text-white/90 leading-relaxed">
              Fotoğraflı öne çıkan lezzetlerimizi ve başlangıç kategorilerimizi
              inceleyin. İçerik, alerjen ve fiyat bilgileri işletmemiz
              tarafından güncellenebilir.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenManage}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#007C85] hover:bg-[#FFFBF8] text-sm font-bold transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap"
          >
            <Settings2 className="w-4 h-4" />
            <span>Fiyat ve İçerik Düzenle</span>
          </button>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        {/* Clean underline category filter & search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E6DDD8]">
          <div
            role="tablist"
            aria-label="Ürün kategorileri"
            className="flex flex-wrap items-center gap-2"
          >
            {(['Tümü', ...PRODUCT_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#BE1018] text-white'
                      : 'text-[#3A2829] hover:bg-[#FFFBF8] hover:text-[#BE1018]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#4D3B3C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tatlı veya içerik ara..."
              aria-label="Ürünlerde ara"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E6DDD8] bg-[#FFFBF8] text-sm text-[#1F1213] placeholder:text-[#7D6C6E] focus:outline-none focus:border-[#007C85]"
            />
          </div>
        </div>

        <p className="mt-5 text-xs text-[#4D3B3C] leading-relaxed max-w-3xl">
          Not: Fotoğraflı öne çıkan ürünler işletmeye ait gerçek görsellerdir.
          Diğer kategorilerdeki kalemler başlangıç şablonudur; güncel günlük
          menü ve alerjen teyidi için WhatsApp üzerinden bizimle iletişime
          geçiniz.
        </p>

        {filteredProducts.length === 0 ? (
          <div className="mt-14 py-16 text-center border-y border-[#E6DDD8]">
            <p className="font-display text-2xl font-bold text-[#1F1213]">
              Aramanızla eşleşen ürün bulunamadı
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tümü');
                setSearchTerm('');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#BE1018] text-white text-sm font-semibold cursor-pointer hover:bg-[#960B12] transition-colors"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#FAF5F1] cursor-pointer text-left transition-transform duration-300 group-hover:-translate-y-1"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackTitle={product.name}
                    fallbackSubtitle={`${product.category} · Başlangıç katalog kaydı`}
                    className={`w-full h-full ${
                      product.fitMode === 'cover'
                        ? 'object-cover'
                        : 'object-contain'
                    }`}
                  />
                </button>

                <div className="pt-5 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#007C85]">
                    {product.category} ·{' '}
                    {product.isRealPhoto ? 'Gerçek fotoğraf' : 'Temsili görsel'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-1 text-left cursor-pointer"
                  >
                    <h2 className="font-display text-2xl font-bold text-[#1F1213] group-hover:text-[#BE1018] transition-colors">
                      {product.name}
                    </h2>
                  </button>
                  <p className="mt-2 text-sm text-[#4D3B3C] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <dl className="mt-4 pt-3.5 border-t border-[#E6DDD8] space-y-1.5 text-xs text-[#4D3B3C]">
                    <div>
                      <dt className="font-semibold text-[#1F1213] inline">
                        İçindekiler:{' '}
                      </dt>
                      <dd className="inline">{product.ingredients}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#BE1018] inline">
                        Alerjen:{' '}
                      </dt>
                      <dd className="inline">{product.allergens}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-bold text-[#1F1213] tabular-nums">
                        {formatPrice(product.price)}
                      </p>
                      <p className="text-xs text-[#4D3B3C]">
                        / {product.unitLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#1F1213] text-[#1F1213] hover:bg-[#1F1213] hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ekle</span>
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          buildProductOrderMessage(product, 1),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#128C46] hover:underline whitespace-nowrap"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
