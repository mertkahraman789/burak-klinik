import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { headers } from 'next/headers';
import { SITE_NAME, SITE_URL } from '@/lib/site-content';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] });

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nizip Diş Kliniği | Dt. Burak Bozkurt',
  description: 'Nizip’te diş hekimi Dt. Burak Bozkurt’un adres, çalışma saatleri, iletişim bilgileri; implant, kanal tedavisi ve koruyucu ağız-diş sağlığı hakkında bilgiler.',
  keywords: ['nizip diş kliniği', 'nizip diş hekimi', 'nizip implant', 'nizip kanal tedavisi', 'burak bozkurt diş hekimi'],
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
    title: 'Nizip Diş Kliniği | Dt. Burak Bozkurt',
    description: 'Nizip’te ağız ve diş sağlığı hizmetleri, iletişim, adres ve çalışma saatleri.',
    url: '/',
    siteName: SITE_NAME,
    locale: 'tr_TR',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Dt. Burak Bozkurt — Nizip’te ağız ve diş sağlığı' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nizip Diş Kliniği | Dt. Burak Bozkurt',
    description: 'Nizip’te ağız ve diş sağlığı hizmetleri, iletişim, adres ve çalışma saatleri.',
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
    "@type": "Dentist",
    "name": "Diş Hekimi Burak Bozkurt",
    "image": `${SITE_URL}/gulus.webp`,
    "logo": `${SITE_URL}/icon.png`,
    "@id": `${SITE_URL}/#dentist`,
    "url": SITE_URL,
    "telephone": "+905524139013",
    "areaServed": ["Nizip", "Gaziantep"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Fatih Sultan, Yaprak Sk. No:1/A",
      "addressLocality": "Nizip",
      "addressRegion": "Gaziantep",
      "postalCode": "27700",
      "addressCountry": "TR"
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
      "https://yandex.com.tr/maps/org/dis_hekimi_burak_bozkurt/49682165339/"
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
