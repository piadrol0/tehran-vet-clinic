import type { MetadataRoute } from 'next';
import { articles } from '@/content/articles';
import { services } from '@/content/services';
import { absolute } from '@/lib/seo';

const pages = ['/', '/about', '/services', '/doctors', '/care', '/facilities', '/appointment', '/contact', '/faq'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absolute(path) })),
    ...services.map(({ slug }) => ({ url: absolute(`/services/${slug}`) })),
    ...articles.map(({ slug, checked }) => ({ url: absolute(`/care/${slug}`), lastModified: checked })),
  ];
}
