import { Instagram, MapPin, MessageCircle, Phone, Settings2 } from 'lucide-react';
import type { RouteId } from '../types';
import {
  BUSINESS_ADDRESS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenManage: () => void;
}

export function Footer({ onNavigate, onOpenManage }: FooterProps) {
  const linkClass =
    'text-sm text-white/75 hover:text-white transition-colors text-left cursor-pointer';

  return (
    <footer className="bg-[#1F1213] text-white">
      <div className="patisserie-stripe" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-4">
              <BrandLogo size="lg" className="w-16 h-16 ring-2 ring-white/20" />
              <div>
                <p className="font-display text-2xl font-bold text-white leading-tight">
                  Tatlı Rüyalar
                </p>
                <p className="text-xs text-[#6FD0D6] tracking-wide mt-0.5">
                  Sütlü Tatlılar · Gaziantep
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              En tatlı rüyalarınızın gerçeğe dönüştüğü yer. Günlük taze çıkan
              lezzetler ve sıcacık bir gülümseme.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white mb-5">
              Menü ve Sayfalar
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className={linkClass}
                >
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a
                  href="#/urunler"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('products');
                  }}
                  className={linkClass}
                >
                  Ürünler ve İçerikler
                </a>
              </li>
              <li>
                <a
                  href="#/mekan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('atmosphere');
                  }}
                  className={linkClass}
                >
                  Dükkan Ortamı
                </a>
              </li>
              <li>
                <a
                  href="#/ozel-siparis"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('special-orders');
                  }}
                  className={linkClass}
                >
                  Özel Gün Siparişleri
                </a>
              </li>
              <li>
                <a
                  href="#/hijyen"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('hygiene');
                  }}
                  className={linkClass}
                >
                  Hazırlık ve Hijyen
                </a>
              </li>
              <li>
                <a
                  href="#/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog');
                  }}
                  className={linkClass}
                >
                  Lezzet Rehberi
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white mb-5">
              İletişim
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6FD0D6] shrink-0 mt-1" />
                <span className="leading-relaxed">{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6FD0D6] shrink-0" />
                <a
                  href={PHONE_TEL_URL}
                  className="hover:text-white tabular-nums transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#6FD0D6] shrink-0" />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-display text-base font-semibold text-white mb-2">
              Ulaşın
            </h3>
            <a
              href={buildWhatsAppUrl(
                'Merhaba Tatlı Rüyalar Sütlü Tatlılar, bilgi ve sipariş için yazıyorum.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>Instagram</span>
            </a>
            <button
              type="button"
              onClick={onOpenManage}
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white transition-colors cursor-pointer self-start"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>İçerik Yönetimi</span>
            </button>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} Tatlı Rüyalar Sütlü Tatlılar. Tüm
            hakları saklıdır.
          </p>
          <p>Yeditepe, Şahinbey · Gaziantep</p>
        </div>
      </div>
    </footer>
  );
}
