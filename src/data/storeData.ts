import type {
  BlogPost,
  Product,
  ProductCategory,
  Review,
  WorkingHour,
} from '../types';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/S_tl__Tatl_lar_Logo_Rozeti_228b103a.png',
  patisserieShowcase:
    '/assets/aistudio/Her_G_n_Taptaze__Her_Lokmada_Mutluluk__Tatl__R_yalar__n_g_nl_k_yenilenen_patisserie_b_l_m_nde____7560e2b0.jpg',
  sogukBaklava:
    '/assets/aistudio/Bug_n_kendini___martma_g_n___Tatl__R_yalar_dan_vazge_emeyece_in_lezzetler____tatl_r_yalar_tatl__6bd74057.webp',
  raspberryCake:
    '/assets/aistudio/_ikolatan_n_en_yo_un_hali__taze_frambuazlar_n_ferahl___yla_bulu_tu.____Tatl__R_yalar_Pastanesi__1c5ef6be.webp',
  coffee:
    '/assets/aistudio/Mesele_hi_bir_zaman_sadece_kahve_olmad_.____Mesele__ayn__masan_n_etraf_nda_toplanmak__saatlerin__a62026c4.jpg',
  croissant:
    '/assets/aistudio/Kat_kat_lezzeti__alt_n_sar_s__g_r_n_m__ve_enfes_kokusuyla_kruvasanlar_m_z__g_n_n_ze_lezzet_kat_y_a1de8228.jpg',
  simit:
    '/assets/aistudio/__t_r___t_r_simitler__yumu_ac_k_po_a_alar_ve_birbirinden_lezzetli_unlu_mamullerimizle_g_ne_enfes_345c841f.jpg',
  kazandibi: '/src/assets/images/dessert_kazandibi_1798454518724.jpg',
  trilece: '/src/assets/images/dessert_trilece_1798454519215.jpg',
  magnolia: '/src/assets/images/dessert_magnolia_1798454519945.jpg',
  tiramisu: '/src/assets/images/dessert_tiramisu_1798454519461.jpg',
  firinSutlac: '/src/assets/images/dessert_firin_sutlac_1798454520364.jpg',
  celebrationPlatter:
    '/src/assets/images/dessert_celebration_platter_1798454521357.jpg',
  matchingCroissant:
    '/src/assets/images/matching_kruvasan_1798455014223.jpg',
  matchingSimit:
    '/src/assets/images/matching_simit_1798455015281.jpg',
};

export interface VideoReel {
  id: string;
  src: string;
  kicker: string;
  title: string;
  description: string;
  whatsappText: string;
}

export const FEATURED_VIDEOS: VideoReel[] = [
  {
    id: 'video-kazandibi',
    src: '/assets/aistudio/Gaziantep_te_Bir__lk__Jersey_s_t_n_n_e_siz_lezzeti__Antep_f_st___n_n_benzersiz_aromas_yla_bulu_u_67ec33e4.mp4',
    kicker: 'Jersey Sütlü · Kazandibi',
    title: 'Antep Fıstıklı Kazandibi',
    description:
      'Jersey sütü ve Antep fıstığıyla kazanında özenle yakılarak hazırlanan imza kazandibimiz.',
    whatsappText:
      'Merhaba Tatlı Rüyalar, Jersey sütlü Antep fıstıklı kazandibi hakkında bilgi ve sipariş almak istiyorum.',
  },
  {
    id: 'video-trilece',
    src: '/assets/aistudio/_ddia_Ediyoruz__Daha__yisini_Yemediniz__Yumu_ac_k_keki__tam_k_vam_nda_s_t__ve_enfes_karameliyle__848107cd.mp4',
    kicker: 'Karamelli & Fıstıklı · Trileçe',
    title: 'Günlük Taze Trileçe',
    description:
      'Yumuşacık keki, tam kıvamında sütü, karameli ve bol fıstıklı katmanıyla trileçelerimiz.',
    whatsappText:
      'Merhaba Tatlı Rüyalar, karamelli ve fıstıklı trileçe hakkında bilgi ve sipariş almak istiyorum.',
  },
  {
    id: 'video-magnolia',
    src: '/assets/aistudio/Her_g_n_taze_haz_rlanan__e_siz_lezzetiyle_damaklarda_iz_b_rakan_s_tl__tatl_lar_m_z_sizleri_bekli_75051cef.mp4',
    kicker: 'Magnolia · Sütlü Tatlılar',
    title: 'Her Gün Taze Kupa Lezzetleri',
    description:
      'İpeksi kreması, karamelli dokusu ve çıtır katmanlarıyla günlük doldurulan sütlü tatlılarımız.',
    whatsappText:
      'Merhaba Tatlı Rüyalar, günlük taze kupa sütlü tatlılarınız hakkında bilgi ve sipariş almak istiyorum.',
  },
];

