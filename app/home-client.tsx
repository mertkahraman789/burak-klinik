"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { 
  MapPin, ArrowRight, CalendarHeart, Phone, Clock, 
  Star, Quote, Send, ChevronDown, Check, Pause, Play
} from "lucide-react";
import { FAQ_ITEMS } from "@/lib/site-content";

type Review = {
  id: string;
  name: string;
  comment: string;
  rating: string;
};

const DEFAULT_REVIEWS: Review[] = [
  { id: "default-1", name: "Tuğba İncesoy", comment: "Burak hoca işinin ehli ve çok anlayışlı bir doktor, sıkıntılı dişleri ve süreçleri kolaylıkla atlatmamıza yardımcı oluyor iyi ki böyle güvenilir bir diş hekimi nizipte var .", rating: "5" },
  { id: "default-2", name: "Ayse Göbelek", comment: "6 yaşında kızımın dişlerini yaptırdık. Sedasyon yöntemi uyutup 3dolgu 3 kanal tedavisi yaptılar. Çok memnun kaldık", rating: "5" },
  { id: "default-3", name: "Sultan Sarı", comment: "İlginiz emeğiniz için tesekkür ederim.5yaşındaki kızıma sedasyon yöntemi ile 8kanal tedavisi yapıldı .memnun kaldık tavsiye ederim", rating: "5" },
  { id: "default-4", name: "Müslüm Bozkurt", comment: "İşinin ehli bir diş hekimi", rating: "5" },
];

