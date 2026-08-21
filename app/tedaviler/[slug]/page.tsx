import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SITE_URL } from "@/lib/site-content";
import { getTreatment, TREATMENTS } from "@/lib/treatments";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TREATMENTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const treatment = getTreatment((await params).slug);
  if (!treatment) return {};

  const path = `/tedaviler/${treatment.slug}`;
  return {
    title: `${treatment.pageTitle} | Dt. Burak Bozkurt`,
    description: treatment.description,
    alternates: { canonical: path },
    authors: [{ name: "Dt. Burak Bozkurt", url: "/dt-burak-bozkurt" }],
    openGraph: {
      title: `${treatment.pageTitle} | Dt. Burak Bozkurt`,
      description: treatment.description,
      url: path,
      type: "article",
      locale: "tr_TR",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${treatment.pageTitle} hakkında genel bilgilendirme`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${treatment.pageTitle} | Dt. Burak Bozkurt`,
      description: treatment.description,
      images: ["/og.png"],
    },
  };
}

export default async function TreatmentPage({ params }: PageProps) {
  const treatment = getTreatment((await params).slug);
  if (!treatment) notFound();

  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const pageUrl = `${SITE_URL}/tedaviler/${treatment.slug}`;
  const relatedTreatments = TREATMENTS.filter(
    (item) => item.slug !== treatment.slug,
  ).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tedaviler",
            item: `${SITE_URL}/#tedaviler`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: treatment.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: treatment.pageTitle,
        description: treatment.description,
        inLanguage: "tr-TR",
        datePublished: "2026-08-22",
        dateModified: "2026-08-22",
        author: { "@id": `${SITE_URL}/dt-burak-bozkurt#person` },
        reviewedBy: { "@id": `${SITE_URL}/dt-burak-bozkurt#person` },
        about: { "@id": `${pageUrl}#service` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: treatment.name,
        serviceType: treatment.name,
        description: treatment.description,
        provider: { "@id": `${SITE_URL}/#dentist` },
        areaServed: {
          "@type": "City",
          name: "Nizip",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Gaziantep",
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: treatment.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-700">
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="border-b border-slate-200 bg-white/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
            Dt. Burak <span className="font-light text-teal-600">Bozkurt</span>
          </Link>
          <a
            href="tel:+905524139013"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20"
          >
            <Phone size={16} aria-hidden="true" /> Randevu ve Bilgi
          </a>
        </div>
      </header>

      <main>
        <section className="border-b border-teal-100 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.14),transparent_38%),linear-gradient(180deg,#ffffff,#f0fdfa)] px-6 py-14 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Sayfa yolu" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <Link href="/" className="font-semibold hover:text-teal-700">Ana Sayfa</Link>
              <ChevronRight size={15} aria-hidden="true" />
              <Link href="/#tedaviler" className="font-semibold hover:text-teal-700">Tedaviler</Link>
              <ChevronRight size={15} aria-hidden="true" />
              <span aria-current="page">{treatment.name}</span>
            </nav>

            <p className="mt-10 text-xs font-bold tracking-[0.2em] text-teal-700">{treatment.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {treatment.pageTitle}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">{treatment.introduction}</p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
              <Link href="/dt-burak-bozkurt" className="rounded-full border border-teal-200 bg-white px-4 py-2 text-teal-800 hover:border-teal-400">
                Hazırlayan ve gözden geçiren: Dt. Burak Bozkurt
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2">
                <Clock3 size={15} aria-hidden="true" /> Güncelleme: 22 Ağustos 2026
              </span>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-20">
          <article className="min-w-0">
            <div className="space-y-12">
              {treatment.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{section.title}</h2>
                  <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </section>
              ))}

              <section className="rounded-3xl border border-teal-100 bg-teal-50/70 p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-slate-900">Kimler için değerlendirilebilir?</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {treatment.suitability.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-7 text-slate-700">
                      <CheckCircle2 className="mt-1 shrink-0 text-teal-600" size={19} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Klinikte süreç nasıl ilerler?</h2>
                <ol className="mt-7 space-y-5">
                  {treatment.process.map((step, index) => (
                    <li key={step} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 font-bold text-white">{index + 1}</span>
                      <span className="pt-1 font-medium leading-7 text-slate-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section id="sikca-sorulan-sorular" className="scroll-mt-24">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Sıkça sorulan sorular</h2>
                <div className="mt-7 space-y-4">
                  {treatment.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              <aside className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-amber-950">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 shrink-0" size={20} aria-hidden="true" />
                  <p>
                    <strong>Tıbbi bilgilendirme:</strong> Bu sayfa genel bilgi verir; muayene, tanı veya kişisel tedavi önerisinin yerine geçmez. Uygun yöntem ve beklenen sonuçlar ancak klinik değerlendirme sonrasında belirlenebilir.
                  </p>
                </div>
              </aside>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold tracking-[0.16em] text-teal-700">NİZİP DİŞ KLİNİĞİ</p>
              <h2 className="mt-3 text-xl font-bold text-slate-900">Muayene randevusu oluşturun</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">Kişisel uygunluk, seçenekler ve tedavi süresi muayene sonrasında değerlendirilir.</p>
              <a
                href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizdeki%20tedavi%20bilgilendirmesini%20okudum.%20Muayene%20randevusu%20oluşturmak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-bold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25"
              >
                <CalendarHeart size={18} aria-hidden="true" /> WhatsApp ile Randevu
              </a>
              <a href="tel:+905524139013" className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-bold text-slate-800 hover:border-teal-300 hover:text-teal-800">
                <Phone size={18} aria-hidden="true" /> 0552 413 90 13
              </a>
              <div className="mt-6 border-t border-slate-100 pt-5 text-sm leading-6 text-slate-600">
                <p className="flex items-start gap-2"><MapPin className="mt-1 shrink-0 text-teal-700" size={17} aria-hidden="true" /> Fatih Sultan Mah., Yaprak Sk. No:1/A, Nizip/Gaziantep</p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-bold text-slate-900">Diğer tedavi bilgileri</h2>
              <nav aria-label="İlgili tedaviler" className="mt-4 space-y-2">
                {relatedTreatments.map((item) => (
                  <Link key={item.slug} href={`/tedaviler/${item.slug}`} className="flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 font-semibold text-slate-600 hover:bg-teal-50 hover:text-teal-800">
                    {item.name}<ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dt. Burak Bozkurt</p>
          <nav aria-label="Alt menü" className="flex flex-wrap gap-5 font-semibold">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/dt-burak-bozkurt">Hekim Hakkında</Link>
            <Link href="/gizlilik-politikasi">Gizlilik</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
