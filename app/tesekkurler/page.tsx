import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Teşekkürler | Dt. Burak Bozkurt",
  description: "Ziyaretçi yorumunuz alınmıştır.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8faf9] px-6 py-16">
      <section className="w-full max-w-xl border-y border-slate-300 py-10 text-center sm:py-12">
        <CheckCircle2 className="mx-auto text-teal-700" size={38} aria-hidden="true" />
        <p className="mt-7 text-xs font-bold tracking-[0.2em] text-teal-700">YORUMUNUZ ALINDI</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Değerli geri bildiriminiz için teşekkürler</h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-slate-600">Yorumunuz incelendikten sonra uygun bulunması hâlinde sitede yayımlanacaktır.</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/20">
            <ArrowLeft size={18} aria-hidden="true" /> Ana sayfaya dön
          </Link>
          <a
            href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Randevu%20ve%20tedaviler%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-teal-300 px-6 py-3 font-semibold text-teal-800 transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
