import type { Metadata } from 'next';
import type { Crumb } from '@/components/ui/breadcrumbs';
import type { Article } from '@/content/articles';
import type { Question } from '@/content/faq';
import { services, type Service } from '@/content/services';
import { site } from '@/content/site';

export const absolute = (path: string) => `${site.url}${path === '/' ? '' : path}`;

const socialImage = { url: '/opengraph-image.jpg', width: 1200, height: 630, alt: `${site.name}؛ حال رفیقتون چطوره؟` };

/** Title, description, canonical and social tags for one page. */
export const pageMetadata = ({ title, description, path }: { title: string; description: string; path: string }): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, locale: 'fa_IR', type: 'website', images: [socialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
});

/** Structured data. `<` is escaped so content can never close the script tag. */
export const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }}
  />
);

const clinicId = `${site.url}/#clinic`;

/** Search engines get confirmed facts only: sample contact details and services are left out until they are real. */
export const clinicSchema = () => ({
  '@type': 'VeterinaryCare',
  '@id': clinicId,
  name: site.name,
  alternateName: site.nameLatin,
  url: site.url,
  description: site.description,
  image: absolute('/opengraph-image.jpg'),
  areaServed: { '@type': 'City', name: 'تهران' },
  ...(site.phone.sample ? {} : { telephone: site.phone.href.replace('tel:', '') }),
  ...(site.email.sample ? {} : { email: site.email.label }),
  ...(site.address.sample
    ? {}
    : { address: { '@type': 'PostalAddress', streetAddress: site.address.line, addressLocality: site.address.city, addressCountry: 'IR' } }),
  ...(site.servicesAreSamples
    ? {}
    : {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'خدمات',
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: service.fullName, url: absolute(`/services/${service.slug}`) },
          })),
        },
      }),
});

export const breadcrumbSchema = (trail: Crumb[], current: { label: string; path: string }) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'خانه', href: '/' }, ...trail, { label: current.label, href: current.path }].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: absolute(crumb.href),
  })),
});

export const serviceSchema = (service: Service) => ({
  '@type': 'Service',
  name: service.fullName,
  description: service.lead,
  url: absolute(`/services/${service.slug}`),
  provider: { '@id': clinicId, '@type': 'VeterinaryCare', name: site.name },
});

export const articleSchema = (article: Article) => ({
  '@type': 'Article',
  headline: article.title,
  description: article.excerpt,
  inLanguage: 'fa-IR',
  dateModified: article.checked,
  mainEntityOfPage: absolute(`/care/${article.slug}`),
  image: absolute(`${article.photo.src}.webp`),
  publisher: { '@type': 'Organization', name: site.name, url: site.url },
  citation: article.sources.map((source) => source.href),
});

export const faqSchema = (questions: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: questions.filter(({ sample }) => !sample).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
