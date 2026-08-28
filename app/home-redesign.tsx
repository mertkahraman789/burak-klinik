"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Send,
  Star,
} from "lucide-react";
import { FAQ_ITEMS } from "@/lib/site-content";

type Review = {
  id: string;
  name: string;
  comment: string;
  rating: string;
};

const DEFAULT_REVIEWS: Review[] = [
  {
    id: "default-1",
    name: "Tuğba İncesoy",
    comment: "Burak hoca işinin ehli ve çok anlayışlı bir doktor, sıkıntılı dişleri ve süreçleri kolaylıkla atlatmamıza yardımcı oluyor iyi ki böyle güvenilir bir diş hekimi nizipte var .",
    rating: "5",
  },
  {
    id: "default-2",
    name: "Ayse Göbelek",
    comment: "6 yaşında kızımın dişlerini yaptırdık. Sedasyon yöntemi uyutup 3dolgu 3 kanal tedavisi yaptılar. Çok memnun kaldık",
    rating: "5",
  },
  {
    id: "default-3",
    name: "Sultan Sarı",
    comment: "İlginiz emeğiniz için tesekkür ederim.5yaşındaki kızıma sedasyon yöntemi ile 8kanal tedavisi yapıldı .memnun kaldık tavsiye ederim",
    rating: "5",
  },
  {
    id: "default-4",
    name: "Müslüm Bozkurt",
    comment: "İşinin ehli bir diş hekimi",
    rating: "5",
  },
];

const TREATMENT_LINKS = [
  {
    slug: "implant-tedavisi-nizip",
    name: "İmplant Tedavisi",
    description: "Eksik dişler için kemik yapısı ve genel sağlık durumu değerlendirilerek planlanan tedavi.",
  },
  {
    slug: "gulus-tasarimi-nizip",
    name: "Gülüş Tasarımı",
    description: "Diş, diş eti, yüz oranları ve kişisel beklentilerin birlikte ele alındığı planlama.",
  },
  {
    slug: "zirkonyum-kaplama-nizip",
    name: "Zirkonyum Kaplama",
    description: "Diş dokusu, kapanış ve estetik beklentilere göre değerlendirilen kaplama seçeneği.",
  },
  {
    slug: "dis-beyazlatma-nizip",
    name: "Diş Beyazlatma",
    description: "Diş ve diş eti sağlığı kontrolünün ardından hekim gözetiminde uygulanan işlem.",
  },
  {
    slug: "kanal-tedavisi-nizip",
    name: "Kanal Tedavisi",
    description: "Enfekte dokunun uzaklaştırılması ve doğal dişin ağızda tutulmasına yönelik tedavi.",
  },
  {
    slug: "yaprak-porselen-nizip",
    name: "Yaprak Porselen",
    description: "Uygun vakalarda dişlerin ön yüzeyine uygulanan ince porselen restorasyonlar.",
  },
] as const;