export default function Home() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [apiReviews, setApiReviews] = useState<Review[]>([]);
  const [currentReview, setCurrentReview] = useState(0);
  const [isReviewPaused, setIsReviewPaused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState("");
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    fetch('/api/reviews')
      .then((response) => response.ok ? response.json() : [])
      .then((data: unknown) => {
        if (Array.isArray(data)) setApiReviews(data as Review[]);
      })
      .catch(() => setApiReviews([]));
  }, []);

  const allReviews = [...DEFAULT_REVIEWS, ...apiReviews];

  useEffect(() => {
    if (isReviewPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentReview((previous) => (previous + 1) % allReviews.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [allReviews.length, isReviewPaused, prefersReducedMotion]);

  const handleReviewSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch('/api/reviews', {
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
    <div className="min-h-screen bg-[#FAFAFC] flex flex-col relative font-sans">
      
      
      <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/gulus.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="translate-y-24 object-cover object-center opacity-[0.25]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFC]/30 via-[#FAFAFC]/60 to-[#FAFAFC]"></div>
      </div>
      

      
      <a
        aria-label="WhatsApp üzerinden randevu ve bilgi alın"
        href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Randevu%20ve%20tedaviler%20hakkında%20bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 items-center justify-center gap-2 rounded-full border border-white/80 bg-[#25D366] px-4 text-white shadow-[0_10px_30px_rgba(15,23,42,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20bd5a] hover:shadow-[0_14px_34px_rgba(15,23,42,0.28)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30 sm:bottom-6 sm:right-6 sm:px-5"
      >
        <WhatsAppIcon className="h-7 w-7 shrink-0" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
      </a>

      <div className="relative z-10 flex flex-col min-h-screen">
        
        
        <nav aria-label="Ana menü" className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <a href="#" aria-label="Ana sayfaya dön" className="text-xl font-bold tracking-tight text-slate-800">
              Dt. Burak <span className="font-light text-teal-600">Bozkurt</span>
            </a>
            <div className="flex items-center gap-4 lg:gap-7">
              <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-500">
                <a href="#hekim" className="transition-colors hover:text-teal-700">Hekim</a>
                <a href="#tedaviler" className="transition-colors hover:text-teal-700">Tedaviler</a>
                <a href="#yorumlar" className="transition-colors hover:text-teal-700">Yorumlar</a>
                <a href="#sss" className="transition-colors hover:text-teal-700">SSS</a>
              </div>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Fatih+Sultan,+Yaprak+Sk.+No:1/A,+27700+Nizip/Gaziantep" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden xl:flex items-center gap-2 text-sm text-slate-500 font-medium hover:text-teal-600 transition-colors cursor-pointer"
              >
                <MapPin size={16} className="text-teal-500" /> Nizip, Gaziantep
              </a>
              <button 
                onClick={() => document.getElementById('iletisim')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
                className="relative overflow-hidden group flex items-center gap-2 bg-slate-100 text-slate-800 px-5 sm:px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20"
              >
                <span className="absolute inset-0 bg-teal-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
                <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                  İletişim
                  <ChevronDown size={16} className="group-hover:animate-bounce" />
                </span>
              </button>
            </div>
          </div>
          <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-6 pb-3 text-sm font-semibold text-slate-600 lg:hidden">
            <a href="#hekim" className="whitespace-nowrap hover:text-teal-700">Hekim</a>
            <a href="#tedaviler" className="whitespace-nowrap hover:text-teal-700">Tedaviler</a>
            <a href="#yorumlar" className="whitespace-nowrap hover:text-teal-700">Yorumlar</a>
            <a href="#sss" className="whitespace-nowrap hover:text-teal-700">SSS</a>
          </div>
        </nav>

        
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 min-h-[85vh]">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className="text-center max-w-3xl">
            <span className="inline-block py-1.5 px-4 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-widest mb-6 border border-teal-100">NİZİP&apos;TE MODERN DİŞ TEDAVİSİ</span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-[1.15] mb-6">
              Nizip Diş Hekimi <span className="text-teal-600 font-serif italic font-medium">Dt. Burak Bozkurt</span>
            </h1>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }} className="text-center">
            <p className="text-base md:text-lg text-slate-600 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">Nizip diş kliniğinde muayene bulgularına dayalı, anlaşılır biçimde açıklanan ve kişiye özel planlanan ağız-diş sağlığı hizmetleri.</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Müsait%20bir%20zamanınız%20için%20muayene%20randevusu%20oluşturmak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-slate-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <CalendarHeart size={18} />
              Randevu Planla
            </a>

            <a 
              href="#tedaviler"
              className="flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-700 px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-white hover:border-slate-300 transition-all"
            >
              Tedavileri İncele<ArrowRight size={18} className="text-slate-400" />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="mt-14 flex items-center gap-4 bg-white/70 backdrop-blur-md px-6 py-3 rounded-2xl border border-teal-100 shadow-sm"
          >
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center font-bold text-xl border border-teal-100/50">
              10+
            </div>
            <div className="text-left">
              <p className="text-slate-900 font-bold leading-tight">Yıl mesleki</p>
              <p className="text-slate-500 text-sm font-medium">deneyim</p>
            </div>
          </motion.div>
        </main>

        <section id="hekim" className="scroll-mt-28 border-t border-slate-200 bg-white/75 px-6 py-16 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-teal-100 bg-white p-8 shadow-sm md:grid-cols-[1fr_auto] md:items-center md:p-10">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-teal-700">NİZİP DİŞ HEKİMİ</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Dt. Burak Bozkurt ile kişiye özel planlama</h2>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">On yılı aşan mesleki deneyim; şikâyetin dikkatle dinlenmesi, ağız ve dişlerin birlikte değerlendirilmesi, seçeneklerin anlaşılır biçimde açıklanması ve koruyucu yaklaşımlara öncelik verilmesiyle birleşir.</p>
            </div>
            <Link href="/dt-burak-bozkurt" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-6 py-3 font-bold text-teal-900 transition-all hover:border-teal-400 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20">
              Hekim Hakkında <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        
        <section id="tedaviler" className="py-24 px-6 scroll-mt-28 border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Ağız ve Diş Sağlığı Hizmetleri</h2>
              <p className="text-slate-600 font-medium">Her tedavi planı klinik muayene ve kişisel gereksinimler değerlendirilerek oluşturulur.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/implant-tedavisi-nizip" className="hover:text-teal-700">İmplant Tedavisi</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Eksik dişlerin fonksiyon ve görünümünü desteklemek amacıyla, kemik yapısı ve genel sağlık durumu değerlendirilerek planlanabilen bir tedavi seçeneğidir.</p><Link href="/tedaviler/implant-tedavisi-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/gulus-tasarimi-nizip" className="hover:text-teal-700">Gülüş Tasarımı</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Dişlerin formu, rengi, diş eti görünümü ve yüz oranları birlikte değerlendirilerek kişiye özel bir plan hazırlanır.</p><Link href="/tedaviler/gulus-tasarimi-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/zirkonyum-kaplama-nizip" className="hover:text-teal-700">Zirkonyum Kaplama</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Diş dokusu, kapanış ve estetik beklentiler değerlendirilerek kullanılabilen metal içermeyen kaplama seçeneklerinden biridir.</p><Link href="/tedaviler/zirkonyum-kaplama-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/dis-beyazlatma-nizip" className="hover:text-teal-700">Diş Beyazlatma</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Diş ve diş eti sağlığı kontrol edildikten sonra, renklenmenin türüne göre hekim gözetiminde planlanan estetik bir işlemdir.</p><Link href="/tedaviler/dis-beyazlatma-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/kanal-tedavisi-nizip" className="hover:text-teal-700">Kanal Tedavisi</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Dişin iç dokusunun etkilendiği durumlarda enfekte dokunun uzaklaştırılması ve dişin ağızda tutulmasının desteklenmesi amaçlanır.</p><Link href="/tedaviler/kanal-tedavisi-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
              <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all group">
                <h3 className="text-xl font-bold text-slate-900 mb-3"><Link href="/tedaviler/yaprak-porselen-nizip" className="hover:text-teal-700">Yaprak Porselen</Link></h3><p className="text-slate-500 text-sm leading-relaxed">Uygun vakalarda dişlerin ön yüzeyine uygulanan ince porselen restorasyonlarla biçim ve renk düzenlemesi planlanabilir.</p><Link href="/tedaviler/yaprak-porselen-nizip" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">Detaylı bilgi <ArrowRight size={16} aria-hidden="true" /></Link>
              </motion.div>
            </div>
          </div>
        </section>

        
        <section id="yorumlar" className="py-24 bg-slate-900 text-white px-6 border-t border-slate-800 scroll-mt-28">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Star className="text-yellow-400 fill-yellow-400" size={24} />
                <h2 className="text-3xl font-bold">Ziyaretçi Deneyimleri</h2>
              </div>
              <p className="text-slate-400 mb-12">Ziyaretçilerin kendi ifadeleriyle paylaştığı tedavi deneyimleri.</p>
              
              <div
                className="relative h-[280px]"
                onMouseEnter={() => setIsReviewPaused(true)}
                onMouseLeave={() => setIsReviewPaused(false)}
                onFocusCapture={() => setIsReviewPaused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    setIsReviewPaused(false);
                  }
                }}
              >
                {allReviews.length > 0 && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentReview}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
                      role="group"
                      aria-label={`${currentReview + 1} / ${allReviews.length} ziyaretçi yorumu`}
                      className="absolute inset-0 bg-slate-800/50 p-8 rounded-3xl border border-slate-700/50 shadow-inner flex flex-col"
                    >
                      <Quote size={32} className="text-teal-600/50 mb-6" />
                      <p className="text-lg leading-relaxed font-medium mb-8 text-slate-100 line-clamp-4">&ldquo;{allReviews[currentReview]?.comment}&rdquo;</p>
                      <div className="flex items-center justify-between gap-4 mt-auto">
                        <div className="flex items-center gap-3">
                           <div>
                              <p className="font-bold text-teal-400 leading-tight">{allReviews[currentReview]?.name}</p>
                              <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-medium tracking-wide mt-0.5">
                                  <Check size={12} className="text-teal-500" />
                                  <span>Ziyaretçi geri bildirimi</span>
                              </div>
                           </div>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          {[...Array(Number(allReviews[currentReview]?.rating) || 5)].map((_, i) => (
                            <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
              
              <div className="mt-5 flex flex-wrap items-center justify-center gap-1 lg:justify-start">
                {allReviews.map((review, idx) => (
                  <button 
                    key={review.id}
                    onClick={() => setCurrentReview(idx)}
                    aria-label={`${idx + 1}. yorumu göster`}
                    aria-current={currentReview === idx ? "true" : undefined}
                    className="group flex h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    <span className={`h-2 rounded-full transition-all duration-300 ${currentReview === idx ? 'w-8 bg-teal-500' : 'w-2 bg-slate-700 group-hover:bg-slate-500'}`} />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIsReviewPaused((value) => !value)}
                  aria-label={isReviewPaused ? "Yorum geçişini oynat" : "Yorum geçişini durdur"}
                  className="ml-1 flex h-11 min-w-11 items-center justify-center rounded-full border border-slate-700 text-slate-400 transition-colors hover:border-teal-500 hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  {isReviewPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
              <h2 className="text-xl font-bold mb-6">Deneyiminizi Paylaşın</h2>
              <form onSubmit={handleReviewSubmit} className="space-y-5">
                <div>
                  <p id="rating-label" className="block text-sm font-medium text-slate-400 mb-2">Puanınız</p>
                  <div className="flex gap-1" role="radiogroup" aria-labelledby="rating-label">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        aria-label={`${star} yıldız`}
                        role="radio"
                        aria-checked={rating === star}
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
                      >
                        <Star size={28} aria-hidden="true" className={`transition-colors ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="reviewer-name" className="block text-sm font-medium text-slate-400 mb-2">Adınız Soyadınız</label>
                  <input 
                    id="reviewer-name"
                    name="name"
                    type="text" 
                    autoComplete="name"
                    required 
                    minLength={2}
                    maxLength={80}
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all" 
                    placeholder="Örn: Mert K." 
                  />
                </div>
                <div>
                  <label htmlFor="review-comment" className="block text-sm font-medium text-slate-400 mb-2">Yorumunuz</label>
                  <textarea 
                    id="review-comment"
                    name="comment"
                    required 
                    minLength={10}
                    maxLength={1000}
                    rows={3} 
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all resize-none" 
                    placeholder="Tedavi süreciniz nasıldı?"
                  ></textarea>
                </div>
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <label htmlFor="website">Web sitesi</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </div>
                <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-400">
                  <input
                    id="review-consent"
                    name="consent"
                    required
                    type="checkbox"
                    checked={hasConsent}
                    onChange={(event) => setHasConsent(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-teal-500"
                  />
                  <label htmlFor="review-consent">
                    Adımın ve yorumumun incelenmesi ve onaylanırsa bu sitede yayımlanması amacıyla işlenmesini kabul ediyorum. Sağlıkla ilgili özel bilgi paylaşmamam gerektiğini biliyorum.{' '}
                    <Link href="/gizlilik-politikasi" className="font-semibold text-teal-300 underline decoration-teal-500/60 underline-offset-2 hover:text-teal-200">
                      Gizlilik ve aydınlatma metni
                    </Link>
                  </label>
                </div>
                {submitError && <p role="alert" className="text-sm text-red-300">{submitError}</p>}
                <button disabled={isSubmitting} type="submit" className="w-full min-h-12 bg-teal-600 hover:bg-teal-500 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <Send size={18} aria-hidden="true" /> {isSubmitting ? "Gönderiliyor..." : "Yorumu Gönder"}
                </button>
              </form>
            </div>
          </div>
        </section>

        
        <section id="sss" className="py-24 px-6 relative z-10 border-t border-slate-100 bg-[#FAFAFC] scroll-mt-28">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Sıkça Sorulan Sorular</h2>
              <p className="text-slate-600 font-medium">Tedavi seçenekleriyle ilgili genel bilgilendirmeler.</p>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((faq, index) => (
                <FaqItem key={faq.question} index={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </section>

        
        <section id="iletisim" className="py-24 bg-white/70 backdrop-blur-md px-6 scroll-mt-28 border-t border-slate-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Nizip Kliniği İletişim Bilgileri</h2>
              <p className="text-slate-500 mb-10">Randevu oluşturmak veya tedaviler hakkında bilgi almak için bizimle iletişime geçmekten çekinmeyin.</p>
              <div className="space-y-4">
                <a href="tel:+905524139013" className="flex items-start gap-4 group hover:bg-white p-4 -ml-4 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-slate-100 hover:shadow-sm">
                  <div className="w-12 h-12 bg-white shadow-sm group-hover:shadow-md rounded-full flex items-center justify-center text-teal-600 shrink-0 transition-transform group-hover:scale-110 group-hover:bg-teal-50"><Phone size={20} /></div>
                  <div><h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors">Telefon / WhatsApp</h3><p className="text-slate-500 mt-1">+90 552 413 90 13</p></div>
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=Fatih+Sultan,+Yaprak+Sk.+No:1/A,+27700+Nizip/Gaziantep" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group hover:bg-white p-4 -ml-4 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-slate-100 hover:shadow-sm">
                  <div className="w-12 h-12 bg-white shadow-sm group-hover:shadow-md rounded-full flex items-center justify-center text-teal-600 shrink-0 transition-transform group-hover:scale-110 group-hover:bg-teal-50"><MapPin size={20} /></div>
                  <div><h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors">Klinik Adresi <span className="text-xs font-normal bg-teal-100 text-teal-800 py-0.5 px-2 rounded-full ml-2">Yol Tarifi Al</span></h3><p className="text-slate-500 mt-1">Fatih Sultan, Yaprak Sk. No:1/A, 27700 Nizip/Gaziantep</p></div>
                </a>
                <div className="flex items-start gap-4 p-4 -ml-4">
                  <div className="w-12 h-12 bg-white shadow-sm rounded-full flex items-center justify-center text-teal-600 shrink-0"><Clock size={20} /></div>
                  <div><h3 className="font-bold text-slate-900">Çalışma Saatleri</h3><p className="text-slate-500 mt-1">Pzt - Cmt: 09:00 - 18:00</p></div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-3xl border-4 border-white bg-teal-50 shadow-xl">
              <iframe
                title="Diş Hekimi Burak Bozkurt Nizip klinik konumu"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                width="100%"
                height="100%"
                src="https://www.openstreetmap.org/export/embed.html?bbox=37.7975%2C37.0058%2C37.8075%2C37.0128&amp;layer=mapnik&amp;marker=37.009347%2C37.802496"
                className="absolute inset-0 h-full w-full border-0"
              />
              <a
                href="https://www.google.com/maps/dir/?api=1&amp;destination=37.009347%2C37.802496"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Diş Hekimi Burak Bozkurt Kliniği için yol tarifi al"
                className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full border border-white/80 bg-white/95 px-5 py-3 font-bold text-slate-900 shadow-xl backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30"
              >
                <MapPin size={18} className="text-teal-600" /> Yol Tarifi Al
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white px-6 py-10">
          <div className="mx-auto grid max-w-7xl gap-8 text-sm text-slate-500 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="font-semibold text-slate-700">© {new Date().getFullYear()} Dt. Burak Bozkurt. Tüm hakları saklıdır.</p>
              <p className="mt-3 max-w-2xl">Bu sitedeki içerikler genel bilgilendirme amaçlıdır; muayene, tanı veya kişisel tedavi önerisinin yerine geçmez. Tedavi sonuçları kişiden kişiye değişebilir.</p>
            </div>
            <nav aria-label="Alt menü" className="flex flex-wrap gap-x-5 gap-y-3 font-semibold text-slate-600 md:justify-end">
              <Link href="/dt-burak-bozkurt" className="hover:text-teal-700">Hekim</Link>
              <a href="#tedaviler" className="hover:text-teal-700">Tedaviler</a>
              <a href="#sss" className="hover:text-teal-700">SSS</a>
              <a href="#iletisim" className="hover:text-teal-700">İletişim</a>
              <Link href="/gizlilik-politikasi" className="hover:text-teal-700">Gizlilik</Link>
            </nav>
          </div>
        </footer>
        
      </div>
    </div>
  );
}

function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonId = `faq-button-${index}`;
  const panelId = `faq-panel-${index}`;

  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white/90 backdrop-blur-sm transition-colors hover:border-teal-300 shadow-sm">
      <button 
        id={buttonId}
        onClick={() => setIsOpen(!isOpen)} 
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex min-h-14 items-center justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-teal-500/20"
      >
        <span className="font-bold text-slate-800 pr-4">{question}</span>
        <ChevronDown 
          size={20} 
          className={`text-teal-600 transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 7.021 2.91 9.825 9.825 0 0 1 2.9 7.016c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
