import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { RouteId } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenManage: () => void;
}

const NAV_ITEMS: { id: RouteId; label: string; href: string }[] = [
  { id: 'products', label: 'Lezzetler', href: '#/urunler' },
  { id: 'atmosphere', label: 'Mekanımız', href: '#/mekan' },
  { id: 'special-orders', label: 'Özel Sipariş', href: '#/ozel-siparis' },
  { id: 'blog', label: 'Rehber', href: '#/blog' },
  { id: 'contact', label: 'İletişim', href: '#/iletisim' },
];

export function Header({ currentRoute, onNavigate, onOpenManage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: RouteId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-[#E6DDD8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007C85]"
        >
          <BrandLogo size="md" className="w-11 h-11" />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#007C85]">
            Tatlı Rüyalar
          </span>
        </a>

        {/* Zone 2: Refined single-line links */}
        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#1F1213]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.id ||
              (item.id === 'blog' && currentRoute === 'blog-detail');
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`nav-link-line py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007C85] ${
                  isActive
                    ? 'text-[#007C85] font-semibold'
                    : 'text-[#3A2829] hover:text-[#BE1018]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Crisp cherry-red primary order CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(
              'Merhaba Tatlı Rüyalar Sütlü Tatlılar, sipariş ve ürünler hakkında bilgi almak istiyorum.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#BE1018] hover:bg-[#960B12] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE1018]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Sipariş Ver</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#1F1213] hover:bg-[#FFFBF8] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#E6DDD8] bg-[#FFFBF8] px-5 py-6 space-y-1">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={`block py-3 border-b border-[#E6DDD8] text-base font-display font-semibold ${
              currentRoute === 'home' ? 'text-[#BE1018]' : 'text-[#1F1213]'
            }`}
          >
            Ana Sayfa
          </a>
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.id ||
              (item.id === 'blog' && currentRoute === 'blog-detail');
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block py-3 border-b border-[#E6DDD8] text-base font-display font-semibold ${
                  isActive ? 'text-[#BE1018]' : 'text-[#1F1213]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#/hijyen"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hygiene');
            }}
            className={`block py-3 border-b border-[#E6DDD8] text-base font-display font-semibold ${
              currentRoute === 'hygiene' ? 'text-[#BE1018]' : 'text-[#1F1213]'
            }`}
          >
            Hazırlık ve Hijyen
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenManage();
            }}
            className="w-full text-left py-3 text-sm font-medium text-[#4D3B3C]"
          >
            İçerik Yönetimi
          </button>
          <div className="pt-4">
            <a
              href={buildWhatsAppUrl(
                'Merhaba Tatlı Rüyalar Sütlü Tatlılar, sipariş vermek istiyorum.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp&apos;tan Sipariş Ver</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
