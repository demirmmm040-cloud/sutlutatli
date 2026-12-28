import { useEffect, useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import {
  BLOG_POSTS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_WORKING_HOURS,
} from './data/storeData';
import type {
  CartItem,
  Product,
  Review,
  RouteId,
  StoreState,
  WorkingHour,
} from './types';
import { buildWhatsAppUrl } from './utils/whatsapp';
import { AtmosphereView } from './components/AtmosphereView';
import { BlogView } from './components/BlogView';
import { CartDrawer } from './components/CartDrawer';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { HygieneView } from './components/HygieneView';
import { ManageDrawer } from './components/ManageDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductsView } from './components/ProductsView';
import { SpecialOrdersView } from './components/SpecialOrdersView';

const STORAGE_KEY = 'tatli-ruyalar-store-v3';

const ROUTE_HASH_MAP: Record<RouteId, string> = {
  home: '#/',
  products: '#/urunler',
  atmosphere: '#/mekan',
  'special-orders': '#/ozel-siparis',
  hygiene: '#/hijyen',
  blog: '#/blog',
  'blog-detail': '#/blog',
  contact: '#/iletisim',
};

const ROUTE_SEO: Record<
  Exclude<RouteId, 'blog-detail'>,
  { title: string; description: string }
> = {
  home: {
    title: 'Tatlı Rüyalar Sütlü Tatlılar – Gaziantep',
    description:
      'En tatlı rüyalarınızın gerçeğe dönüştüğü yer. Gaziantep Şahinbey’de günlük taze sütlü tatlılar, soğuk baklava, patisserie ürünleri ve WhatsApp’tan kolay sipariş.',
  },
  products: {
    title: 'Ürünler ve İçerikler | Tatlı Rüyalar Sütlü Tatlılar',
    description:
      'Sütlü tatlılar, kazandibi, trileçe, magnolia, tiramisu ve günlük patisserie seçkimizin içerik, alerjen ve sipariş bilgilerini inceleyin.',
  },
  atmosphere: {
    title: 'Dükkan Ortamı | Tatlı Rüyalar Sütlü Tatlılar',
    description:
      'Gaziantep Şahinbey’deki Tatlı Rüyalar Sütlü Tatlılar vitrin fotoğrafları, atmosferi ve misafirperver mekan deneyimi.',
  },
  'special-orders': {
    title: 'Doğum Günü ve Özel Gün Siparişleri | Tatlı Rüyalar',
    description:
      'Doğum günü, davet, kutlama ve toplu tatlı siparişleri için talep formunu doldurup WhatsApp üzerinden işletmemize kolayca ulaşın.',
  },
  hygiene: {
    title: 'Hazırlık Süreci ve Hijyen | Tatlı Rüyalar Sütlü Tatlılar',
    description:
      'Malzeme hazırlığından vitrin sunumuna günlük çalışma ve tazelik uygulamalarımızı şeffaf biçimde inceleyin.',
  },
  blog: {
    title: 'Lezzet Rehberi ve Blog | Tatlı Rüyalar Sütlü Tatlılar',
    description:
      'Kazandibi, trileçe, magnolia hikâyeleri, sütlü tatlı saklama yöntemleri ve kahve eşleşme rehberleri.',
  },
  contact: {
    title: 'İletişim ve Konum | Tatlı Rüyalar Sütlü Tatlılar',
    description:
      'Yeditepe, 85043 Nolu Sokak No:76A Şahinbey/Gaziantep adresi, telefon 0549 119 03 01, WhatsApp, Instagram ve çalışma saatleri.',
  },
};

function parseHash(hash: string): { route: RouteId; blogSlug: string | null } {
  const clean = hash.replace(/^#/, '') || '/';
  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '').split(/[?#]/)[0];
    if (BLOG_POSTS.some((p) => p.slug === slug)) {
      return { route: 'blog-detail', blogSlug: slug };
    }
    return { route: 'blog', blogSlug: null };
  }
  switch (clean) {
    case '/urunler':
      return { route: 'products', blogSlug: null };
    case '/mekan':
      return { route: 'atmosphere', blogSlug: null };
    case '/ozel-siparis':
      return { route: 'special-orders', blogSlug: null };
    case '/hijyen':
      return { route: 'hygiene', blogSlug: null };
    case '/blog':
      return { route: 'blog', blogSlug: null };
    case '/iletisim':
      return { route: 'contact', blogSlug: null };
    default:
      return { route: 'home', blogSlug: null };
  }
}

function loadStoreState(): StoreState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return {
        products: INITIAL_PRODUCTS,
        reviews: INITIAL_REVIEWS,
        workingHours: INITIAL_WORKING_HOURS,
      };
    }
    const parsed = JSON.parse(saved) as Partial<StoreState>;
    return {
      products:
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products
          : INITIAL_PRODUCTS,
      reviews:
        Array.isArray(parsed.reviews) && parsed.reviews.length > 0
          ? parsed.reviews
          : INITIAL_REVIEWS,
      workingHours:
        Array.isArray(parsed.workingHours) && parsed.workingHours.length > 0
          ? parsed.workingHours
          : INITIAL_WORKING_HOURS,
    };
  } catch {
    return {
      products: INITIAL_PRODUCTS,
      reviews: INITIAL_REVIEWS,
      workingHours: INITIAL_WORKING_HOURS,
    };
  }
}

