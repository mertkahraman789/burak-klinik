import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dt. Burak Bozkurt | Nizip Diş Kliniği ve İmplant',
  description: 'Nizip diş kliniği, implant, zirkonyum ve gülüş tasarımı tedavilerinde uzman kadro. Dt. Burak Bozkurt ile sağlıklı gülüşlere kavuşun. Hemen randevu alın.',
  keywords: ['nizip diş kliniği', 'nizip diş hekimi', 'nizip implant', 'gaziantep nizip diş', 'burak bozkurt diş', 'nizip zirkonyum'],
  openGraph: {
    title: 'Dt. Burak Bozkurt | Nizip Diş Kliniği',
    description: 'Nizip diş kliniği arayışınızda uzman adres.',
    url: 'https://dtburakbozkurt.com.tr',
    siteName: 'Dt. Burak Bozkurt',
    locale: 'tr_TR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  // Google botlarına yedireceğimiz yerel işletme kimliği (Schema Markup)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist", // Google'a direkt dişçi olduğumuzu söylüyoruz
    "name": "Dt. Burak Bozkurt - Nizip Diş Kliniği",
    "image": "https://dtburakbozkurt.com.tr/icon.png",
    "@id": "https://dtburakbozkurt.com.tr",
    "url": "https://dtburakbozkurt.com.tr",
    "telephone": "+905524139013",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Fatih Sultan, Yaprak Sk. No:1/A",
      "addressLocality": "Nizip",
      "addressRegion": "Gaziantep",
      "postalCode": "27700",
      "addressCountry": "TR"
    }
  };

  return (
    <html lang="tr">
      <body className={`${jakarta.className} bg-[#FDFDFD] text-slate-800 antialiased`}>
        {/* Kimlik kodunu arkaplana gizlice gömüyoruz, kullanıcı görmez ama Google anında yakalar */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}