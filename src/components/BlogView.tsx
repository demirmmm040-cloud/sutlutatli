import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { BLOG_POSTS } from '../data/storeData';
import type { BlogPost, RouteId } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface BlogViewProps {
  selectedSlug: string | null;
  onSelectPost: (slug: string | null) => void;
  onNavigate: (route: RouteId) => void;
}

export function BlogView({
  selectedSlug,
  onSelectPost,
  onNavigate,
}: BlogViewProps) {
  const activePost: BlogPost | undefined = selectedSlug
    ? BLOG_POSTS.find((post) => post.slug === selectedSlug)
    : undefined;

  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(
      0,
      3,
    );

    return (
      <article className="max-w-4xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <button
          type="button"
          onClick={() => onSelectPost(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#007C85] hover:text-[#BE1018] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Lezzet Rehberine Dön</span>
        </button>

        <header className="pb-8 border-b border-[#E6DDD8]">
          <p className="text-xs font-medium text-[#007C85] mb-3">
            {activePost.category} · {activePost.date} · {activePost.readTime}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1F1213] leading-tight">
            {activePost.title}
          </h1>
          <p className="mt-4 text-lg text-[#4D3B3C] leading-relaxed">
            {activePost.excerpt}
          </p>
        </header>

        {activePost.coverImage && (
          <div className="mt-8 aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden bg-[#FAF5F1]">
            <SafeImage
              src={activePost.coverImage}
              alt={activePost.title}
              className={`w-full h-full ${
                activePost.slug === 'tatli-secerken-nelere-dikkat-edilmeli'
                  ? 'object-cover'
                  : 'object-contain'
              }`}
            />
          </div>
        )}

        <div className="mt-12 space-y-8">
          {activePost.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1213]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base text-[#3A2829] leading-[1.85]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#BE1018] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Tatlı Rüyalar lezzetlerini denemek ister misiniz?
            </h3>
            <p className="mt-1 text-sm text-white/85">
              Günlük çeşitler ve sipariş bilgisi için bize ulaşın.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="px-5 py-2.5 rounded-full bg-white text-[#BE1018] text-sm font-bold cursor-pointer"
            >
              Ürünleri Gör
            </button>
            <a
              href={buildWhatsAppUrl(
                `Merhaba Tatlı Rüyalar, "${activePost.title}" yazınızı okudum; bilgi almak istiyorum.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <section className="mt-16 pt-10 border-t border-[#E6DDD8]">
          <h2 className="font-display text-2xl font-bold text-[#1F1213] mb-6">
            Diğer Rehber Yazıları
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
              <button
                key={post.slug}
                type="button"
                onClick={() => onSelectPost(post.slug)}
                className="text-left pt-4 border-t border-[#E6DDD8] hover:border-[#BE1018] transition-colors cursor-pointer"
              >
                <p className="text-xs text-[#007C85] mb-1">{post.date}</p>
                <h3 className="font-display text-lg font-bold text-[#1F1213] leading-snug">
                  {post.title}
                </h3>
              </button>
            ))}
          </div>
        </section>
      </article>
    );
  }

  return (
    <div>
      <section className="bg-[#BE1018] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-white/80 mb-2">
            Blog ve Lezzet Rehberi
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Tatlı kültürüne dair notlar
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            Sütlü tatlıların hikâyesi, doğru saklama yöntemleri ve kahve yanına
            en çok yakışan eşleşmeler.
          </p>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectPost(post.slug)}
                className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#FAF5F1] cursor-pointer text-left transition-transform duration-300 group-hover:-translate-y-1"
              >
                <SafeImage
                  src={post.coverImage}
                  alt={post.title}
                  fallbackTitle={post.title}
                  fallbackSubtitle={`${post.category} · ${post.readTime}`}
                  className={`w-full h-full ${
                    post.slug === 'tatli-secerken-nelere-dikkat-edilmeli'
                      ? 'object-cover'
                      : 'object-contain'
                  }`}
                />
              </button>

              <div className="pt-5 flex flex-col flex-1">
                <p className="text-xs font-medium text-[#007C85] mb-1.5">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPost(post.slug)}
                  className="text-left cursor-pointer"
                >
                  <h2 className="font-display text-2xl font-bold text-[#1F1213] group-hover:text-[#BE1018] transition-colors leading-snug">
                    {post.title}
                  </h2>
                </button>
                <p className="mt-2.5 text-sm text-[#4D3B3C] leading-relaxed">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPost(post.slug)}
                  className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#BE1018] hover:text-[#007C85] transition-colors cursor-pointer self-start"
                >
                  <span>Yazıyı Oku</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
