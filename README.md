# Dt. Burak Bozkurt — Klinik Web Platformu

[![CI](https://github.com/mertkahraman789/burak-klinik/actions/workflows/ci.yml/badge.svg)](https://github.com/mertkahraman789/burak-klinik/actions/workflows/ci.yml)

Dt. Burak Bozkurt'un Nizip'teki kliniği için geliştirilen; yerel SEO, hasta geri bildirimleri ve güvenli içerik yönetimi özelliklerine sahip kurumsal web uygulaması.

**Canlı site:** [dtburakbozkurt.com.tr](https://dtburakbozkurt.com.tr)

## Öne çıkan özellikler

- Mobil, tablet ve masaüstü uyumlu modern arayüz
- Nizip odaklı teknik ve yerel SEO altyapısı
- Otomatik `robots.txt`, XML sitemap ve canonical URL üretimi
- Schema.org `Dentist`, `Person`, `MedicalWebPage`, `Service`, `FAQPage` ve breadcrumb yapılandırılmış verileri
- Özgün canonical, meta ve iç bağlantılara sahip Nizip odaklı tedavi sayfaları
- Onay akışına sahip hasta geri bildirim sistemi
- HttpOnly çerez tabanlı yönetim oturumu
- Giriş ve yorum gönderimlerinde oran sınırlaması
- Sunucu tarafı veri doğrulama ve bot koruması
- Content Security Policy ve güvenlik HTTP başlıkları
- Vercel üzerinde serverless production deployment

## Teknoloji yığını

- [Next.js 16](https://nextjs.org/) — App Router
- React 19 ve TypeScript
- Tailwind CSS 4
- Framer Motion
- Neon Serverless Postgres — geri bildirim veri deposu
- Vercel — build ve hosting
- pnpm — paket yönetimi

## Mimari

Kamuya açık istemci yalnızca `/api/reviews` uç noktasıyla iletişim kurar; PostgreSQL veritabanına doğrudan erişemez. Parametreli sorgularla kullanılan veritabanı bağlantısı ve yönetim parolası yalnızca sunucu ortam değişkenlerinde tutulur. Yeni yorumlar varsayılan olarak onaysız kaydedilir; yalnızca geçerli yönetim oturumu bulunan kullanıcılar yorumları onaylayabilir veya kaldırabilir.

## Yerel geliştirme

Gereksinimler:

- Node.js 20 veya üzeri
- Corepack/pnpm

```bash
git clone https://github.com/mertkahraman789/burak-klinik.git
cd burak-klinik
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Windows PowerShell kullanıyorsanız örnek ortam dosyasını şu komutla kopyalayabilirsiniz:

```powershell
Copy-Item .env.example .env.local
```

Uygulama varsayılan olarak [http://localhost:3000](http://localhost:3000) adresinde çalışır.

## Ortam değişkenleri

| Değişken | Açıklama |
| --- | --- |
| `DATABASE_URL` | Sunucu tarafında kullanılan PostgreSQL bağlantı adresi; istemciye açılmaz |
| `ADMIN_PASSWORD` | Yönetim parolası; production'da Vercel Sensitive değişkeni olarak saklanır |
| `ADMIN_PASSWORD_HASH` | İsteğe bağlı; ayarlandığında paroladan önce doğrulanan tuzlanmış `scrypt` özeti |
| `ADMIN_SESSION_SECRET` | Paroladan bağımsız, en az 32 karakterlik rastgele oturum imza anahtarı |
| `GOOGLE_SITE_VERIFICATION` | İsteğe bağlı Google Search Console site doğrulama kodu |

Gerçek değerleri repoya eklemeyin. `.env.example` yalnızca güvenli yer tutucular içerir.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `pnpm dev` | Geliştirme sunucusunu başlatır |
| `pnpm lint` | ESLint kontrollerini çalıştırır |
| `pnpm build` | Optimize production build üretir |
| `pnpm start` | Production build'i yerel olarak çalıştırır |
| `pnpm test:security` | CSP, origin/CSRF, gövde sınırı ve yönetim oturumu smoke testlerini çalıştırır |
| `pnpm test:seo` | Canonical, başlık, açıklama, H1, JSON-LD, sitemap, robots ve host yönlendirmelerini doğrular |
| `pnpm audit --prod` | Üretim bağımlılıklarını güvenlik açıklarına karşı tarar |

## SEO

Uygulama aşağıdaki dosyaları ve meta verileri otomatik üretir:

- `/robots.txt`
- `/sitemap.xml`
- `/manifest.webmanifest`
- Canonical URL
- Open Graph ve Twitter kartları
- Yerel işletme, hekim, hizmet, tıbbi içerik, SSS ve breadcrumb JSON-LD verileri
- İmplant, kanal tedavisi, zirkonyum, beyazlatma, gülüş tasarımı ve yaprak porselen için ayrı içerik sayfaları
- `www` alan adından tek canonical alan adına kalıcı yönlendirme

Production deploy sonrasında sitemap adresi Google Search Console üzerinden gönderilmelidir.

## Güvenlik

Güvenlik açığı bildirimleri için [SECURITY.md](SECURITY.md) dosyasındaki özel bildirim sürecini kullanın. Güvenlik sorunlarını herkese açık issue olarak paylaşmayın.

## Sağlık bilgilendirmesi

Sitedeki içerikler genel bilgilendirme amaçlıdır; muayene, tanı veya kişisel tedavi önerisinin yerine geçmez. Tedavi planları ve sonuçları kişisel klinik koşullara göre değişebilir.
