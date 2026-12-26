import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { mainNav } from '@/content/navigation';
import { site } from '@/content/site';

const pages = [...mainNav.slice(1), { label: 'رزرو نوبت', href: '/appointment' as const }];

/** Every page ends low: when to call beside the number, and under the line the name, the pages and the small print. */
export const Footer = () => {
  const { name, phone } = site;
  return (
    <footer className="panel foot on-dark">
      <div className="foot-call">
        <div>
          <h2 className="foot-title">
            <span className="inline-block">دلتون شور می‌زنه؟</span> <span className="inline-block">یه زنگ بزنید.</span>
          </h2>
          <p className="hidden text-lg sm:block">از دو ساعت گشتن تو گوگل خیلی بهتره.</p>
        </div>
        <ButtonLink href={phone.href} look="white" className="foot-number">
          <Icon shape={icons.phone} />
          <bdi className="whitespace-nowrap">{phone.label}</bdi>
          <SampleTag show={phone.sample} />
        </ButtonLink>
      </div>
      <div className="foot-rest">
        <p className="foot-name">
          <LogoMark className="h-7 w-auto flex-none" />
          {name}
        </p>
        <nav aria-label="صفحه‌های سایت">
          <ul className="foot-pages">
            {pages.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="foot-note">این نوشته‌ها جای معاینه رو نمی‌گیره. اگه حالش بده، زنگ بزنید یا برید نزدیک‌ترین مرکز شبانه‌روزی.</p>
      </div>
    </footer>
  );
};
