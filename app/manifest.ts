import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Diş Hekimi Burak Bozkurt',
    short_name: 'Dt. Burak Bozkurt',
    description: 'Nizip’te ağız ve diş sağlığı bilgilendirme ve iletişim sitesi.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAFC',
    theme_color: '#0F766E',
    lang: 'tr',
    icons: [{ src: '/icon.png', sizes: '1200x1200', type: 'image/png' }],
  };
}
