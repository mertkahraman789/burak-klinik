# Dental Clinic CMS & Web Platform

Bu proje, bir diş kliniği için özel olarak geliştirilmiş, tam duyarlı (responsive) bir kurumsal web sitesi ve güvenli bir içerik yönetim sistemidir (CMS).

## 🚀 Canlı Demo
[Projeyi İncele](https://dtburakbozkurt.com.tr)

## 🛠 Kullanılan Teknolojiler
* **Frontend:** React, Next.js (App Router), Tailwind CSS
* **Backend:** Next.js API Routes (Serverless)
* **Veritabanı:** MockAPI (RESTful)
* **Deployment:** Vercel

## 📌 Temel Özellikler
* **Modern Arayüz:** Hastalar için SEO dostu ve mobil uyumlu tasarım.
* **Yönetim Paneli:** Şifreli giriş ile korunan, müşteri yorumlarının incelenip onaylandığı veya silinebildiği dinamik CMS.
* **Güvenli Backend:** API isteklerinin dışarıya kapatılıp sadece yetkili (Authorization) kullanıcılara açıldığı Server-Side rendering mimarisi.

## ⚙️ Kurulum (Local Development)
Projeyi kendi bilgisayarınızda çalıştırmak için:
1. Depoyu klonlayın: `git clone https://github.com/kullanici-adiniz/proje-adi.git`
2. Bağımlılıkları yükleyin: `npm install`
3. `.env.local` dosyası oluşturup gerekli API değişkenlerini girin.
4. Geliştirme sunucusunu başlatın: `npm run dev`