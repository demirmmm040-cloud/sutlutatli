import { useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import type { SpecialOrderFormData } from '../types';
import { buildSpecialOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const ORDER_TYPES = [
  'Doğum Günü Siparişi',
  'Özel Gün / Kutlama',
  'Toplu Sipariş / Tepsi',
  'Davet ve Organizasyon',
  'Diğer Talep',
];

const INITIAL_FORM: SpecialOrderFormData = {
  fullName: '',
  phone: '',
  orderType: ORDER_TYPES[0],
  eventDate: '',
  servingCount: '',
  notes: '',
};

const OCCASIONS = [
  {
    number: '01.',
    title: 'Doğum Günü Organizasyonları',
    text: 'Sevdiklerinizin doğum günlerine özel sütlü tatlı ve patisserie seçkileri.',
  },
  {
    number: '02.',
    title: 'Özel Gün Tatlı Siparişleri',
    text: 'Söz, nişan, yıldönümü ve aile buluşmalarınız için kişi sayısına uygun planlama.',
  },
  {
    number: '03.',
    title: 'Toplu Sipariş Talepleri',
    text: 'Ofis ikramları ve kalabalık davetler için tepsi veya porsiyon çözümleri.',
  },
  {
    number: '04.',
    title: 'Kutlamalar ve Davetler',
    text: 'Misafirlerinize ikram edeceğiniz günlük taze lezzetler için ön talep.',
  },
];

export function SpecialOrdersView() {
  const [form, setForm] = useState<SpecialOrderFormData>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Lütfen ad soyad bilginizi giriniz.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError('Lütfen geçerli bir telefon numarası giriniz.');
      return;
    }
    if (!form.eventDate) {
      setError('Lütfen istediğiniz sipariş tarihini seçiniz.');
      return;
    }
    if (!form.servingCount.trim()) {
      setError('Lütfen yaklaşık kişi veya porsiyon sayısını yazınız.');
      return;
    }

    setError('');
    setCopied(false);
    setSubmittedMessage(buildSpecialOrderMessage(form));
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-[#E6DDD8] bg-white text-sm text-[#1F1213] focus:outline-none focus:border-[#007C85]';

  return (
    <div>
      <section className="bg-[#BE1018] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-sm font-semibold text-white/80 mb-2">
            Doğum Günü ve Özel Gün Siparişleri
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Kutlamalarınızı tatlı bir anıya dönüştürelim
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
            Talep formunu doldurarak WhatsApp mesajınızı hazırlayın. Siparişiniz
            otomatik onaylanmaz; uygunluk, içerik ve fiyat işletmemiz tarafından
            teyit edilir.
          </p>
        </div>
      </section>
      <div className="patisserie-stripe" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        {/* Clean editorial occasion strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-14 border-b border-[#E6DDD8]">
          {OCCASIONS.map((item) => (
            <div key={item.number}>
              <p className="font-display text-lg font-bold text-[#007C85]">
                {item.number}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#1F1213]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-[#4D3B3C] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Form & Preview */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-5"
          >
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1F1213]">
                Sipariş Talep Formu
              </h2>
              <p className="mt-1.5 text-sm text-[#4D3B3C]">
                Bilgilerinizi girin, hazırlanan mesajı tek dokunuşla WhatsApp
                üzerinden gönderin.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="so-name"
                  className="block text-sm font-semibold text-[#1F1213] mb-1.5"
                >
                  Ad Soyad *
                </label>
                <input
                  id="so-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Örn. Ayşe Yılmaz"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="so-phone"
                  className="block text-sm font-semibold text-[#1F1213] mb-1.5"
                >
                  Telefon Numarası *
                </label>
                <input
                  id="so-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="05XX XXX XX XX"
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="so-type"
                  className="block text-sm font-semibold text-[#1F1213] mb-1.5"
                >
                  Sipariş Türü
                </label>
                <select
                  id="so-type"
                  value={form.orderType}
                  onChange={(e) => setForm({ ...form, orderType: e.target.value })}
                  className={inputClass}
                >
                  {ORDER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="so-date"
                  className="block text-sm font-semibold text-[#1F1213] mb-1.5"
                >
                  Sipariş Tarihi *
                </label>
                <input
                  id="so-date"
                  type="date"
                  required
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="so-count"
                className="block text-sm font-semibold text-[#1F1213] mb-1.5"
              >
                Kişi / Porsiyon Sayısı *
              </label>
              <input
                id="so-count"
                type="text"
                required
                value={form.servingCount}
                onChange={(e) => setForm({ ...form, servingCount: e.target.value })}
                placeholder="Örn. 15 kişilik veya 2 tepsi"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="so-notes"
                className="block text-sm font-semibold text-[#1F1213] mb-1.5"
              >
                Açıklama ve Özel İstekler
              </label>
              <textarea
                id="so-notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tercih ettiğiniz tatlılar, alerjen notu, teslim saati..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-[#BE1018] bg-[#FDF2F2] px-4 py-3 rounded-xl"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#BE1018] hover:bg-[#960B12] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Talep Mesajını Hazırla
            </button>
          </form>

          <aside className="lg:col-span-5 rounded-3xl bg-[#007C85] text-white p-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-white">
              {submittedMessage ? 'Mesajınız Hazır' : 'Nasıl İlerler?'}
            </h3>

            {submittedMessage ? (
              <>
                <pre className="whitespace-pre-wrap font-sans text-sm text-[#1F1213] bg-white rounded-2xl p-4 leading-relaxed">
                  {submittedMessage}
                </pre>
                <p className="text-xs text-white/85 leading-relaxed">
                  Siparişiniz henüz onaylanmamıştır. WhatsApp üzerinden bize
                  gönderdiğinizde müsaitlik ve fiyat teyidi için dönüş
                  yapılacaktır.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#128C46] hover:bg-[#0E7037] text-white text-sm font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp&apos;ta Gönder</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#007C85] text-sm font-bold cursor-pointer hover:bg-[#FFFBF8] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#128C46]" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <ol className="space-y-4 text-sm text-white/90 leading-relaxed">
                <li>
                  <span className="font-bold text-white">1. Formu doldurun.</span>{' '}
                  Tarih, kişi sayısı ve özel isteklerinizi belirtin.
                </li>
                <li>
                  <span className="font-bold text-white">
                    2. WhatsApp&apos;tan iletin.
                  </span>{' '}
                  Hazırlanan özet mesajı 0549 119 03 01 hattımıza gönderin.
                </li>
                <li>
                  <span className="font-bold text-white">
                    3. İşletme teyidiyle kesinleşsin.
                  </span>{' '}
                  İçerik, teslimat/gel-al saati ve fiyat teyidinden sonra
                  siparişiniz planlanır.
                </li>
              </ol>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