export const LOCATION_VIDEO: VideoReel = {
  id: 'video-location-drone',
  src: '/assets/aistudio/Tatl__R_yalar_ailesi_olarak__sizi_mekan_m_z_n_b_y_leyici_atmosferine_davet_ediyoruz__Drone__ekim_b2dfaa65.mp4',
  kicker: 'Drone Çekimi · Yeditepe, Şahinbey',
  title: 'Konumumuz',
  description:
    'Gaziantep Üniversitesi ve Tramvay Yolu yakınındaki mekanımızı kuş bakışı, gündüz ve akşam görünümüyle keşfedin.',
  whatsappText:
    'Merhaba Tatlı Rüyalar, yol tarifi ve yeriniz hakkında bilgi almak istiyorum.',
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Sütlü Tatlılar',
  'Kazandibi',
  'Trileçe',
  'Magnolia',
  'Tiramisu',
  'Diğer Tatlılar',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'cikolatali-frambuazli-pasta',
    name: 'Çikolatalı Frambuazlı Pasta',
    category: 'Diğer Tatlılar',
    shortDescription:
      'Yoğun bitter çikolata parçaları ve taze frambuaz sosunun ferahlığıyla bir dilim mutluluk.',
    ingredients:
      'Kakaolu kek tabanı, çikolata kreması, bitter çikolata rendesi, frambuaz sosu ve meyvesi (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, süt ve süt ürünleri, yumurta, soya lesitini içerebilir.',
    price: null,
    unitLabel: 'dilim',
    image: BRAND_ASSETS.raspberryCake,
    fitMode: 'contain',
    isRealPhoto: true,
    featured: true,
    note: 'Günlük vitrin durumu ve bütün pasta siparişi için WhatsApp üzerinden teyit alınız.',
  },
  {
    id: 'soguk-baklava-fistikli',
    name: 'Fıstıklı Soğuk Baklava',
    category: 'Sütlü Tatlılar',
    shortDescription:
      'İnce yufka katmanları, serin sütlü şerbet, kakao tozu ve bol Antep fıstığı ile ferahlatıcı klasik lezzet.',
    ingredients:
      'İnce baklava yufkası, süt, toz şeker, tereyağı, Antep fıstığı, kakao tozu (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, süt ve süt ürünleri, sert kabuklu yemişler (Antep fıstığı).',
    price: null,
    unitLabel: 'porsiyon',
    image: BRAND_ASSETS.sogukBaklava,
    fitMode: 'contain',
    isRealPhoto: true,
    featured: true,
    note: 'Günlük stok ve tepsi siparişi için WhatsApp üzerinden teyit alınız.',
  },
  {
    id: 'patisserie-vitrin-seckisi',
    name: 'Günlük Patisserie Seçkisi',
    category: 'Diğer Tatlılar',
    shortDescription:
      'Vitrinimizde her gün yenilenen çikolata kaplı fıstıklı tatlılar, kakaolu kurabiyeler ve meyveli özel pastalar.',
    ingredients:
      'Çikolata kaplama, kek tabanı, krema, Antep fıstığı, mevsime göre taze meyve (çeşide göre değişir).',
    allergens: 'Gluten, süt ve süt ürünleri, yumurta, soya lesitini, sert kabuklu yemişler içerebilir.',
    price: null,
    unitLabel: 'porsiyon',
    image: BRAND_ASSETS.patisserieShowcase,
    fitMode: 'cover',
    isRealPhoto: true,
    featured: true,
    note: 'Günlük çıkan çeşitlerimiz için vitrin durumunu WhatsApp’tan öğrenebilirsiniz.',
  },
  {
    id: 'frambuazli-kruvasan',
    name: 'Frambuazlı Kremalı Kruvasan',
    category: 'Diğer Tatlılar',
    shortDescription:
      'Kat kat çıtır altın sarısı hamur, yumuşacık pastacı kreması ve taze frambuaz dokunuşu.',
    ingredients:
      'Buğday unu, tereyağı, süt, pastacı kreması, frambuaz, pudra şekeri (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, süt ve süt ürünleri, yumurta.',
    price: null,
    unitLabel: 'adet',
    image: BRAND_ASSETS.matchingCroissant,
    fitMode: 'cover',
    isRealPhoto: false,
    featured: true,
    note: 'Görsel, diğer tabak sunumlarıyla uyumlu temsili sunum fotoğrafıdır.',
  },
  {
    id: 'citir-simit-pogaca',
    name: 'Çıtır Simit ve Unlu Mamüller',
    category: 'Diğer Tatlılar',
    shortDescription:
      'Güne sıcak ve keyifli bir başlangıç için bol susamlı çıtır simitler ve yumuşacık poğaça çeşitleri.',
    ingredients:
      'Buğday unu, su, maya, tuz, pekmez, susam (ürün çeşidine göre güncellenebilir).',
    allergens: 'Gluten, susam. Çeşide göre süt ve yumurta içerebilir.',
    price: null,
    unitLabel: 'adet',
    image: BRAND_ASSETS.matchingSimit,
    fitMode: 'cover',
    isRealPhoto: false,
    featured: true,
    note: 'Görsel, diğer tabak sunumlarıyla uyumlu temsili sunum fotoğrafıdır.',
  },
  {
    id: 'taze-kahve-servisi',
    name: 'Kahve ve İçecek Çeşitleri',
    category: 'Diğer Tatlılar',
    shortDescription:
      'Aynı masanın etrafında uzun sohbetlere eşlik eden taze demlenmiş kahve seçeneklerimiz.',
    ingredients: 'Kavrulmuş kahve çekirdeği, su; tercihe göre süt (çeşide göre değişir).',
    allergens: 'Sütlü kahve tercihlerinde süt ve süt ürünleri içerir.',
    price: null,
    unitLabel: 'fincan',
    image: BRAND_ASSETS.coffee,
    fitMode: 'contain',
    isRealPhoto: true,
    featured: true,
  },
  {
    id: 'klasik-kazandibi',
    name: 'Antep Fıstıklı Kazandibi',
    category: 'Kazandibi',
    shortDescription:
      'Jersey sütüyle kazanında özenle yakılarak hazırlanan, karamelize dokulu ve Antep fıstıklı imza tatlı.',
    ingredients:
      'Jersey sütü, toz şeker, pirinç unu, nişasta, Antep fıstığı (işletme tarafından güncellenebilir).',
    allergens: 'Süt ve süt ürünleri, sert kabuklu yemişler (Antep fıstığı).',
    price: null,
    unitLabel: 'porsiyon',
    image: BRAND_ASSETS.kazandibi,
    fitMode: 'cover',
    isRealPhoto: false,
    note: 'Görsel temsilidir; yapım aşaması videomuz ana sayfada yer almaktadır.',
  },
  {
    id: 'karamelli-trilece',
    name: 'Karamelli Trileçe',
    category: 'Trileçe',
    shortDescription:
      'Üç sütlü yumuşak kek dokusu ve dengeli karamel sosuyla çay ve kahve saatlerinin sevilen lezzeti.',
    ingredients:
      'Yumurta, buğday unu, süt, krema, karamel sos, şeker (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, yumurta, süt ve süt ürünleri.',
    price: null,
    unitLabel: 'dilim',
    image: BRAND_ASSETS.trilece,
    fitMode: 'cover',
    isRealPhoto: false,
    note: 'Görsel temsilidir; güncel günlük çeşit için WhatsApp üzerinden teyit alınız.',
  },
  {
    id: 'meyveli-magnolia',
    name: 'Meyveli Magnolia',
    category: 'Magnolia',
    shortDescription:
      'İpeksi muhallebi, çıtır bisküvi kırıkları ve taze meyve dilimlerinin kat kat buluşması.',
    ingredients:
      'Süt, krema, yumurta sarısı, şeker, bisküvi, mevsime göre çilek veya muz (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, süt ve süt ürünleri, yumurta.',
    price: null,
    unitLabel: 'kupa',
    image: BRAND_ASSETS.magnolia,
    fitMode: 'cover',
    isRealPhoto: false,
    note: 'Görsel temsilidir; güncel günlük çeşit için WhatsApp üzerinden teyit alınız.',
  },
  {
    id: 'klasik-tiramisu',
    name: 'Tiramisu',
    category: 'Tiramisu',
    shortDescription:
      'Kahve aromalı yumuşak tabanı, hafif kreması ve ince kakao örtüsüyle dengeli bir tatlı molası.',
    ingredients:
      'Mascarpone veya labne bazlı krema, kedi dili / pandispanya, kahve, kakao (işletme tarafından güncellenebilir).',
    allergens: 'Gluten, süt ve süt ürünleri, yumurta.',
    price: null,
    unitLabel: 'porsiyon',
    image: BRAND_ASSETS.tiramisu,
    fitMode: 'cover',
    isRealPhoto: false,
    note: 'Görsel temsilidir; güncel günlük çeşit için WhatsApp üzerinden teyit alınız.',
  },
  {
    id: 'firin-sutlac',
    name: 'Fırın Sütlaç',
    category: 'Sütlü Tatlılar',
    shortDescription:
      'Üstü nar gibi kızarmış, serin servis edilen sade ve zamansız sütlü tatlı.',
    ingredients:
      'Süt, pirinç, toz şeker, nişasta (işletme tarafından güncellenebilir).',
    allergens: 'Süt ve süt ürünleri.',
    price: null,
    unitLabel: 'kase',
    image: BRAND_ASSETS.firinSutlac,
    fitMode: 'cover',
    isRealPhoto: false,
    note: 'Görsel temsilidir; güncel günlük çeşit için WhatsApp üzerinden teyit alınız.',
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'demo-1',
    author: 'Örnek Müşteri Değerlendirmesi 1',
    rating: 5,
    date: 'Demo içerik',
    topic: 'Lezzet',
    text: 'Buraya Google işletme profilinizden alınan gerçek bir lezzet yorumu eklenecektir. Örnek metin yalnızca tasarım görünümü için yer almaktadır.',
    isDemo: true,
  },
  {
    id: 'demo-2',
    author: 'Örnek Müşteri Değerlendirmesi 2',
    rating: 5,
    date: 'Demo içerik',
    topic: 'Hizmet',
    text: 'Buraya personelinizin güler yüzlü ve ilgili hizmeti hakkında gerçek bir müşteri deneyimi eklenecektir. İçerik Yönetim Panelinden düzenleyebilirsiniz.',
    isDemo: true,
  },
  {
    id: 'demo-3',
    author: 'Örnek Müşteri Değerlendirmesi 3',
    rating: 5,
    date: 'Demo içerik',
    topic: 'Ortam',
    text: 'Buraya dükkan atmosferi ve misafirperverliğiniz hakkında gerçek bir ziyaretçi değerlendirmesi eklenecektir.',
    isDemo: true,
  },
];

