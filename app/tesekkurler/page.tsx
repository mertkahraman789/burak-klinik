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
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAFAFC] px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.08),transparent_35%)]" />
      <section className="relative w-full max-w-xl rounded-[2rem] border border-teal-100 bg-white p-8 text-center shadow-[0_24px_80px_rgba(15,23,42,0.12)] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600 ring-8 ring-teal-50/60">
          <CheckCircle2 size={34} aria-hidden="true" />
        </div>
        <p className="mt-8 text-xs font-bold tracking-[0.2em] text-teal-700">YORUMUNUZ ALINDI</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Değerli geri bildiriminiz için teşekkürler</h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-slate-600">Yorumunuz incelendikten sonra uygun bulunması hâlinde sitede yayımlanacaktır.</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/20">
            <ArrowLeft size={18} aria-hidden="true" /> Ana sayfaya dön
          </Link>
          <a
            href="https://wa.me/905524139013?text=Merhaba,%20web%20sitenizden%20ulaşıyorum.%20Randevu%20ve%20tedaviler%20hakkında%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-6 py-3 font-semibold text-teal-800 transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/20"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
