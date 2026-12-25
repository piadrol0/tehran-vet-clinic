import type { CSSProperties } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Choices } from '@/components/ui/choices';
import { Icon } from '@/components/ui/icon';
import { Link } from '@/components/ui/link';
import { Picture } from '@/components/ui/picture';
import { species, type HeroPet } from '@/content/species';
import { only } from '@/lib/choices';
import { rangeFa, toFa } from '@/lib/fa';

const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

/** The first animal opens the page; the others wait until one of them is chosen. */
const first = species[0]!.id;
const part = (id: string) => only(id, first);

/** As fast as the number says, for about six seconds. */
const beat = (pulse: number) => ({ '--beat': `${(60 / pulse).toFixed(3)}s`, '--beats': Math.round(pulse / 10) }) as CSSProperties;

const heart = 'M12 20.2 4.6 12.9a4.9 4.9 0 0 1 0-6.9 4.8 4.8 0 0 1 6.8 0l.6.6.6-.6a4.8 4.8 0 0 1 6.8 0 4.9 4.9 0 0 1 0 6.9Z';

const words: Record<HeroPet, { name: string; bring: string; heart: string }> = {
  dog: { name: 'سگ', bring: 'قلاده یادتون نره. دفترچهٔ واکسنش هم اگه هست، بیارید.', heart: 'ضربان سگ در دقیقه، وقتی آرومه' },
  cat: { name: 'گربه', bring: 'تو باکس بیاریدش، با یه پارچه که بوی خونه بده.', heart: 'ضربان گربه در دقیقه، وقتی آرومه' },
  bird: { name: 'پرنده', bring: 'با قفس خودش بیاریدش. کف قفس رو هم تمیز نکنید، به کارمون میاد.', heart: 'ضربان مرغ عشق در دقیقه، وقتی آرومه' },
};

export const Hero = () => (
  <section aria-labelledby="hero-title" className="panel panel-mist hero">
    <Choices>
      <div className="hero-words">
        <h1 id="hero-title" className="hero-title">
          <span>حال رفیقتون </span>
          <span>چطوره؟</span>
        </h1>
        <p className="lead in-appear max-w-[30rem]" style={at(80)}>
          اینجا کلینیک دامپزشکی طهرانه. چه فقط وقت واکسنشه، چه چند روزه بی‌حاله، بیاریدش ببینیمش.
        </p>
      </div>

      <div className="hero-photo">
        <div className="hero-frame dissolve">
          {species.map(({ id, photo, narrow, alt }) => (
            <Picture
              key={id}
              src={photo}
              narrow={{ src: narrow, sizes: '98vw' }}
              alt={alt}
              sizes="(min-width: 1024px) 84vw, 98vw"
              lead={id === first}
              {...part(id)}
            />
          ))}
        </div>
        <Link href="/care#vitals" className="hero-pulse lift">
          {species.map(({ id, vitals, pulse }) => (
            <span key={id} {...part(id)} className="flex items-center gap-3">
              <span className="heart">
                <Icon shape={heart} size={22} className="beat" style={{ ...beat(pulse), fill: 'currentColor' }} />
              </span>
              <span>
                <span className="block text-lg leading-7 font-extrabold">{typeof vitals.pulse === 'number' ? toFa(vitals.pulse) : rangeFa(vitals.pulse)}</span>
                <span className="block text-xs text-ink-2">{words[id].heart}</span>
              </span>
            </span>
          ))}
        </Link>
      </div>

      <div className="hero-card card-float in-appear" style={at(160)}>
        <fieldset>
          <legend className="subtitle mb-2.5">کی رو میارید؟</legend>
          <div className="seg">
            {species.map(({ id, face }) => (
              <label key={id}>
                <input type="radio" name="hero-pet" value={id} defaultChecked={id === first} className="sr-only" />
                <Picture src={face} alt="" sizes="40px" />
                {words[id].name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="min-h-[4.75rem] py-3 text-ink-2 sm:min-h-[3.75rem]" aria-live="polite">
          {species.map(({ id }) => (
            <p key={id} {...part(id)} className="pop">
              {words[id].bring}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href={`/appointment?pet=${first}`} data-carries="pet" className="grow justify-between!">
            نوبت بگیرید
          </ButtonLink>
          <ButtonLink href="/contact" look="line" className="grow">
            شماره و آدرس
          </ButtonLink>
        </div>
      </div>
    </Choices>
  </section>
);
