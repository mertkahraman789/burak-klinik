import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Gizlilik ve KVKK Aydınlatma Metni | Dt. Burak Bozkurt",
  description: "Dt. Burak Bozkurt internet sitesinde ziyaretçi yorumları ve teknik güvenlik verilerinin işlenmesine ilişkin gizlilik ve KVKK bilgilendirmesi.",
  alternates: { canonical: "/gizlilik-politikasi" },
  openGraph: {
    title: "Gizlilik ve KVKK Aydınlatma Metni | Dt. Burak Bozkurt",
    description: "Ziyaretçi yorumları ve internet sitesi kullanımına ilişkin kişisel veri bilgilendirmesi.",
    url: "/gizlilik-politikasi",
  },
};

const rights = [
  "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme",
  "İşleme amacını ve verilerin amacına uygun kullanılıp kullanılmadığını öğrenme",
  "Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme",
  "Eksik veya yanlış işlenen verilerin düzeltilmesini isteme",
  "Kanuni şartları oluştuğunda kişisel verilerin silinmesini veya yok edilmesini isteme",
  "Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
  "Münhasıran otomatik sistemlerle analiz sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme",
  "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde giderim talep etme",
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FAFAFC] px-6 py-10 text-slate-700 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Sayfa yolu" className="mb-10 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="font-semibold hover:text-teal-700">Ana sayfa</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Gizlilik ve KVKK</span>
        </nav>

        <header className="rounded-3xl border border-teal-100 bg-white p-7 shadow-sm sm:p-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <ShieldCheck aria-hidden="true" />
          </div>
          <p className="text-xs font-bold tracking-[0.2em] text-teal-700">KİŞİSEL VERİ BİLGİLENDİRMESİ</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Gizlilik ve KVKK Aydınlatma Metni</h1>
          <p className="mt-5 max-w-3xl leading-relaxed text-slate-600">Bu metin, internet sitesindeki ziyaretçi yorumu özelliği ve sitenin güvenli çalışması kapsamında işlenebilen kişisel veriler hakkında bilgi vermek amacıyla hazırlanmıştır.</p>
          <p className="mt-4 text-sm text-slate-500">Son güncelleme: 21 Ağustos 2026</p>
        </header>

        <div className="mt-8 space-y-6">
          <PolicySection title="1. Veri sorumlusu">
            <p>Kişisel verileriniz bakımından veri sorumlusu, Fatih Sultan Mahallesi, Yaprak Sokak No:1/A, 27700 Nizip/Gaziantep adresinde hizmet veren Diş Hekimi Burak Bozkurt&apos;tur.</p>
          </PolicySection>

          <PolicySection title="2. İşlenen veriler ve amaçları">
            <p>Yorum formunu kullandığınızda ad-soyad, puan, yorum metni ve onay kaydı işlenir. Bu bilgiler; yorumun değerlendirilmesi, onaylanan yorumun yayımlanması, talebin yönetilmesi ve kötüye kullanımın önlenmesi amaçlarıyla kullanılır.</p>
            <p>IP adresi, istek zamanı ve temel teknik kayıtlar; oran sınırlaması, hata tespiti ve site güvenliğinin sağlanması amacıyla sınırlı olarak işlenebilir. Form üzerinden sağlık verisi veya tedavi ayrıntısı paylaşmamanızı rica ederiz.</p>
          </PolicySection>

          <PolicySection title="3. Toplama yöntemi ve hukuki sebep">
            <p>Veriler elektronik ortamda, yorum formu ve siteye yapılan teknik istekler aracılığıyla otomatik yollarla elde edilir. Yorumun incelenmesi ve yayımlanması açık onayınıza; güvenlik amaçlı teknik işlemler ise veri sorumlusunun meşru menfaatine ve uygulanabilir hukuki yükümlülüklere dayanır.</p>
          </PolicySection>

          <PolicySection title="4. Paylaşım ve yayımlama">
            <p>Adınız, puanınız ve yorumunuz yalnızca yönetici onayından sonra bu internet sitesinde herkese açık biçimde yayımlanır. Veriler; site barındırma, veritabanı ve güvenlik hizmeti sunan teknik hizmet sağlayıcılarla hizmetin gerektirdiği ölçüde ve yetkili kamu kurumlarıyla hukuken zorunlu hâllerde paylaşılabilir.</p>
          </PolicySection>

          <PolicySection title="5. Saklama ve güvenlik">
            <p>Yorum kayıtları yayımlama amacı devam ettiği sürece veya silme talebiniz değerlendirilene kadar; teknik güvenlik kayıtları ise amaç ve uygulanabilir yasal sürelerle sınırlı olarak saklanır. Yönetim erişimi, oturum çerezi, sunucu tarafı doğrulama ve oran sınırlaması gibi önlemler kullanılır.</p>
          </PolicySection>

          <PolicySection title="6. Çerezler">
            <p>Site reklam veya davranışsal analiz çerezi kullanmaz. Yönetim panelinde yalnızca güvenli oturumun sürdürülmesi için zorunlu bir HttpOnly oturum çerezi kullanılabilir.</p>
          </PolicySection>

          <PolicySection title="7. KVKK kapsamındaki haklarınız">
            <p>6698 sayılı Kanun&apos;un 11. maddesi kapsamında aşağıdaki haklara sahipsiniz:</p>
            <ul className="mt-4 space-y-3 pl-5">
              {rights.map((right) => <li key={right} className="list-disc marker:text-teal-600">{right}</li>)}
            </ul>
          </PolicySection>

          <PolicySection title="8. Başvuru ve iletişim">
            <p>Kişisel verilerinize ilişkin taleplerinizi kimliğinizi doğrulayacak bilgilerle birlikte kliniğe şahsen veya mevzuatta öngörülen diğer yöntemlerle iletebilirsiniz. Telefon üzerinden ön bilgi almak için aşağıdaki iletişim kanalını kullanabilirsiniz.</p>
            <a href="tel:+905524139013" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/25">
              <Phone size={18} aria-hidden="true" /> +90 552 413 90 13
            </a>
          </PolicySection>
        </div>

        <Link href="/" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm hover:border-teal-200 hover:text-teal-700">
          <ArrowLeft size={18} aria-hidden="true" /> Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}
