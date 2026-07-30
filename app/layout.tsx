import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";


const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: 'Dt. Burak Bozkurt | Diş Hekimi, İmplant ve Gülüş Tasarımı',
  description: 'Diş Hekimi Burak Bozkurt kliniğinde implant, zirkonyum, diş beyazlatma ve kanal tedavisi hizmetleri. Sağlıklı bir gülüş için hemen randevu alın.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={`${jakarta.className} bg-[#FDFDFD] text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}