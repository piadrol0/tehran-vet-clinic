import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { Picture } from '@/components/ui/picture';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { mainNav } from '@/content/navigation';
import { site } from '@/content/site';
import { picture } from '@/lib/pictures';

const pages = [...mainNav.slice(1), { label: 'رزرو نوبت', href: '/appointment' as const }];

/** Every page closes the way the homepage opens: an animal in front of a large word. It sits on the ledge that holds the small print. */
export const Footer = () => {
  const { name, phone } = site;
  return (
    <footer className="panel foot on-dark">
      <div className="foot-scene">
        <Word className="foot-word" />
        <div className="foot-animal">
          <Picture src={picture('photos/scene-dog')} alt="" sizes="(min-width: 64rem) 27rem, min(52vw, 24rem)" draggable={false} />
        </div>
        <div className="foot-words">
          <h2 className="foot-title">
            <span>دلتون شور می‌زنه؟ </span>
            <span>یه زنگ بزنید.</span>
          </h2>
          <p className="foot-text">از دو ساعت گشتن تو گوگل خیلی بهتره.</p>
          <ButtonLink href={phone.href} look="white" className="foot-call">
            <Icon shape={icons.phone} />
            <bdi className="whitespace-nowrap">{phone.label}</bdi>
            <SampleTag show={phone.sample} />
          </ButtonLink>
        </div>
        <nav aria-label="صفحه‌های سایت" className="foot-pages">
          <ul>
            {pages.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="foot-ledge">
        <p className="foot-name">
          <LogoMark className="h-7 w-auto flex-none" />
          {name}
        </p>
        <p className="foot-note">چیزهایی که اینجا نوشتیم جای معاینه رو نمی‌گیره. اگه حالش بده، زنگ بزنید یا برید نزدیک‌ترین مرکز شبانه‌روزی.</p>
      </div>
    </footer>
  );
};
