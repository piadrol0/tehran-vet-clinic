import { FolderPhoto } from '@/components/ui/folder-photo';
import { PairHeading } from '@/components/ui/pair-heading';
import { TextLink } from '@/components/ui/text-link';
import { principles } from '@/content/about';
import { picture } from '@/lib/pictures';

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

      <FolderPhoto
        src={picture('photos/calm-dog')}
        alt="دست دستکش‌پوشِ دامپزشک روی سر سگی که آرام دراز کشیده است"
        sizes="(min-width: 1024px) 44vw, (min-width: 640px) 91vw, 86vw"
        heights="45vw, 76vw, 103vw"
        position="62% 50%"
        className="aspect-[5/6] sm:aspect-[6/5] lg:aspect-[1/1.02]"
      />
    </section>
  );
}
