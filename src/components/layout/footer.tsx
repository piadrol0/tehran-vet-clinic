import { ButtonLink } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { mainNav } from '@/content/navigation';
import { serviceName, services } from '@/content/services';
import { site } from '@/content/site';

const title = 'subtitle mb-2';
const entry = 'inline-block py-1 text-ink-2 underline-offset-8 hover:text-ink hover:underline';

/** The page ends on the same ground it opened with. */
export function Footer() {
  const { name, phone, email } = site;
  return (
    <footer className="panel panel-mist mb-(--gutter)">
      <div className="wrap grid gap-x-(--gap) grid-cols-2 gap-y-10 pt-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)]">
        <div className="col-span-2 lg:col-span-1">
          <p className="flex items-center gap-3.5 text-xl font-extrabold">
            <LogoMark className="h-10 w-auto text-white" />
            {name}
          </p>
          <p className="lead mt-4 max-w-[26rem]">دلتون شور می‌زنه؟ یه زنگ بزنید. از دو ساعت گشتن تو گوگل خیلی بهتره.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href={phone.href} className="text-2xl font-extrabold whitespace-nowrap">
              <bdi>{phone.label}</bdi>
            </a>
            <SampleTag show={phone.sample} />
          </p>
          <p className="flex flex-wrap items-center gap-x-3">
            <a href={email.href} className="link py-1">
              <bdi>{email.label}</bdi>
            </a>
            <SampleTag show={email.sample} />
          </p>
          <ButtonLink href="/appointment" className="mt-5">
            نوبت بگیرید
          </ButtonLink>
        </div>

        <nav aria-label="خدمات کلینیک">
          <h2 className={title}>چه کاری از دستمون برمیاد؟</h2>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={entry}>
                  {serviceName(service)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="صفحه‌های سایت">
          <h2 className={title}>بقیهٔ سایت</h2>
          <ul>
            {mainNav.slice(1).map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={entry}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="wrap mt-10 max-w-none text-sm text-ink-2">
        چیزهایی که اینجا نوشتیم جای معاینه رو نمی‌گیره. اگه حالش بده، زنگ بزنید یا برید نزدیک‌ترین مرکز شبانه‌روزی.
      </p>
      <div className="wrap py-[clamp(1.5rem,3.2vw,3rem)]">
        <Word />
      </div>
    </footer>
  );
}
