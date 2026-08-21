import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";
import { SITE_URL } from "@/lib/site-content";
import { TREATMENTS } from "@/lib/treatments";

const PAGE_URL = `${SITE_URL}/dt-burak-bozkurt`;

export const metadata: Metadata = {
  title: "Nizip Diş Hekimi Dt. Burak Bozkurt | Hakkında",
  description:
    "Nizip diş hekimi Dt. Burak Bozkurt’un hasta iletişimi, muayene yaklaşımı, ağız ve diş sağlığı hizmetleri ile klinik iletişim bilgileri.",
  alternates: { canonical: "/dt-burak-bozkurt" },
  authors: [{ name: "Dt. Burak Bozkurt", url: "/dt-burak-bozkurt" }],
  openGraph: {
    title: "Nizip Diş Hekimi Dt. Burak Bozkurt",
    description:
      "Dt. Burak Bozkurt’un Nizip’teki diş kliniği, mesleki yaklaşımı ve iletişim bilgileri.",
    url: "/dt-burak-bozkurt",
    type: "profile",
    locale: "tr_TR",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Nizip Diş Hekimi Dt. Burak Bozkurt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nizip Diş Hekimi Dt. Burak Bozkurt",
    description: "Dt. Burak Bozkurt’un mesleki yaklaşımı ve Nizip klinik bilgileri.",
    images: ["/og.png"],
  },
};

