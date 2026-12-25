import { FolderPhoto } from '@/components/ui/folder-photo';
import { GlassObject } from '@/components/ui/glass-object';
import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { principles } from '@/content/about';
import calmDog from '@/assets/photos/calm-dog.webp';

export function About() {
  return (
    <section aria-labelledby="about-title" className="wrap grid items-center gap-y-12 py-(--section) lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-x-[clamp(3rem,7vw,8rem)]">
      <div>
        <PairHeading id="about-title" pair={['اول آرامش', 'بعد معاینه']} />
        <p className="mt-6 max-w-[34rem] text-lg text-ink-2 lg:ps-(--indent)">
          حیوانی که نترسیده باشد بهتر معاینه می‌شود. برای همین کار ما با چند دقیقه سکوت شروع می‌شود، نه با دستگاه.
        </p>
        <dl className="mt-10 lg:ps-(--indent)">
          {principles.map(({ title, text }) => (
            <div key={title} className="border-t hairline py-5">
              <dt className="text-xl">{title}</dt>
              <dd className="mt-1 text-sm text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
        <TextLink href="/about" className="mt-2 lg:ms-(--indent)">
          بیشتر دربارهٔ ما
        </TextLink>
      </div>

      <div className="relative">
        <FolderPhoto
          src={calmDog}
          alt="دست دستکش‌پوشِ دامپزشک روی سر سگی که آرام دراز کشیده است"
          sizes="(min-width: 1024px) 48vw, 92vw"
          position="62% 50%"
          className="aspect-[5/6] sm:aspect-[6/5] lg:aspect-[1/1.02]"
        />
        <GlassObject
          name="paw"
          sizes="(min-width: 1024px) 220px, 130px"
          className="pointer-events-none absolute -bottom-12 left-2 lg:-left-6 w-[clamp(7.5rem,17vw,14rem)] -rotate-12 drop-shadow-[0_24px_28px_rgb(38_82_104/0.35)]"
        />
      </div>
    </section>
  );
}
