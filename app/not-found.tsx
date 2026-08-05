import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 flex items-center justify-center">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold tracking-widest text-teal-700">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">Aradığınız sayfa bulunamadı</h1>
        <p className="mt-4 text-slate-600">Bağlantı değişmiş veya sayfa kaldırılmış olabilir.</p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