export default function Home() {
  const router = useRouter();
  const [apiReviews, setApiReviews] = useState<Review[]>([]);
  const [currentReview, setCurrentReview] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState("");
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    fetch("/api/reviews")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: unknown) => {
        if (Array.isArray(data)) setApiReviews(data as Review[]);
      })
      .catch(() => setApiReviews([]));
  }, []);

  const allReviews = [...DEFAULT_REVIEWS, ...apiReviews];
  const activeReview = allReviews[currentReview] ?? allReviews[0];

  const showPreviousReview = () => {
    setCurrentReview((current) => (current - 1 + allReviews.length) % allReviews.length);
  };

  const showNextReview = () => {
    setCurrentReview((current) => (current + 1) % allReviews.length);
  };

  const handleReviewSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: reviewerName,
          comment: reviewText,
          rating: rating.toString(),
          website,
          consent: hasConsent,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Yorum gönderilemedi.");
      }

      setReviewerName("");
      setReviewText("");
      setWebsite("");
      setHasConsent(false);
      router.push("/tesekkurler");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Yorum gönderilemedi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-700">
      <a
        aria-label="WhatsApp üzerinden randevu ve bilgi alın"
        href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Randevu%20ve%20tedaviler%20hakkında%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-3.5 text-white shadow-lg transition-colors hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:bottom-6 sm:right-6 sm:px-4"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-[#f8faf9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <a href="#ana-icerik" aria-label="Ana sayfaya dön" className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Dt. Burak <span className="font-normal text-teal-700">Bozkurt</span>
          </a>
          <nav aria-label="Ana menü" className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#hekim" className="hover:text-teal-800">Hekim</a>
            <a href="#tedaviler" className="hover:text-teal-800">Tedaviler</a>
            <a href="#yorumlar" className="hover:text-teal-800">Yorumlar</a>
            <a href="#sss" className="hover:text-teal-800">SSS</a>
          </nav>
          <a href="#iletisim" className="inline-flex min-h-10 items-center border-b-2 border-teal-700 px-1 text-sm font-bold text-slate-900 hover:text-teal-800">
            İletişim
          </a>
        </div>
        <nav aria-label="Mobil menü" className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-5 pb-3 text-sm font-semibold text-slate-600 md:hidden">
          <a href="#hekim" className="whitespace-nowrap">Hekim</a>
          <a href="#tedaviler" className="whitespace-nowrap">Tedaviler</a>
          <a href="#yorumlar" className="whitespace-nowrap">Yorumlar</a>
          <a href="#sss" className="whitespace-nowrap">SSS</a>
        </nav>
      </header>

      <main id="ana-icerik">
        <section className="border-b border-slate-200 px-5 sm:px-6">
          <div className="mx-auto grid min-h-[640px] max-w-7xl items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:py-24">
            <div className="max-w-4xl">
              <p className="mb-6 text-sm font-bold tracking-[0.12em] text-teal-800">DİŞ HEKİMİ · NİZİP</p>
              <h1 className="max-w-4xl text-[2.65rem] font-bold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl">
                Tedavinizi anlayarak, birlikte planlayın.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Dt. Burak Bozkurt, muayene bulgularını açıklar; seçenekleri, beklentileri ve ağız sağlığınızı birlikte değerlendirir.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Müsait%20bir%20zamanınız%20için%20muayene%20randevusu%20oluşturmak%20istiyorum." target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20">
                  <CalendarHeart size={18} aria-hidden="true" /> Randevu oluşturun
                </a>
                <a href="#tedaviler" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-slate-800 hover:text-teal-800">
                  Tedavileri inceleyin <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="border-l-2 border-teal-700 pl-6 sm:pl-8" aria-label="Klinik özeti">
              <p className="text-sm font-bold text-slate-900">Dt. Burak Bozkurt</p>
              <p className="mt-1 text-sm text-slate-500">10 yılı aşan mesleki deneyim</p>
              <dl className="mt-8 space-y-6 text-sm">
                <div>
                  <dt className="font-bold text-slate-900">Klinik</dt>
                  <dd className="mt-1 leading-6 text-slate-600">Fatih Sultan Mah., Yaprak Sk. No:1/A<br />Nizip / Gaziantep</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-900">Çalışma saatleri</dt>
                  <dd className="mt-1 text-slate-600">Pazartesi–Cumartesi, 09:00–18:00</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="hekim" className="scroll-mt-28 bg-white px-5 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[minmax(180px,0.45fr)_minmax(0,1.55fr)]">
            <p className="text-sm font-bold tracking-[0.12em] text-teal-800">HEKİM YAKLAŞIMI</p>
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">Önce dinlemek, sonra açıklamak.</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Muayenede şikâyetiniz, ağız ve diş sağlığınız bir bütün olarak değerlendirilir. Tedavi seçeneklerinin faydaları, sınırları ve bakım gereksinimleri anlaşılır biçimde paylaşılır; kişisel planınız klinik bulgulara göre oluşturulur.
              </p>
              <Link href="/dt-burak-bozkurt" className="mt-7 inline-flex items-center gap-2 border-b border-teal-700 pb-1 text-sm font-bold text-teal-800 hover:text-teal-950">
                Dt. Burak Bozkurt hakkında <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="tedaviler" className="scroll-mt-28 border-y border-slate-200 px-5 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-[minmax(180px,0.45fr)_minmax(0,1.55fr)]">
              <p className="text-sm font-bold tracking-[0.12em] text-teal-800">TEDAVİLER</p>
              <div>
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">Ağız ve diş sağlığı hizmetleri</h2>
                <p className="mt-4 max-w-2xl leading-7 text-slate-600">Uygun tedavi; şikâyet, muayene bulguları ve kişisel gereksinimler birlikte değerlendirilerek belirlenir.</p>
              </div>
            </div>
            <div className="mt-12 grid border-t border-slate-300 md:grid-cols-2 md:gap-x-12">
              {TREATMENT_LINKS.map((treatment) => (
                <Link key={treatment.slug} href={`/tedaviler/${treatment.slug}`} className="group grid min-h-36 grid-cols-[1fr_auto] gap-5 border-b border-slate-300 py-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 group-hover:text-teal-800">{treatment.name}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">{treatment.description}</p>
                  </div>
                  <ArrowRight className="mt-1 text-teal-700 transition-transform group-hover:translate-x-1" size={20} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="yorumlar" className="scroll-mt-28 bg-slate-950 px-5 py-16 text-white sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.75fr)] lg:gap-20">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-teal-400">ZİYARETÇİ YORUMLARI</p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Paylaşılan deneyimler</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-400">Aşağıdaki ifadeler ziyaretçilerin kendi gönderdiği yorumlardan alınmıştır.</p>

              {activeReview && (
                <figure className="mt-10 border-y border-slate-700 py-8">
                  <div className="flex gap-1" aria-label={`${activeReview.rating} yıldız`}>
                    {Array.from({ length: Number(activeReview.rating) || 5 }).map((_, index) => (
                      <Star key={index} size={17} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-6 text-xl font-medium leading-8 text-slate-100 sm:text-2xl sm:leading-9">“{activeReview.comment}”</blockquote>
                  <figcaption className="mt-6 text-sm font-bold text-teal-300">{activeReview.name}</figcaption>
                </figure>
              )}

              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-500">{currentReview + 1} / {allReviews.length}</p>
                <div className="flex gap-2">
                  <button type="button" onClick={showPreviousReview} aria-label="Önceki yorum" className="flex h-11 w-11 items-center justify-center border border-slate-700 text-slate-300 hover:border-teal-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={showNextReview} aria-label="Sonraki yorum" className="flex h-11 w-11 items-center justify-center border border-slate-700 text-slate-300 hover:border-teal-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-teal-600 pt-7 lg:border-l lg:border-t-0 lg:border-slate-700 lg:pl-10 lg:pt-0">
              <h2 className="text-xl font-bold">Deneyiminizi paylaşın</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">Yorumlar yayımlanmadan önce incelenir.</p>
              <form onSubmit={handleReviewSubmit} className="mt-7 space-y-5">
                <div>
                  <p id="rating-label" className="mb-2 block text-sm font-medium text-slate-300">Puanınız</p>
                  <div className="flex gap-1" role="radiogroup" aria-labelledby="rating-label">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button aria-label={`${star} yıldız`} role="radio" aria-checked={rating === star} type="button" key={star} onClick={() => setRating(star)} className="flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                        <Star size={25} aria-hidden="true" className={rating >= star ? "fill-amber-400 text-amber-400" : "text-slate-600"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="reviewer-name" className="mb-2 block text-sm font-medium text-slate-300">Adınız Soyadınız</label>
                  <input id="reviewer-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} value={reviewerName} onChange={(event) => setReviewerName(event.target.value)} className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-600 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500" placeholder="Örn: Mert K." />
                </div>
                <div>
                  <label htmlFor="review-comment" className="mb-2 block text-sm font-medium text-slate-300">Yorumunuz</label>
                  <textarea id="review-comment" name="comment" required minLength={10} maxLength={1000} rows={4} value={reviewText} onChange={(event) => setReviewText(event.target.value)} className="w-full resize-none rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-600 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500" placeholder="Tedavi süreciniz nasıldı?" />
                </div>
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <label htmlFor="website">Web sitesi</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </div>
                <div className="flex items-start gap-3 text-xs leading-5 text-slate-400">
                  <input id="review-consent" name="consent" required type="checkbox" checked={hasConsent} onChange={(event) => setHasConsent(event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-teal-500" />
                  <label htmlFor="review-consent">
                    Adımın ve yorumumun incelenmesini ve onaylanırsa sitede yayımlanmasını kabul ediyorum. Sağlıkla ilgili özel bilgi paylaşmamam gerektiğini biliyorum.{" "}
                    <Link href="/gizlilik-politikasi" className="font-semibold text-teal-300 underline underline-offset-2 hover:text-teal-200">Gizlilik ve aydınlatma metni</Link>
                  </label>
                </div>
                {submitError && <p role="alert" className="text-sm text-red-300">{submitError}</p>}
                <button disabled={isSubmitting} type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-600 disabled:opacity-60">
                  <Send size={18} aria-hidden="true" /> {isSubmitting ? "Gönderiliyor..." : "Yorumu gönder"}
                </button>
              </form>
            </div>
          </div>
        </section>

        <section id="sss" className="scroll-mt-28 bg-white px-5 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[minmax(220px,0.55fr)_minmax(0,1.45fr)] md:gap-16">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-teal-800">SIK SORULANLAR</p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">Tedavi öncesi merak edilenler</h2>
              <p className="mt-4 leading-7 text-slate-600">Yanıtlar genel bilgilendirme amaçlıdır; kişisel değerlendirme için muayene gerekir.</p>
            </div>
            <div className="border-t border-slate-300">
              {FAQ_ITEMS.map((faq, index) => <FaqItem key={faq.question} index={index} question={faq.question} answer={faq.answer} />)}
            </div>
          </div>
        </section>

        <section id="iletisim" className="scroll-mt-28 border-t border-slate-200 px-5 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-stretch lg:gap-16">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-teal-800">İLETİŞİM</p>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-slate-950 sm:text-4xl">Nizip kliniği</h2>
              <p className="mt-4 max-w-md leading-7 text-slate-600">Randevu oluşturmak veya tedaviler hakkında bilgi almak için kliniğe ulaşabilirsiniz.</p>
              <dl className="mt-9 border-t border-slate-300">
                <ContactRow icon={<Phone size={19} aria-hidden="true" />} label="Telefon / WhatsApp">
                  <a href="tel:+905524139013" className="hover:text-teal-800">+90 552 413 90 13</a>
                </ContactRow>
                <ContactRow icon={<MapPin size={19} aria-hidden="true" />} label="Adres">
                  <a href="https://www.google.com/maps/search/?api=1&query=Fatih+Sultan,+Yaprak+Sk.+No:1/A,+27700+Nizip/Gaziantep" target="_blank" rel="noopener noreferrer" className="hover:text-teal-800">Fatih Sultan Mah., Yaprak Sk. No:1/A, 27700 Nizip/Gaziantep</a>
                </ContactRow>
                <ContactRow icon={<Clock size={19} aria-hidden="true" />} label="Çalışma saatleri">Pazartesi–Cumartesi, 09:00–18:00</ContactRow>
              </dl>
            </div>
            <div className="relative min-h-[340px] overflow-hidden border border-slate-300 bg-teal-50 lg:min-h-[420px]">
              <iframe title="Diş Hekimi Burak Bozkurt Nizip klinik konumu" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" width="100%" height="100%" src="https://www.openstreetmap.org/export/embed.html?bbox=37.7975%2C37.0058%2C37.8075%2C37.0128&amp;layer=mapnik&amp;marker=37.009347%2C37.802496" className="absolute inset-0 h-full w-full border-0" />
              <a href="https://www.google.com/maps/dir/?api=1&amp;destination=37.009347%2C37.802496" target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-md hover:text-teal-800">
                <MapPin size={17} className="text-teal-700" aria-hidden="true" /> Yol tarifi alın
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 text-sm text-slate-500 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-semibold text-slate-700">© {new Date().getFullYear()} Dt. Burak Bozkurt</p>
            <p className="mt-3 max-w-2xl leading-6">Bu sitedeki içerikler genel bilgilendirme amaçlıdır; muayene, tanı veya kişisel tedavi önerisinin yerine geçmez. Tedavi sonuçları kişiden kişiye değişebilir.</p>
          </div>
          <nav aria-label="Alt menü" className="flex flex-wrap gap-x-5 gap-y-3 font-semibold text-slate-600 md:justify-end">
            <Link href="/dt-burak-bozkurt" className="hover:text-teal-800">Hekim</Link>
            <a href="#tedaviler" className="hover:text-teal-800">Tedaviler</a>
            <a href="#sss" className="hover:text-teal-800">SSS</a>
            <a href="#iletisim" className="hover:text-teal-800">İletişim</a>
            <Link href="/gizlilik-politikasi" className="hover:text-teal-800">Gizlilik</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonId = `faq-button-${index}`;
  const panelId = `faq-panel-${index}`;

  return (
    <div className="border-b border-slate-300">
      <button id={buttonId} onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls={panelId} className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500/30">
        <span className="font-bold leading-6 text-slate-900">{question}</span>
        <ChevronDown size={19} className={`shrink-0 text-teal-700 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && <div id={panelId} role="region" aria-labelledby={buttonId} className="max-w-2xl pb-6 pr-10 leading-7 text-slate-600">{answer}</div>}
    </div>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[24px_1fr] gap-x-4 border-b border-slate-300 py-5">
      <div className="mt-0.5 text-teal-700">{icon}</div>
      <div>
        <dt className="text-sm font-bold text-slate-900">{label}</dt>
        <dd className="mt-1 text-sm leading-6 text-slate-600">{children}</dd>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 7.021 2.91 9.825 9.825 0 0 1 2.9 7.016c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
