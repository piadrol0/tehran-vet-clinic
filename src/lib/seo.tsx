import type { Metadata } from 'next';
import type { Crumb } from '@/components/ui/breadcrumbs';
import type { Article } from '@/content/articles';
import type { Question } from '@/content/faq';
import { services, type Service } from '@/content/services';
import { branches, site, type Branch } from '@/content/site';

export const absolute = (path: string) => `${site.url}${path === '/' ? '' : path}`;

const socialImage = { url: '/opengraph-image.jpg', width: 1200, height: 630, alt: `${site.fullName}؛ پیشگیری و درمان` };

/** Title, description, canonical and social tags for one page. */
export const pageMetadata = ({ title, description, path }: { title: string; description: string; path: string }): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.fullName, locale: 'fa_IR', type: 'website', images: [socialImage] },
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
const city = 'تهران';

/** What a search engine needs to send someone there. 00:00 to 23:59 on all seven days is how it is told «open day and night». */
const place = ({ address, phone, maps, geo }: Branch) => ({
  telephone: phone.href.replace('tel:', ''),
  address: { '@type': 'PostalAddress', streetAddress: address, addressLocality: city, addressCountry: 'IR' },
  hasMap: maps[0]?.href,
  ...(geo && { geo: { '@type': 'GeoCoordinates', ...geo } }),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '00:00',
    closes: '23:59',
  },
});

export const clinicSchema = () => {
  const [main, ...others] = branches;
  return {
    '@type': 'VeterinaryCare',
    '@id': clinicId,
    name: site.fullName,
    alternateName: site.nameLatin,
    url: site.url,
    description: site.description,
    image: absolute('/opengraph-image.jpg'),
    foundingDate: '2003-05-10',
    areaServed: { '@type': 'City', name: city },
    email: site.email.label,
    sameAs: [site.instagram.href, 'https://www.tehranpet.com/'],
    ...place(main),
    department: others.map((branch) => ({
      '@type': 'VeterinaryCare',
      name: `${site.fullName}، ${branch.name}`,
      url: absolute('/contact'),
      image: absolute('/opengraph-image.jpg'),
      ...place(branch),
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'خدمات',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.fullName, url: absolute(`/services/${service.slug}`) },
      })),
    },
  };
};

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
  provider: { '@id': clinicId, '@type': 'VeterinaryCare', name: site.fullName },
});

export const articleSchema = (article: Article) => ({
  '@type': 'Article',
  headline: article.title,
  description: article.excerpt,
  inLanguage: 'fa-IR',
  dateModified: article.checked,
  mainEntityOfPage: absolute(`/care/${article.slug}`),
  image: absolute(`${article.photo.src}.webp`),
  publisher: { '@type': 'Organization', name: site.fullName, url: site.url },
  citation: article.sources.map((source) => source.href),
});

export const faqSchema = (questions: Question[]) => ({
  '@type': 'FAQPage',
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