export default async function DentistProfilePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Dt. Burak Bozkurt", item: PAGE_URL },
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${PAGE_URL}#profilepage`,
        url: PAGE_URL,
        name: "Nizip Diş Hekimi Dt. Burak Bozkurt",
        description: "Dt. Burak Bozkurt’un mesleki yaklaşımı ve Nizip klinik bilgileri.",
        inLanguage: "tr-TR",
        dateModified: "2026-08-22",
        mainEntity: { "@id": `${PAGE_URL}#person` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "Person",
        "@id": `${PAGE_URL}#person`,
        name: "Burak Bozkurt",
        honorificPrefix: "Dt.",
        jobTitle: "Diş Hekimi",
        url: PAGE_URL,
        worksFor: { "@id": `${SITE_URL}/#dentist` },
        knowsAbout: TREATMENTS.map((treatment) => treatment.name),
        sameAs: [
          "https://www.doktortakvimi.com/burak-bozkurt2/dis-hekimi/nizip",
          "https://yandex.com.tr/maps/org/dis_hekimi_burak_bozkurt/49682165339/",
          "https://www.aratsana.com/firma/dis-hekimi-burak-bozkurt-6q2m",
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-700">
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="border-b border-slate-200 bg-white/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
            Dt. Burak <span className="font-light text-teal-600">Bozkurt</span>
          </Link>
          <a href="tel:+905524139013" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700">
            <Phone size={16} aria-hidden="true" /> Randevu ve Bilgi
          </a>
        </div>
      </header>

      <main>
        <section className="border-b border-teal-100 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.14),transparent_38%),linear-gradient(180deg,#ffffff,#f0fdfa)] px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-sm text-slate-500">
              <Link href="/" className="font-semibold hover:text-teal-700">Ana Sayfa</Link>
              <ChevronRight size={15} aria-hidden="true" />
              <span aria-current="page">Dt. Burak Bozkurt</span>
            </nav>
            <p className="mt-10 text-xs font-bold tracking-[0.2em] text-teal-700">NİZİP DİŞ HEKİMİ</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Dt. Burak Bozkurt</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Nizip’te ağız ve diş sağlığı hizmeti veren Dt. Burak Bozkurt, muayene bulgularını anlaşılır biçimde paylaşmayı, uygun seçenekleri birlikte değerlendirmeyi ve tedavi planını kişinin klinik gereksinimlerine göre oluşturmayı esas alır.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <article className="space-y-12">
              <section>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Mesleki yaklaşım</h2>
                <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
                  <p>On yılı aşan mesleki deneyim boyunca edinilen klinik yaklaşım; şikâyetin dikkatle dinlenmesi, ağız ve dişlerin birlikte değerlendirilmesi ve gerekli görüntülemelerin tedavi kararına dâhil edilmesi üzerine kuruludur.</p>
                  <p>Her tedavinin faydaları, sınırlılıkları, alternatifleri ve bakım gereksinimleri farklıdır. Bu nedenle internetten veya yalnızca bir fotoğraftan kesin tedavi önerisi verilmez; kişisel plan muayene sonrasında oluşturulur.</p>
                </div>
              </section>

              <section className="rounded-3xl border border-teal-100 bg-teal-50/70 p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-slate-900">Muayenede önem verilen noktalar</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    "Şikâyetin ve sağlık öyküsünün ayrıntılı dinlenmesi",
                    "Diş, diş eti, kapanış ve ağız bakımının birlikte değerlendirilmesi",
                    "Alternatiflerin anlaşılır biçimde açıklanması",
                    "Koruyucu ve sürdürülebilir seçeneklere öncelik verilmesi",
                    "Tedavi sonrası bakım ve kontrol planının paylaşılması",
                    "Kişisel beklentilerin klinik koşullarla birlikte ele alınması",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-7">
                      <CheckCircle2 className="mt-1 shrink-0 text-teal-600" size={19} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Ağız ve diş sağlığı hizmetleri</h2>
                <p className="mt-4 max-w-3xl leading-8 text-slate-600">Aşağıdaki sayfalar tedaviler hakkında genel bilgi verir. Uygunluk ve kişisel tedavi planı için klinik muayene gerekir.</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {TREATMENTS.map((treatment) => (
                    <Link key={treatment.slug} href={`/tedaviler/${treatment.slug}`} className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 font-bold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
                      {treatment.name}
                      <ArrowRight className="text-teal-600 transition-transform group-hover:translate-x-1" size={18} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>

              <aside className="rounded-3xl border border-slate-200 bg-white p-7 leading-7 text-slate-600 shadow-sm">
                <div className="flex items-start gap-4">
                  <Stethoscope className="mt-1 shrink-0 text-teal-700" aria-hidden="true" />
                  <p><strong className="text-slate-900">Tıbbi içerik ilkesi:</strong> Sitedeki tedavi metinleri genel bilgilendirme amacıyla Dt. Burak Bozkurt adına hazırlanmış ve hekim yaklaşımıyla gözden geçirilmiştir. İçerikler tanı veya kişisel tedavi önerisi değildir.</p>
                </div>
              </aside>
            </article>

            <aside className="lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-bold tracking-[0.16em] text-teal-700">KLİNİK İLETİŞİM</p>
                <h2 className="mt-3 text-xl font-bold text-slate-900">Nizip’te muayene randevusu</h2>
                <div className="mt-6 space-y-4 text-sm leading-6 text-slate-600">
                  <p className="flex items-start gap-3"><MapPin className="mt-1 shrink-0 text-teal-700" size={18} aria-hidden="true" /> Fatih Sultan Mah., Yaprak Sk. No:1/A, 27700 Nizip/Gaziantep</p>
                  <p className="flex items-center gap-3"><Phone className="shrink-0 text-teal-700" size={18} aria-hidden="true" /> +90 552 413 90 13</p>
                </div>
                <a href="https://wa.me/905524139013?text=Merhaba,%20muayene%20randevusu%20oluşturmak%20istiyorum." target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800">
                  <CalendarHeart size={18} aria-hidden="true" /> WhatsApp ile Randevu
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dt. Burak Bozkurt</p>
          <nav aria-label="Alt menü" className="flex flex-wrap gap-5 font-semibold">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/#tedaviler">Tedaviler</Link>
            <Link href="/gizlilik-politikasi">Gizlilik</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
