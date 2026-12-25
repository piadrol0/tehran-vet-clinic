import Link from 'next/link';
import { BookingBanner } from '@/components/booking-banner';
import { PageStage } from '@/components/page-stage';
import { StepCards } from '@/components/step-cards';
import { Arrow } from '@/components/ui/arrow';
import { FolderPhoto } from '@/components/ui/folder-photo';
import { PairHeading } from '@/components/ui/pair-heading';
import { principles, visit } from '@/content/about';
import { speciesById } from '@/content/species';
import { pageMetadata } from '@/lib/seo';
import internal from '@/assets/photos/dept-internal.webp';
import lab from '@/assets/photos/lab-hands.webp';

export const metadata = pageMetadata({
  title: 'درباره ما',
  description:
    'کلینیک دامپزشکی طهران چطور کار می‌کند: توضیح پیش از درمان، آرامش پیش از معاینه و برآورد پیش از هزینه. اولین مراجعه، قدم به قدم.',
  path: '/about',
});

const dog = speciesById('dog');

const doors = [
  { label: 'پزشکان', href: '/doctors', photo: internal, alt: 'سگ پامرانین در آغوش دامپزشکی با روپوش سرمه‌ای', position: '50% 38%' },
  { label: 'امکانات', href: '/facilities', photo: lab, alt: 'کار با نمونهٔ آزمایشگاهی با دستکش آبی', position: '50% 14%' },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageStage
        word="about"
        pair={['شهر', 'حیوان‌هایش']}
        lead="طهران را قدیم این‌طور می‌نوشتند. شهر عوض شد، ولی هنوز پر از حیوان است: سگِ آپارتمان، گربهٔ پشت پنجره و پرنده‌ای که با صدای کلید بیدار می‌شود."
        subject={{ animal: dog.image, alt: dog.picture }}
      />

      <section aria-labelledby="how-title" className="wrap pt-(--section)">
        <h2 id="how-title" className="text-xl text-ink-2">
          سه قولی که در هر مراجعه می‌دهیم
        </h2>
        <dl className="mt-8">
          {principles.map(({ title, text }) => (
            <div
              key={title}
              className="grid items-baseline gap-x-[clamp(2rem,5vw,6rem)] gap-y-3 border-t hairline py-[clamp(1.75rem,3.2vw,3.25rem)] last:border-b lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
            >
              <dt className="text-title">{title}</dt>
              <dd className="max-w-[32rem] text-lg text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="visit-title" className="wrap pt-(--section)">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-2">
          <PairHeading id="visit-title" pair={['اولین دیدار', 'چهار قدمش']} />
          <p className="max-w-[32rem] text-lg text-ink-2 lg:justify-self-end">
            اگر بدانید چه پیش می‌آید، شما هم آرام‌تر می‌آیید و حیوان‌تان این را می‌فهمد.
          </p>
        </div>
        <StepCards steps={visit} />
      </section>

      <section aria-label="ادامهٔ آشنایی" className="wrap grid gap-x-4 gap-y-8 pt-(--section) md:grid-cols-2">
        {doors.map(({ label, href, photo, alt, position }) => (
          <Link key={href} href={href} className="block text-white">
            <FolderPhoto src={photo} alt={alt} position={position} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[4/3]">
              <span className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-4">
                <span className="glass glass-smoke glass-label rounded-full px-6 py-3 text-xl">{label}</span>
                <Arrow white />
              </span>
            </FolderPhoto>
          </Link>
        ))}
      </section>

      <BookingBanner />
    </>
  );
}
