import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { mainNav } from '@/content/navigation';
import { site } from '@/content/site';

/** The page ends on the ground it opened with: who we are, one number to call, and the way to every page. */
export const Footer = () => {
  const { name, phone } = site;
  return (
    <footer className="panel panel-mist mb-(--gutter)">
      <div className="wrap grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-4 pt-[clamp(1.75rem,3.2vw,3rem)] lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-3 text-lg font-extrabold">
            <LogoMark className="h-8 w-auto text-white" />
            {name}
          </p>
          <p className="mt-3 text-pretty text-ink-2">دلتون شور می‌زنه؟ یه زنگ بزنید. از دو ساعت گشتن تو گوگل خیلی بهتره.</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-3">
            <a href={phone.href} className="py-1 text-2xl font-extrabold whitespace-nowrap">
              <bdi>{phone.label}</bdi>
            </a>
            <SampleTag show={phone.sample} />
          </p>
        </div>
        <div className="flex flex-col justify-between gap-y-3">
          <nav aria-label="صفحه‌های سایت">
            <ul className="flex flex-wrap gap-x-6 sm:gap-x-8">
              {mainNav.slice(1).map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-10 items-center font-medium underline-offset-8 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm text-balance text-ink-2">
            چیزهایی که اینجا نوشتیم جای معاینه رو نمی‌گیره. اگه حالش بده، زنگ بزنید یا برید نزدیک‌ترین مرکز شبانه‌روزی.
          </p>
        </div>
      </div>
      <div className="foot-word">
        <Word />
      </div>
    </footer>
  );
};
