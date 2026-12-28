import { Camera, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const PROCESS_STEPS = [
  {
    number: '01.',
    title: 'Malzeme Hazırlığı',
    description:
      'Günlük hazırlık öncesinde kullanılacak süt, un, fıstık, meyve ve diğer malzemeler kontrol edilerek porsiyonlanır.',
    slotLabel: 'Hazırlık masası fotoğrafı için alan',
  },
  {
    number: '02.',
    title: 'Tatlıların Hazırlanması',
    description:
      'Sütlü tatlılar ve patisserie çeşitleri kıvam ve pişirme dengesine özen gösterilerek hazırlanır.',
    slotLabel: 'Üretim alanı fotoğrafı için alan',
  },
  {
    number: '03.',
    title: 'Sunum Aşaması',
    description:
      'Hazırlanan ürünler düzenli ve iştah açıcı şekilde porsiyonlanarak servis vitrinine yerleştirilir.',
    slotLabel: 'Vitrin ve sunum fotoğrafı için alan',
  },
  {
    number: '04.',
    title: 'Ürünlerin Tazeliği',
    description:
      'Sütlü tatlıların serin ve taze kalabilmesi için uygun soğuk saklama koşullarında muhafaza edilmesine özen gösterilir.',
    slotLabel: 'Soğuk dolap düzeni fotoğrafı için alan',
  },
  {
    number: '05.',
    title: 'Temizlik ve Hijyen Uygulamaları',
    description:
      'Hazırlık tezgahlarının, vitrin camlarının ve sunum ekipmanlarının günlük düzenli temizliği yapılır.',
    slotLabel: 'Hijyen ve temizlik alanı fotoğrafı için alan',
  },
];

export function HygieneView() {
  return (
    <div>
      <section className="bg-[#007C85] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-[#B8F0F4] mb-2">
            Hazırlık Süreci ve Hijyen
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Her lokmada tazelik ve özen
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            Malzeme hazırlığından vitrin sunumuna kadar süren temel çalışma
            düzenimizi şeffaf biçimde paylaşıyoruz.
          </p>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="divide-y divide-[#E6DDD8] border-y border-[#E6DDD8]">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="py-9 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-8">
                <p className="font-display text-xl font-bold text-[#BE1018]">
                  {step.number}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#1F1213]">
                  {step.title}
                </h2>
                <p className="mt-2.5 text-base text-[#4D3B3C] leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>
              <div className="md:col-span-4 rounded-2xl border border-dashed border-[#007C85]/45 bg-[#FFFBF8] p-6 flex flex-col items-center justify-center text-center min-h-[120px]">
                <Camera className="w-5 h-5 text-[#007C85] mb-2" strokeWidth={1.6} />
                <p className="text-xs text-[#4D3B3C]">{step.slotLabel}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-sm text-[#4D3B3C] max-w-xl leading-relaxed">
            Bu sayfada yalnızca doğrulanabilir günlük çalışma adımlarımız yer
            almaktadır. Güncel içerik veya alerjen bilgisi için WhatsApp
            üzerinden bize ulaşabilirsiniz.
          </p>
          <a
            href={buildWhatsAppUrl(
              'Merhaba Tatlı Rüyalar, ürün içerikleri ve alerjen bilgileri hakkında bilgi almak istiyorum.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp&apos;tan Bilgi Alın</span>
          </a>
        </div>
      </div>
    </div>
  );
}