export default function App() {
  const initialLocation = parseHash(window.location.hash);
  const [route, setRoute] = useState<RouteId>(initialLocation.route);
  const [blogSlug, setBlogSlug] = useState<string | null>(
    initialLocation.blogSlug,
  );
  const [store, setStore] = useState<StoreState>(loadStoreState);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash(window.location.hash);
      setRoute(parsed.route);
      setBlogSlug(parsed.blogSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist editable store state in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [store]);

  // Dynamic SEO title & meta description per route/article
  useEffect(() => {
    const activePost =
      route === 'blog-detail' && blogSlug
        ? BLOG_POSTS.find((p) => p.slug === blogSlug)
        : undefined;
    const seo = activePost
      ? { title: activePost.seoTitle, description: activePost.seoDescription }
      : ROUTE_SEO[route === 'blog-detail' ? 'blog' : route];

    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [route, blogSlug]);

  const navigate = (nextRoute: RouteId) => {
    setRoute(nextRoute);
    setBlogSlug(null);
    window.location.hash = ROUTE_HASH_MAP[nextRoute];
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectBlogPost = (slug: string | null) => {
    if (!slug) {
      setRoute('blog');
      setBlogSlug(null);
      window.location.hash = '#/blog';
    } else {
      setRoute('blog-detail');
      setBlogSlug(slug);
      window.location.hash = `#/blog/${slug}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { productId: product.id, quantity }];
    });
    setToast(`${product.name} sipariş listenize eklendi.`);
    window.setTimeout(() => setToast(null), 2400);
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E191A]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenManage={() => setManageOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            products={store.products}
            reviews={store.reviews}
            onNavigate={navigate}
            onSelectProduct={setSelectedProduct}
            onAddToCart={(product) => addToCart(product, 1)}
          />
        )}

        {route === 'products' && (
          <ProductsView
            products={store.products}
            onSelectProduct={setSelectedProduct}
            onAddToCart={(product) => addToCart(product, 1)}
            onOpenManage={() => setManageOpen(true)}
          />
        )}

        {route === 'atmosphere' && <AtmosphereView />}

        {route === 'special-orders' && <SpecialOrdersView />}

        {route === 'hygiene' && <HygieneView />}

        {(route === 'blog' || route === 'blog-detail') && (
          <BlogView
            selectedSlug={blogSlug}
            onSelectPost={selectBlogPost}
            onNavigate={navigate}
          />
        )}

        {route === 'contact' && (
          <ContactView
            workingHours={store.workingHours}
            onOpenManage={() => setManageOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenManage={() => setManageOpen(true)}
      />

      {/* Lightweight toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 px-5 py-2.5 rounded-full bg-[#1E191A] text-white text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Floating bottom-right actions: Basket (when items exist) + Mobile WhatsApp CTA */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5">
        {totalCartItems > 0 && (
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#BE1018] hover:bg-[#960B12] text-white text-sm font-bold shadow-lg transition-transform active:scale-95 cursor-pointer"
            aria-label={`Sipariş listesini aç (${totalCartItems} ürün)`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">{totalCartItems}</span>
          </button>
        )}

        <a
          href={buildWhatsAppUrl(
            'Merhaba Tatlı Rüyalar Sütlü Tatlılar, bilgi ve sipariş için yazıyorum.',
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile iletişime geç"
          className="md:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white shadow-lg transition-transform active:scale-95"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        products={store.products}
        onUpdateQuantity={updateCartQuantity}
        onClear={() => setCart([])}
      />

      <ManageDrawer
        open={manageOpen}
        onClose={() => setManageOpen(false)}
        products={store.products}
        reviews={store.reviews}
        workingHours={store.workingHours}
        onUpdateProduct={(updated: Product) =>
          setStore((prev) => ({
            ...prev,
            products: prev.products.map((p) =>
              p.id === updated.id ? updated : p,
            ),
          }))
        }
        onUpdateReview={(updated: Review) =>
          setStore((prev) => ({
            ...prev,
            reviews: prev.reviews.map((r) =>
              r.id === updated.id ? updated : r,
            ),
          }))
        }
        onUpdateWorkingHour={(index: number, hour: WorkingHour) =>
          setStore((prev) => ({
            ...prev,
            workingHours: prev.workingHours.map((h, i) =>
              i === index ? hour : h,
            ),
          }))
        }
        onResetDefaults={() => {
          setStore({
            products: INITIAL_PRODUCTS,
            reviews: INITIAL_REVIEWS,
            workingHours: INITIAL_WORKING_HOURS,
          });
          setToast('Varsayılan içerikler geri yüklendi.');
          window.setTimeout(() => setToast(null), 2400);
        }}
      />
    </div>
  );
}
