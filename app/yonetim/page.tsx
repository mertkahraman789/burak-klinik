"use client";
import { useState } from "react";
import { Star, Check, Trash2, ShieldCheck, ArrowLeft, RefreshCw, Globe, LogOut } from "lucide-react";
import Link from "next/link";

type AdminReview = {
  id: string;
  name: string;
  comment: string;
  rating: string;
  isApproved: boolean;
};

function isAdminReview(value: unknown): value is AdminReview {
  if (!value || typeof value !== "object") return false;
  const review = value as Record<string, unknown>;
  return (
    typeof review.id === "string" &&
    typeof review.name === "string" &&
    typeof review.comment === "string" &&
    typeof review.isApproved === "boolean"
  );
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [pendingReviews, setPendingReviews] = useState<AdminReview[]>([]);
  const [approvedReviews, setApprovedReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reviews?scope=admin', { cache: 'no-store' });
      
      if (!res.ok) throw new Error("Yetkisiz");

      const data = await res.json();
      if (Array.isArray(data)) {
        const reviews = data.filter(isAdminReview);
        setPendingReviews(reviews.filter((item) => item.isApproved === false));
        setApprovedReviews(reviews.filter((item) => item.isApproved === true));
        setIsAuthenticated(true); 
      }
    } catch {
      alert("Hatalı şifre veya bağlantı sorunu!");
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (!res.ok) throw new Error("Yetkisiz");
      setPassword("");
      await fetchReviews();
    } catch {
      alert("Hatalı şifre veya çok fazla giriş denemesi!");
      setIsAuthenticated(false);
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const response = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
        method: "PUT"
      });
      if (!response.ok) throw new Error("Yorum onaylanamadı");
      await fetchReviews();
    } catch {
      alert("Yorum onaylanamadı. Oturumunuz sona ermiş olabilir.");
    }
  };

  const handleDelete = async (id: string) => {
    if(!window.confirm("Bu yorumu kalıcı olarak silmek istediğine emin misin?")) return;
    
    try {
      const response = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("Yorum silinemedi");
      await fetchReviews();
    } catch {
      alert("Yorum silinemedi. Oturumunuz sona ermiş olabilir.");
    }
  };

  const handleLogout = async () => {
    await fetch('/api/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' })
    }).catch(() => undefined);
    setPendingReviews([]);
    setApprovedReviews([]);
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 font-sans">
        <form onSubmit={handleLogin} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 w-full max-w-md shadow-2xl">
          <div className="flex items-center gap-3 mb-6 text-teal-400">
            <ShieldCheck size={32} />
            <h1 className="text-2xl font-bold text-white">Yönetim Girişi</h1>
          </div>
          <label htmlFor="admin-password" className="sr-only">Yönetim parolası</label>
          <input 
            id="admin-password"
            type="password"
            name="password"
            autoComplete="current-password"
            maxLength={256}
            placeholder="Admin Şifresi" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white mb-4 focus:outline-none focus:border-teal-500"
            required
          />
          <button disabled={loading} type="submit" className="w-full bg-teal-600 hover:bg-teal-500 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors">
            {loading ? "Kontrol ediliyor..." : "Güvenli Giriş Yap"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="bg-slate-800 p-2.5 rounded-xl hover:bg-slate-700 transition-colors text-slate-300">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="text-2xl font-bold">Klinik Yorum Yönetimi</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchReviews()}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-teal-400 px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-slate-700"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Yenile
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-slate-700"
              title="Güvenli çıkış"
            >
              <LogOut size={16} /> Çıkış
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-slate-400 text-center py-12">Sunucu ile güvenli bağlantı kuruluyor...</p>
        ) : (
          <div className="space-y-12">
            <section>
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="text-amber-400" size={24} />
                <h2 className="text-xl font-bold">Onay Bekleyen Yorumlar ({pendingReviews.length})</h2>
              </div>
              
              {pendingReviews.length === 0 ? (
                <p className="text-slate-500 bg-slate-800/50 p-6 rounded-2xl text-center border border-slate-800 text-sm">Şu an onay bekleyen yeni yorum yok.</p>
              ) : (
                <div className="space-y-4">
                  {pendingReviews.map((rev) => (
                    <div key={rev.id} className="bg-slate-800 p-6 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg shadow-amber-900/10 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                      <div className="pl-2">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-teal-400">{rev.name}</span>
                          <div className="flex">
                            {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                              <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-300 text-sm">&ldquo;{rev.comment}&rdquo;</p>
                      </div>
                      <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                        <button 
                          onClick={() => handleApprove(rev.id)}
                          className="flex-1 md:flex-none flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-lg"
                        >
                          <Check size={16} /> Onayla
                        </button>
                        <button 
                          onClick={() => handleDelete(rev.id)}
                          className="bg-red-500/20 hover:bg-red-500/30 text-red-400 p-2.5 rounded-xl transition-colors"
                          title="Reddet / Sil"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <Globe className="text-teal-400" size={24} />
                <h2 className="text-xl font-bold">Sitede Yayında Olan Yorumlar ({approvedReviews.length})</h2>
              </div>
              
              {approvedReviews.length === 0 ? (
                <p className="text-slate-500 bg-slate-800/50 p-6 rounded-2xl text-center border border-slate-800 text-sm">Sitede gösterilen onaylanmış yorum bulunmuyor.</p>
              ) : (
                <div className="space-y-4">
                  {approvedReviews.map((rev) => (
                    <div key={rev.id} className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-slate-300">{rev.name}</span>
                          <div className="flex">
                            {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                              <Star key={i} size={14} className="text-yellow-400 fill-yellow-400 opacity-70" />
                            ))}
                          </div>
                          <span className="text-[10px] bg-teal-500/20 text-teal-400 px-2 py-0.5 rounded border border-teal-500/30">Yayında</span>
                        </div>
                        <p className="text-slate-400 text-sm">&ldquo;{rev.comment}&rdquo;</p>
                      </div>
                      <div className="flex items-center w-full md:w-auto shrink-0">
                        <button 
                          onClick={() => handleDelete(rev.id)}
                          className="flex-1 md:flex-none flex items-center justify-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl text-sm font-bold transition-colors border border-red-500/20"
                          title="Siteden Kaldır"
                        >
                          <Trash2 size={16} /> Yayından Kaldır
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

          </div>
        )}
      </div>
    </div>
  );
}
