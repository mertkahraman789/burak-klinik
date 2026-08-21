import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-content';
import { TREATMENTS } from '@/lib/treatments';

const LAST_UPDATED = new Date('2026-08-22T00:00:00+03:00');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/dt-burak-bozkurt`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...TREATMENTS.map(({ slug }) => ({
      url: `${SITE_URL}/tedaviler/${slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/gizlilik-politikasi`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
