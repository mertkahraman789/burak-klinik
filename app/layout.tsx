import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { headers } from 'next/headers';
import { SITE_NAME, SITE_URL } from '@/lib/site-content';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] });

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nizip Diş Hekimi ve Diş Kliniği | Dt. Burak Bozkurt',
  description: 'Nizip diş hekimi Dt. Burak Bozkurt’un kliniği: muayene yaklaşımı, implant, kanal tedavisi, zirkonyum ve diş beyazlatma bilgileri; adres ve randevu.',
  authors: [{ name: 'Dt. Burak Bozkurt', url: '/dt-burak-bozkurt' }],
  creator: 'Dt. Burak Bozkurt',
  publisher: 'Diş Hekimi Burak Bozkurt Kliniği',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Nizip Diş Hekimi ve Diş Kliniği | Dt. Burak Bozkurt',
    description: 'Nizip’te ağız ve diş sağlığı hizmetleri, hekim bilgisi, tedavi bilgilendirmeleri, adres ve randevu.',
    url: '/',
    siteName: SITE_NAME,
    locale: 'tr_TR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Dt. Burak Bozkurt — Nizip’te ağız ve diş sağlığı' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nizip Diş Hekimi ve Diş Kliniği | Dt. Burak Bozkurt',
    description: 'Nizip’te ağız ve diş sağlığı hizmetleri, tedavi bilgileri, adres ve randevu.',
    images: ['/og.png'],
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
  category: 'health',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": "Dt. Burak Bozkurt — Nizip Diş Kliniği",
        "inLanguage": "tr-TR",
        "publisher": { "@id": `${SITE_URL}/#dentist` }
      },
      {
        "@type": "Dentist",
        "@id": `${SITE_URL}/#dentist`,
        "name": "Diş Hekimi Burak Bozkurt Kliniği",
        "alternateName": ["Dt. Burak Bozkurt", "Burak Bozkurt Diş Kliniği"],
        "description": "Nizip’te muayene, koruyucu diş hekimliği ve kişiye özel ağız-diş sağlığı planlaması sunan diş hekimi kliniği.",
        "image": `${SITE_URL}/og.png`,
        "logo": `${SITE_URL}/icon.png`,
        "url": SITE_URL,
        "telephone": "+905524139013",
        "medicalSpecialty": "https://schema.org/Dentistry",
        "knowsLanguage": "tr-TR",
        "founder": { "@id": `${SITE_URL}/dt-burak-bozkurt#person` },
        "employee": { "@id": `${SITE_URL}/dt-burak-bozkurt#person` },
        "hasMap": "https://www.google.com/maps/dir/?api=1&destination=37.009347%2C37.802496",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 37.009347,
          "longitude": 37.802496
        },
        "areaServed": [
          { "@type": "City", "name": "Nizip" },
          { "@type": "AdministrativeArea", "name": "Gaziantep" }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Fatih Sultan Mahallesi, Yaprak Sokak No:1/A",
          "addressLocality": "Nizip",
          "addressRegion": "Gaziantep",
          "postalCode": "27700",
          "addressCountry": "TR"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+905524139013",
          "contactType": "appointments",
          "availableLanguage": "Turkish"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "18:00"
          }
        ],
        "sameAs": [
          "https://www.doktortakvimi.com/burak-bozkurt2/dis-hekimi/nizip",
          "https://yandex.com.tr/maps/org/dis_hekimi_burak_bozkurt/49682165339/",
          "https://www.aratsana.com/firma/dis-hekimi-burak-bozkurt-6q2m"
        ]
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/dt-burak-bozkurt#person`,
        "name": "Burak Bozkurt",
        "honorificPrefix": "Dt.",
        "jobTitle": "Diş Hekimi",
        "url": `${SITE_URL}/dt-burak-bozkurt`,
        "worksFor": { "@id": `${SITE_URL}/#dentist` }
      }
    ]
  };

  return (
    <html lang="tr">
      <body className={`${jakarta.className} bg-[#FDFDFD] text-slate-800 antialiased`}>
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  );
}