export const INITIAL_WORKING_HOURS: WorkingHour[] = [
  { day: 'Pazartesi', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Salı', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Çarşamba', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Perşembe', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Cuma', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Cumartesi', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
  { day: 'Pazar', hours: 'Bilgi eklenecek (Yönetim panelinden düzenleyin)' },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-trilece',
    src: BRAND_ASSETS.trilece,
    alt: 'Karamelli trileçe temsili sunum görseli',
    caption: 'Karamelli trileçe — hafif ve üç sütlü dengeli lezzet.',
  },
  {
    id: 'ig-magnolia',
    src: BRAND_ASSETS.magnolia,
    alt: 'Çilekli ve bisküvili magnolia temsili sunum görseli',
    caption: 'Kat kat meyveli ve ipeksi magnolia kupaları.',
  },
  {
    id: 'ig-tiramisu',
    src: BRAND_ASSETS.tiramisu,
    alt: 'Kakaolu tiramisu temsili sunum görseli',
    caption: 'Kahve molalarının klasik eşlikçisi tiramisu.',
  },
  {
    id: 'ig-sutlac',
    src: BRAND_ASSETS.firinSutlac,
    alt: 'Fırın sütlaç temsili sunum görseli',
    caption: 'Üstü nar gibi kızarmış geleneksel fırın sütlaç.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'kazandibi-nedir-nasil-yapilir',
    title: 'Kazandibi Nedir, Nasıl Yapılır?',
    seoTitle: 'Kazandibi Nedir, Nasıl Yapılır? | Tatlı Rüyalar Lezzet Rehberi',
    seoDescription:
      'Geleneksel sütlü tatlı kazandibinin kökeni, karamelize tabanının püf noktaları ve evde saklama önerileri.',
    excerpt:
      'İncecik karamelize yüzeyi ve hafif sütlü dokusuyla Osmanlı mutfağından günümüze uzanan kazandibinin hikâyesini ve inceliklerini keşfedin.',
    date: '14 Mart 2026',
    readTime: '4 dk okuma',
    category: 'Sütlü Tatlı Kültürü',
    sections: [
      {
        heading: 'Kazandibini Özel Kılan Doku',
        paragraphs: [
          'Kazandibi, Türk mutfağının en sevilen geleneksel sütlü tatlılarından biridir. Temelde sade bir sütlü muhallebi kıvamına sahip olsa da, tepsi tabanında kontrollü biçimde karamelize edilen ince tabakası tatlıya kendine özgü derin bir aroma ve kontrast kazandırır.',
          'İyi bir kazandibinde üst yüzey dengeli biçimde kızarmış olmalı, acı bir yanık tadı vermeden hafif karamel kokusu yaymalıdır. İç doku ise ne fazla katı ne de dağılacak kadar yumuşak olmalıdır.',
        ],
      },
      {
        heading: 'Hazırlık Sürecinde Dikkat Edilen Püf Noktaları',
        paragraphs: [
          'Sütlü tatlılarda malzeme dengesi her şeydir. Sütün tazeliği, şeker miktarının ölçülü tutulması ve sürekli karıştırarak topaklanmadan pişirilmesi kıvamın pürüzsüz olmasını sağlar.',
          'Pişen tatlı dinlendirilip soğutulduktan sonra dilimlenerek kıvrılır. Servis öncesinde buzdolabında yeterince beklemesi, hem dilimlerin formunu korur hem de sütlü ferahlığı öne çıkarır.',
        ],
      },
      {
        heading: 'Sunum Önerisi',
        paragraphs: [
          'Kazandibi sade olarak da başlı başına dengeli bir tatlıdır. Yanında şekersiz Türk kahvesi veya taze demlenmiş çay tercih edildiğinde karamel notaları çok daha net hissedilir.',
        ],
      },
    ],
    relatedCategories: ['Kazandibi', 'Sütlü Tatlılar'],
  },
  {
    slug: 'trilece-hakkinda-bilmeniz-gerekenler',
    title: 'Trileçe Hakkında Bilmeniz Gerekenler',
    seoTitle: 'Trileçe Hakkında Bilmeniz Gerekenler | Tatlı Rüyalar Rehberi',
    seoDescription:
      'Üç sütlü sünger kek dokusuyla sevilen trileçenin özellikleri, sos çeşitleri ve doğru servis sıcaklığı hakkında bilgiler.',
    excerpt:
      'Üç farklı süt dokusunu süngerimsi kekiyle buluşturan trileçe neden bu kadar hafif ve dengeli? Kısa bir lezzet rehberi.',
    date: '9 Mart 2026',
    readTime: '3 dk okuma',
    category: 'Sütlü Tatlı Kültürü',
    sections: [
      {
        heading: 'Trileçe İsmi Nereden Geliyor?',
        paragraphs: [
          'Trileçe adını “üç süt” anlamına gelen ifadeden alır. Yumuşak ve gözenekli pandispanya benzeri kekinin, süt ve krema dengesiyle hazırlanmış şerbeti içine çekmesi sayesinde ıslak ama ağır olmayan bir yapı oluşur.',
          'Balkanlar üzerinden Türkiye’de geniş bir hayran kitlesi edinen bu tatlı, özellikle soğuk tüketildiğinde ferah bir alternatif sunar.',
        ],
      },
      {
        heading: 'Karamel mi, Meyveli Sos mu?',
        paragraphs: [
          'Klasik karamel soslu trileçe en çok bilinen yorumdur. Tatlı ve hafif yanık şeker aroması sütlü keki tamamlar. Daha ekşimsi ve ferah bir bitiş isteyenler için frambuaz veya orman meyveli soslar da tercih edilebilmektedir.',
        ],
      },
      {
        heading: 'Tazelik ve Servis Sıcaklığı',
        paragraphs: [
          'Trileçe dolaptan çıktıktan sonra çok bekletilmeden, serin olarak servis edildiğinde en ideal tadı verir. Hava almayan kapalı kaplarda saklanması kekin kurumasını önler.',
        ],
      },
    ],
    relatedCategories: ['Trileçe', 'Sütlü Tatlılar'],
  },
  {
    slug: 'magnolia-tatlisinin-hikayesi',
    title: 'Magnolia Tatlısının Hikâyesi',
    seoTitle: 'Magnolia Tatlısının Hikâyesi | Tatlı Rüyalar Lezzet Rehberi',
    seoDescription:
      'Bisküvi, taze meyve ve ipeksi muhallebi katmanlarıyla modern klasik haline gelen magnolia tatlısı hakkında merak edilenler.',
    excerpt:
      'Kupa sunumu, ipeksi kreması ve mevsime göre değişen meyveleriyle magnolia tatlısı kısa sürede nasıl modern bir klasiğe dönüştü?',
    date: '4 Mart 2026',
    readTime: '3 dk okuma',
    category: 'Tatlı Hikâyeleri',
    sections: [
      {
        heading: 'Kupa İçinde Katmanlı Denge',
        paragraphs: [
          'Magnolia tatlısı, yumuşak muhallebi ile bisküvi kırıkları ve taze meyve dilimlerinin şeffaf kapta üst üste dizilmesiyle ortaya çıkan modern bir sütlü tatlı yorumudur. Her kaşıkta farklı dokuların aynı anda hissedilmesi sevilmesinin en büyük nedenidir.',
        ],
      },
      {
        heading: 'Mevsim Meyveleriyle Değişen Karakter',
        paragraphs: [
          'Çilek ve muz en klasik eşlikçilerdir; ancak mevsime göre frambuaz, böğürtlen veya kakao bisküvi çeşitleriyle farklı aromalar da yakalanabilir. Meyvenin doğal asiditesi, kremayı daha hafif algılatır.',
        ],
      },
      {
        heading: 'Ne Zaman Tüketilmeli?',
        paragraphs: [
          'Bisküvi katmanının dokusunu en iyi şekilde koruyabilmesi için magnolia hazırlandıktan sonraki ilk günler içinde, soğuk olarak tüketilmesi önerilir.',
        ],
      },
    ],
    relatedCategories: ['Magnolia', 'Sütlü Tatlılar'],
  },
  {
    slug: 'sutlu-tatlilar-nasil-saklanmali',
    title: 'Sütlü Tatlılar Nasıl Saklanmalı?',
    seoTitle: 'Sütlü Tatlılar Nasıl Saklanmalı? | Tatlı Rüyalar Rehberi',
    seoDescription:
      'Soğuk baklava, magnolia, trileçe ve sütlaç gibi sütlü tatlıları taze, güvenli ve lezzetli tutmanın pratik saklama yöntemleri.',
    excerpt:
      'Aldığınız sütlü tatlıların kıvamını, tazeliğini ve soğuk ferahlığını koruyabilmeniz için bilmeniz gereken pratik saklama ipuçları.',
    date: '25 Şubat 2026',
    readTime: '4 dk okuma',
    category: 'Saklama Önerileri',
    coverImage: BRAND_ASSETS.sogukBaklava,
    coverIsRealPhoto: true,
    sections: [
      {
        heading: 'Soğuk Zincir ve Hızlı Saklama',
        paragraphs: [
          'Sütlü tatlılar hassas içeriğe sahip olduğu için oda sıcaklığında uzun süre bekletilmemelidir. Satın aldıktan sonra en kısa sürede buzdolabına (genellikle +4 °C civarında) kaldırılması hem tazelik hem de gıda güvenliği açısından önemlidir.',
        ],
      },
      {
        heading: 'Kapalı Kutu Kullanın',
        paragraphs: [
          'Tatlılar buzdolabındaki diğer kokuları kolayca içine çekebilir. Bu nedenle tatlıyı kendi kutusunda ağzı kapalı şekilde ya da temiz, kapağı tam kapanan bir saklama kabında muhafaza etmek gerekir.',
        ],
      },
      {
        heading: 'Dondurucu Önerilir mi?',
        paragraphs: [
          'Çoğu sütlü muhallebi, sütlaç ve trileçe çözüldüğünde suyunu salıp dokusunu kaybedebilir. Bu yüzden sütlü tatlıları dondurmak yerine taze olarak alıp kısa sürede keyifle tüketmek en doğru yöntemdir.',
        ],
      },
    ],
    relatedCategories: ['Sütlü Tatlılar', 'Magnolia', 'Trileçe'],
  },
  {
    slug: 'tatli-secerken-nelere-dikkat-edilmeli',
    title: 'Tatlı Seçerken Nelere Dikkat Edilmeli?',
    seoTitle: 'Tatlı Seçerken Nelere Dikkat Edilmeli? | Tatlı Rüyalar',
    seoDescription:
      'Görünüm, tazelik, alerjen bilgileri ve dengeli şeker oranı açısından tatlı seçerken dikkat edilmesi gerekenler.',
    excerpt:
      'Günlük tatlı molası ya da misafir ikramı için seçim yaparken lezzet kadar tazelik ve alerjen bilgisini de gözetmenin yolları.',
    date: '18 Şubat 2026',
    readTime: '3 dk okuma',
    category: 'Tüketici Rehberi',
    coverImage: BRAND_ASSETS.patisserieShowcase,
    coverIsRealPhoto: true,
    sections: [
      {
        heading: 'Tazelik ve Vitrin Koşulları',
        paragraphs: [
          'Bir tatlının tazeliğini ilk olarak dokusundan ve vitrin sunumundan anlayabilirsiniz. Soğutmalı dolaplarda düzenli biçimde saklanan, üzeri kurumamış ve parlaklığını koruyan ürünler keyifli bir deneyim sunar.',
        ],
      },
      {
        heading: 'İçindekiler ve Alerjen Kontrolü',
        paragraphs: [
          'Özellikle süt, yumurta, gluten, susam veya Antep fıstığı gibi alerjenlere hassasiyeti olan misafirlerin sipariş vermeden önce ürün içeriğini sorması önemlidir. Çocuklara veya kalabalık misafir gruplarına ikram alırken bu bilgiyi paylaşmak rahat bir deneyim sağlar.',
        ],
      },
      {
        heading: 'Ortam ve Kişi Sayısına Göre Planlama',
        paragraphs: [
          'Doğum günü veya davet gibi buluşmalarda hem hafif sütlü alternatifleri hem de çikolatalı ya da fıstıklı seçenekleri bir arada sunmak her damak zevkine hitap etmenizi kolaylaştırır.',
        ],
      },
    ],
    relatedCategories: ['Sütlü Tatlılar', 'Diğer Tatlılar'],
  },
  {
    slug: 'kahvenin-yanina-hangi-tatli-yakisir',
    title: 'Kahvenin Yanına Hangi Tatlı Yakışır?',
    seoTitle: 'Kahvenin Yanına Hangi Tatlı Yakışır? | Tatlı Rüyalar',
    seoDescription:
      'Türk kahvesi, filtre kahve ve sütlü kahve çeşitlerine en çok yakışan tatlı eşleşmeleri rehberi.',
    excerpt:
      'Türk kahvesinden sütlü kahvelere, fincanınızın aromasını öne çıkaracak uyumlu tatlı eşleşmelerini keşfedin.',
    date: '10 Şubat 2026',
    readTime: '3 dk okuma',
    category: 'Kahve & Tatlı',
    coverImage: BRAND_ASSETS.coffee,
    coverIsRealPhoto: true,
    sections: [
      {
        heading: 'Türk Kahvesi ve Fıstıklı Lezzetler',
        paragraphs: [
          'Orta veya sade Türk kahvesinin yoğun aroması, fıstıklı soğuk baklava ve kakao notalı çikolatalı tatlılarla harika bir denge oluşturur. Kahvenin hafif acılığı tatlının şekerini yumuşatır.',
        ],
      },
      {
        heading: 'Filtre Kahve ve Hamur İşi Eşleşmesi',
        paragraphs: [
          'Tereyağlı ve kat kat dokulu frambuazlı kruvasan veya çıtır susamlı simit, özellikle sabah saatlerinde sade bir filtre kahve ya da taze çay ile çok uyumlu bir ikili oluşturur.',
        ],
      },
      {
        heading: 'Sütlü Kahveler ve Hafif Sütlü Tatlılar',
        paragraphs: [
          'Latte veya cappuccino gibi yumuşak içimli kahvelerin yanında meyveli magnolia, tiramisu ya da trileçe gibi dengeli sütlü tatlılar ağızda yorucu olmayan bir bitiş sunar.',
        ],
      },
    ],
    relatedCategories: ['Diğer Tatlılar', 'Tiramisu', 'Sütlü Tatlılar'],
  },
];
