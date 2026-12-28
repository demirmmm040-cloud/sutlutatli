import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Settings2,
} from 'lucide-react';
import { LOCATION_VIDEO } from '../data/storeData';
import type { WorkingHour } from '../types';
import { VideoCard } from './VideoCard';
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LINK,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

interface ContactViewProps {
  workingHours: WorkingHour[];
  onOpenManage: () => void;
}

export function ContactView({ workingHours, onOpenManage }: ContactViewProps) {
  return (
    <div>
      <section className="bg-[#007C85] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-[#B8F0F4] mb-2">
            İletişim ve Konum
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Bize kolayca ulaşın
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            Sipariş, ürün içeriği, özel gün organizasyonu veya yol tarifi için
            telefon, WhatsApp ve Instagram üzerinden bize ulaşabilirsiniz.
          </p>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#1F1213]">
                İşletme Bilgileri
              </h2>
              <div className="space-y-4 text-sm text-[#3A2829]">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#BE1018] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{BUSINESS_ADDRESS}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#007C85] shrink-0" />
                  <a
                    href={PHONE_TEL_URL}
                    className="font-bold tabular-nums text-[#007C85] hover:text-[#BE1018]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#BE1018] shrink-0" />
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#BE1018] hover:underline"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Merhaba Tatlı Rüyalar Sütlü Tatlılar, bilgi ve sipariş için yazıyorum.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Bilgi Alın</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#1F1213] text-[#1F1213] hover:bg-[#1F1213] hover:text-white text-sm font-semibold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E6DDD8]">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#007C85]" />
                  <h2 className="font-display text-2xl font-bold text-[#1F1213]">
                    Çalışma Saatleri
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onOpenManage}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#007C85] hover:text-[#BE1018] cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Düzenle</span>
                </button>
              </div>

              <dl className="divide-y divide-[#E6DDD8] text-sm">
                {workingHours.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <dt className="font-semibold text-[#1F1213] shrink-0">
                      {row.day}
                    </dt>
                    <dd className="text-right text-[#4D3B3C] tabular-nums">
                      {row.closed ? 'Kapalı' : row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex-1 min-h-[420px] rounded-3xl overflow-hidden border border-[#E6DDD8] bg-[#FAF5F1]">
              <iframe
                title="Tatlı Rüyalar Sütlü Tatlılar Google Harita Konumu"
                src={GOOGLE_MAPS_EMBED_URL}
                className="w-full h-full min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#4D3B3C]">{BUSINESS_ADDRESS}</p>
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#007C85] hover:text-[#BE1018]"
              >
                <MapPin className="w-4 h-4" />
                <span>Google Maps&apos;te Yol Tarifi Al</span>
              </a>
            </div>
          </div>
        </div>
        {/* Konumumuz Drone Video Section */}
        <section className="mt-16 pt-14 border-t border-[#E6DDD8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 max-w-sm mx-auto lg:mx-0 w-full">
              <VideoCard video={LOCATION_VIDEO} />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#BE1018]">
                Konumumuz
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1213]">
                Mekanımıza kuş bakışı göz atın
              </h2>
              <p className="text-base text-[#4D3B3C] leading-relaxed max-w-xl">
                Gaziantep Üniversitesi ve Tramvay Yolu yakınındaki şubemizi
                gündüz ve akşam atmosferiyle videodan inceleyebilir, yol tarifi
                için yukarıdaki haritayı kullanabilirsiniz.
              </p>
              <div className="pt-2">
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#007C85] hover:bg-[#006168] text-white text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Google Maps&apos;te Aç</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
