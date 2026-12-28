import { useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Star,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  FEATURED_VIDEOS,
  INSTAGRAM_GALLERY,
  LOCATION_VIDEO,
} from '../data/storeData';
import { VideoCard } from './VideoCard';
import type { Product, Review, RouteId } from '../types';
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  buildProductOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  products: Product[];
  reviews: Review[];
  onNavigate: (route: RouteId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function HomeView({
  products,
  reviews,
  onNavigate,
  onSelectProduct,
  onAddToCart,
}: HomeViewProps) {
  const posterShowcaseIds = [
    'cikolatali-frambuazli-pasta',
    'soguk-baklava-fistikli',
    'frambuazli-kruvasan',
    'citir-simit-pogaca',
  ];
  const posterProducts = posterShowcaseIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const kazandibi = products.find((p) => p.id === 'klasik-kazandibi');
  const menuBoardItems = products.filter((p) => !p.isRealPhoto);
  const videoTrackRef = useRef<HTMLDivElement | null>(null);

  const scrollVideos = (direction: 'left' | 'right') => {
    const el = videoTrackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.85, 360);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      {/* 1. FLAGSHIP FULL-BLEED CHERRY RED HERO */}
      <section className="relative bg-[#BE1018] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Brand identity & headline */}
            <div className="lg:col-span-6 space-y-7">
              <div className="flex items-center gap-4">
                <BrandLogo
                  size="xl"
                  className="w-20 h-20 md:w-24 md:h-24 ring-4 ring-white shadow-lg"
                />
                <div className="text-sm text-white/90 leading-snug">
                  <p className="font-semibold text-white">
                    Tatlı Rüyalar Sütlü Tatlılar
                  </p>
                  <p className="text-white/80">
                    Yeditepe, Şahinbey · Gaziantep
                  </p>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.9rem] font-bold tracking-tight text-white leading-[1.04]">
                En tatlı rüyalarınızın gerçeğe dönüştüğü yer.
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                Günlük taze çıkan lezzetler ve sıcacık bir gülümseme. Sütlü
                tatlılarımız, patisserie vitrinimiz ve kahve keyfimizle
                Gaziantep&apos;teyiz.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#BE1018] hover:bg-[#FFFBF8] text-sm font-bold transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <span>Lezzetlerimizi Keşfedin</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    'Merhaba Tatlı Rüyalar Sütlü Tatlılar, sipariş vermek istiyorum.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/80 text-white hover:bg-white hover:text-[#BE1018] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Sipariş Ver</span>
                </a>
              </div>
            </div>

            {/* Sculptural arch showcase with the real patisserie vitrine photo */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[490px] aspect-[4/5] rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-white p-2.5 shadow-2xl">
                <div className="w-full h-full rounded-t-[999px] rounded-b-[1.5rem] overflow-hidden">
                  <SafeImage
                    src={BRAND_ASSETS.patisserieShowcase}
                    alt="Tatlı Rüyalar günlük yenilenen patisserie vitrini"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature concentric logo stripe */}
      <div className="patisserie-stripe" aria-hidden="true" />

      {/* 1.5 MUTFAĞIMIZDAN VİDEOLAR (Horizontal right-scrollable Reels carousel) */}
      <section className="bg-[#FFFBF8] border-b border-[#E6DDD8] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#BE1018] mb-2">
                Mutfağımızdan Gerçek Videolar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F1213] leading-tight">
                Günlük Hazırlık Anlarımız
              </h2>
            </div>

            <div className="flex items-center gap-4 self-start md:self-auto">
              <p className="text-sm text-[#4D3B3C] max-w-xs leading-relaxed hidden sm:block">
                Diğer videoları görmek için sağa kaydırın.
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollVideos('left')}
                  aria-label="Önceki video"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6DDD8] bg-white text-[#1F1213] hover:border-[#007C85] hover:text-[#007C85] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollVideos('right')}
                  aria-label="Sonraki video"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6DDD8] bg-white text-[#1F1213] hover:border-[#007C85] hover:text-[#007C85] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={videoTrackRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 lg:max-w-[960px]"
          >
            {FEATURED_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="w-[80vw] sm:w-[340px] md:w-[360px] shrink-0 snap-start"
              >
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL LOOKBOOK (UN-CROPPED REAL POSTERS!) */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-[#E6DDD8]">
            <div>
              <p className="text-sm font-semibold text-[#007C85] mb-2">
                Gerçek fotoğraflarımızdan
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1213] leading-tight">
                Öne Çıkan Lezzetler
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#BE1018] hover:text-[#007C85] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Tüm ürünleri ve içerikleri gör</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* True portrait aspect-[4/5] lookbook — zero text or plate clipping */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {posterProducts.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FAF5F1] cursor-pointer transition-transform duration-300 group-hover:-translate-y-1"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full ${
                      product.fitMode === 'cover'
                        ? 'object-cover'
                        : 'object-contain'
                    }`}
                  />
                </button>

                <div className="pt-5 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#007C85]">
                    {product.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-1 text-left cursor-pointer"
                  >
                    <h3 className="font-display text-xl font-bold text-[#1F1213] group-hover:text-[#BE1018] transition-colors">
                      {product.name}
                    </h3>
                  </button>
                  <p className="mt-2 text-sm text-[#4D3B3C] leading-relaxed flex-1">
                    {product.shortDescription}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-[#E6DDD8] flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1F1213] tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        aria-label={`${product.name} sepete ekle`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#1F1213] hover:bg-[#FAF5F1] hover:text-[#007C85] transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          buildProductOrderMessage(product, 1),
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#128C46] hover:underline whitespace-nowrap"
                      >
                        <span>Sipariş</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WARM PORCELAIN SPOTLIGHT & BORDERLESS BAKERY MENU BOARD */}
      <section className="bg-[#FFFBF8] border-y border-[#E6DDD8] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Signature spotlight (Unique Kazandibi studio photo) */}
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] w-full max-w-md rounded-3xl overflow-hidden bg-white shadow-sm">
                <SafeImage
                  src={BRAND_ASSETS.kazandibi}
                  alt="Antep fıstıklı kazandibi temsili görseli"
                  className="w-full h-full object-cover"
                />
              </div>
              {kazandibi && (
                <div className="mt-6 max-w-md">
                  <p className="text-xs font-semibold text-[#BE1018]">
                    İmza Lezzet · Temsili görsel
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#1F1213]">
                    {kazandibi.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4D3B3C] leading-relaxed">
                    {kazandibi.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(kazandibi)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#007C85] hover:text-[#BE1018] transition-colors cursor-pointer"
                  >
                    <span>İçindekiler ve alerjen bilgisi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Clean editorial bakery menu list (no heavy card boxes!) */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#007C85] mb-2">
                Tatlı Seçkimiz
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1213] leading-tight">
                Sütlü Tatlı Menümüz
              </h2>
              <p className="mt-3 text-sm text-[#4D3B3C] leading-relaxed max-w-xl">
                Aşağıdaki kalemler başlangıç kataloğu olarak hazırlanmıştır.
                Güncel günlük menü ve fiyat bilgisi için tıklayıp detayları
                görebilir veya WhatsApp üzerinden teyit alabilirsiniz.
              </p>

              <div className="mt-8 divide-y divide-[#E6DDD8] border-y border-[#E6DDD8]">
                {menuBoardItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="text-left flex-1 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-xl font-bold text-[#1F1213] group-hover:text-[#BE1018] transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-xs text-[#007C85]">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#4D3B3C] leading-relaxed max-w-xl">
                        {item.shortDescription}
                      </p>
                    </button>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-sm font-semibold text-[#1F1213] tabular-nums">
                        {formatPrice(item.price)}
                      </span>
                      <a
                        href={buildWhatsAppUrl(buildProductOrderMessage(item, 1))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#128C46] hover:underline whitespace-nowrap"
                      >
                        <span>Sor / Sipariş</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#BE1018] hover:bg-[#960B12] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Kataloğun Tamamını Aç</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('hygiene')}
                  className="text-sm font-semibold text-[#1F1213] hover:text-[#007C85] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Hazırlık süreci ve hijyen
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL-BLEED LOGO TURQUOISE BAND: SPECIAL ORDERS & ATMOSPHERE */}
      <section className="bg-[#007C85] text-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#B8F0F4]">
                Doğum Günü ve Özel Gün Siparişleri
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-[1.08]">
                En özel günlerinize tatlı bir imza atalım.
              </h2>
              <p className="text-base text-white/90 leading-relaxed max-w-lg">
                Doğum günü kutlamaları, davetler, misafir ağırlamaları ve toplu
                sipariş taleplerinizi birkaç adımda WhatsApp üzerinden iletin.
                Tüm talepler işletmemiz tarafından tek tek teyit edilir.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-x-8 gap-y-4 text-sm text-white/95 border-t border-white/20">
                <p>01. Doğum Günü Organizasyonları</p>
                <p>02. Özel Gün Tatlı Siparişleri</p>
                <p>03. Toplu Tepsi &amp; Porsiyon</p>
                <p>04. Kutlamalar ve Davetler</p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('special-orders')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#007C85] hover:bg-[#FFFBF8] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Sipariş Oluşturun</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('atmosphere')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/70 text-white hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Mekanımızı İnceleyin</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-end">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white p-1.5 shadow-xl">
                <SafeImage
                  src={BRAND_ASSETS.celebrationPlatter}
                  alt="Doğum günü ve özel gün tatlı sunum tabağı (temsili görsel)"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white p-1.5 shadow-xl translate-y-4">
                <SafeImage
                  src={BRAND_ASSETS.coffee}
                  alt="Tatlı Rüyalar kahve servisi"
                  className="w-full h-full object-contain bg-[#FAF5F1] rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INSTAGRAM GALLERY (4 unique dessert studio shots — zero duplicates on Home!) */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#BE1018] mb-1.5">
                {INSTAGRAM_HANDLE}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1213]">
                Instagram&apos;da Tatlı Rüyalar
              </h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1213] hover:bg-[#BE1018] text-white text-sm font-semibold transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram&apos;da Bizi Takip Edin</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {INSTAGRAM_GALLERY.map((post) => (
              <a
                key={post.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF5F1] relative"
              >
                <SafeImage
                  src={post.src}
                  alt={post.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REVIEWS (Editorial open quotes — clearly marked Demo) */}
      <section className="bg-[#FFFBF8] border-t border-[#E6DDD8] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#007C85] mb-1.5">
                Müşteri Memnuniyeti
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1213]">
                Misafir Deneyimleri
              </h2>
            </div>
            {reviews.some((r) => r.isDemo) && (
              <p className="text-xs text-[#4D3B3C] max-w-sm">
                Gerçek Google yorumları henüz eklenmedi; aşağıdaki alanlar
                örnek (demo) olarak işaretlenmiştir ve İçerik Yönetimi
                panelinden güncellenebilir.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="pt-6 border-t-2 border-[#BE1018] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="flex items-center gap-0.5 text-[#BE1018]"
                      aria-label={`${review.rating} üzerinden 5 yıldız`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'fill-current' : 'text-[#E6DDD8]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#4D3B3C]">
                      {review.topic} ·{' '}
                      {review.isDemo ? 'Demo / Örnek' : review.date}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#1F1213] leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <p className="mt-5 text-sm font-semibold text-[#007C85]">
                  {review.author}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. KONUMUMUZ (Drone Video + Map Band) */}
      <section
        id="konumumuz"
        className="bg-white border-t border-[#E6DDD8] py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#BE1018] mb-2">
                Yeditepe, Şahinbey · Gaziantep
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F1213]">
                Konumumuz
              </h2>
            </div>
            <p className="text-sm text-[#4D3B3C] max-w-md leading-relaxed">
              Gaziantep Üniversitesi ve Tramvay Yolu yakınında, açık ve kapalı
              oturma alanlarımızla sizi bekliyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Drone location video (9:16 portrait) */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:mx-0 w-full">
              <VideoCard video={LOCATION_VIDEO} />
            </div>

            {/* Map + Address + Directions */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="min-h-[360px] lg:min-h-[430px] rounded-3xl overflow-hidden bg-[#FAF5F1] border border-[#E6DDD8]">
                <iframe
                  title="Tatlı Rüyalar Sütlü Tatlılar Konumu"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="w-full h-full min-h-[360px] lg:min-h-[430px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
                <div className="space-y-2 text-sm text-[#1F1213]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#BE1018] shrink-0 mt-0.5" />
                    <span>{BUSINESS_ADDRESS}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#007C85] shrink-0" />
                    <a
                      href={PHONE_TEL_URL}
                      className="font-bold tabular-nums hover:text-[#BE1018] transition-colors"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#007C85] hover:bg-[#006168] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Yol Tarifi Al</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#1F1213] text-[#1F1213] hover:bg-[#1F1213] hover:text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>İletişim &amp; Saatler</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
