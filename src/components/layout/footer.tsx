import { ButtonLink } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { mainNav } from '@/content/navigation';
import { serviceName, services } from '@/content/services';
import { site } from '@/content/site';

const social = [
  { label: 'اینستاگرام', href: site.social.instagram as string },
  { label: 'تلگرام', href: site.social.telegram as string },
].filter((item) => item.href);

export function Footer() {
  return (
    <footer className="stage my-(--gutter) px-(--pad) pt-[clamp(3rem,5vw,5rem)]">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-x-6 gap-y-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.3fr)_auto]">
        <div className="max-lg:col-span-2">
          <p className="flex items-center gap-3 text-lg font-semibold">
            <LogoMark className="h-10 w-auto text-white" />
            {site.name}
          </p>
          <ul className="mt-5 space-y-1.5 text-ink-2">
            <li className="flex flex-wrap items-center gap-2">
              <a href={site.phone.href} className="link">
                <bdi>{site.phone.label}</bdi>
              </a>
              <SampleTag show={site.phone.sample} />
            </li>
            <li className="flex flex-wrap items-center gap-2">
              {site.address.city}، {site.address.line}
              <SampleTag show={site.address.sample} />
            </li>
            {social.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="صفحه‌های سایت">
          <ul className="space-y-1.5 text-ink-2">
            {mainNav.slice(1).map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-block py-0.5 hover:text-ink hover:underline hover:underline-offset-8">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="خدمات کلینیک">
          <ul className="space-y-1.5 text-ink-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-block py-0.5 hover:text-ink hover:underline hover:underline-offset-8"
                >
                  {serviceName(service)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-lg:col-span-2">
          <ButtonLink href="/appointment">رزرو نوبت</ButtonLink>
        </div>
      </div>

      <p className="mt-14 max-w-[40rem] text-sm">
        مطالب این سایت جای معاینه را نمی‌گیرد. اگر حال حیوان‌تان بد است، تماس بگیرید یا به نزدیک‌ترین مرکز شبانه‌روزی بروید.
      </p>

      {/* The page ends here, so this one has to be sharp as soon as it is fully in view. */}
      <Word name="tehran" className="on-view-sharpen [--in-view:entry_10%_entry_90%] mx-auto mt-6 -mb-[4%] w-full max-w-[96rem]" />
    </footer>
  );
}
