import { Camera, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS } from '../data/storeData';
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_LINK,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const REPRESENTATIVE_SPACES = [
  {
    number: '01.',
    title: 'İç Mekan Oturma Alanı',
    caption:
      'Aileler ve arkadaş grupları için sıcak masa düzeni. Gerçek iç mekan fotoğrafı yüklendiğinde bu alanda sergilenecektir.',
  },
  {
    number: '02.',
    title: 'Tatlı ve Kahve Köşesi',
    caption:
      'Günlük tatlı seçkisi ve taze kahvelerle uzun sohbetlere uygun oturma bölümü için görsel alanı.',
  },
  {
    number: '03.',
    title: 'Dekorasyon ve Ambiyans',
    caption:
      'Kırmızı, beyaz ve turkuaz marka kimliğimizi yansıtan iç dekorasyon fotoğrafları için ayrılmış bölüm.',
  },
];

export function AtmosphereView() {
  return (
    <div>
      <section className="bg-[#BE1018] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-white/80 mb-2">
            Dükkan Ortamı
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Aynı masanın etrafında tatlı sohbetler
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            Burada güzel tatlılar, samimi bir ortam ve keyifli bir mola var.
            Şahinbey Yeditepe&apos;de sizi ve sevdiklerinizi ağırlıyoruz.
          </p>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        {/* Real photos showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 aspect-[4/5] rounded-3xl overflow-hidden bg-[#FAF5F1]">
            <SafeImage
              src={BRAND_ASSETS.patisserieShowcase}
              alt="Tatlı Rüyalar patisserie vitrini gerçek fotoğraf"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#007C85] mb-1">
                İşletmeden gerçek kareler
              </p>
              <h2 className="font-display text-3xl font-bold text-[#1F1213]">
                Günlük yenilenen vitrinimiz
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4D3B3C] leading-relaxed">
                Her gün taze çıkan sütlü tatlılarımız, çikolatalı ve meyveli
                patisserie ürünlerimiz, çıtır unlu mamüllerimiz ve kahve
                servisimizle güler yüzle hizmet veriyoruz.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF5F1]">
                <SafeImage
                  src={BRAND_ASSETS.coffee}
                  alt="Tatlı Rüyalar kahve servisi"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#FAF5F1]">
                <SafeImage
                  src={BRAND_ASSETS.simit}
                  alt="Çıtır susamlı simit"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Honest representative interior slots */}
        <section className="mt-20 pt-14 border-t border-[#E6DDD8]">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#BE1018] mb-1.5">
              Temsili Alanlar
            </p>
            <h2 className="font-display text-3xl font-bold text-[#1F1213]">
              İç Mekan Fotoğraf Galerisi
            </h2>
            <p className="mt-2 text-sm text-[#4D3B3C] leading-relaxed">
              Dükkan içi oturma alanı ve dekorasyon fotoğrafları henüz
              paylaşılmadığı için aşağıdaki alanlar temsili olarak ayrılmıştır;
              gerçek işletme fotoğrafı gibi gösterilmemektedir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REPRESENTATIVE_SPACES.map((space) => (
              <div
                key={space.title}
                className="pt-6 border-t-2 border-dashed border-[#007C85]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-lg font-bold text-[#007C85]">
                      {space.number}
                    </span>
                    <Camera className="w-4 h-4 text-[#007C85]" />
                  </div>
                  <p className="text-xs text-[#4D3B3C] mb-1.5">
                    Temsili alan · Gerçek fotoğraf eklenecek
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#1F1213]">
                    {space.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#4D3B3C] leading-relaxed">
                  {space.caption}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E6DDD8] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#1F1213] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#BE1018] shrink-0" />
              <span>{BUSINESS_ADDRESS}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#007C85] hover:bg-[#006168] text-white text-sm font-semibold transition-colors"
              >
                Yol Tarifi Al
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Merhaba Tatlı Rüyalar, mekanınız hakkında bilgi almak istiyorum.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp&apos;tan Bilgi Alın</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
