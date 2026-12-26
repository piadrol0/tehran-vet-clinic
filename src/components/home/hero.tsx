import type { CSSProperties } from 'react';
import { Flight } from '@/components/home/flight';
import { ButtonLink } from '@/components/ui/button';
import { Choices } from '@/components/ui/choices';
import { Corner } from '@/components/ui/corner';
import { Icon } from '@/components/ui/icon';
import { Link } from '@/components/ui/link';
import { Picture } from '@/components/ui/picture';
import { SampleTag } from '@/components/ui/sample-tag';
import { Word } from '@/components/ui/word';
import { doctors } from '@/content/doctors';
import { species, type HeroPet } from '@/content/species';
import { only } from '@/lib/choices';
import { toFa } from '@/lib/fa';
import { picture } from '@/lib/pictures';

const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

/** The first animal opens the page; the others wait until one of them is chosen. */
const first = species[0]!.id;
const part = (id: string) => only(id, first);

/** As fast as the number says, for about six seconds. */
const beat = (pulse: number) => ({ '--beat': `${(60 / pulse).toFixed(3)}s`, '--beats': Math.round(pulse / 10) }) as CSSProperties;

const heart = 'M12 20.2 4.6 12.9a4.9 4.9 0 0 1 0-6.9 4.8 4.8 0 0 1 6.8 0l.6.6.6-.6a4.8 4.8 0 0 1 6.8 0 4.9 4.9 0 0 1 0 6.9Z';

const words: Record<HeroPet, { name: string; bring: string; book: string; pulse: string }> = {
  dog: {
    name: 'سگ',
    bring: 'قلاده یادتون نره. دفترچهٔ واکسنش هم اگه هست، بیارید.',
    book: 'برای سگتون نوبت بگیرید',
    pulse: 'ضربان سگ در دقیقه، وقتی آرومه',
  },
  cat: {
    name: 'گربه',
    bring: 'تو باکس بیاریدش، با یه پارچه که بوی خونه بده.',
    book: 'برای گربه‌تون نوبت بگیرید',
    pulse: 'ضربان گربه در دقیقه، وقتی آرومه',
  },
  bird: {
    name: 'پرنده',
    bring: 'با قفس خودش بیاریدش. کف قفس رو هم تمیز نکنید، به کارمون میاد.',
    book: 'برای پرنده‌تون نوبت بگیرید',
    pulse: 'ضربان مرغ عشق در دقیقه، وقتی آرومه',
  },
};

export const Hero = () => (
  <section aria-labelledby="hero-title" className="panel panel-mist hero">
    <Choices>
      <div className="hero-words">
        <h1 id="hero-title" className="hero-title">
          <span>حال رفیقتون </span>
          <span>چطوره؟</span>
        </h1>
        <p className="lead">
          اینجا کلینیک دامپزشکی طهرانه. چه وقت واکسنش شده، چه چند روزه بی‌حاله و دلتون شور می‌زنه، بیاریدش پیش ما تا با هم ببینیم
          چی لازم داره.
        </p>
      </div>

      <div className="hero-scene">
        <Word className="hero-name" />
        <div className="hero-animal">
          {species.map(({ id, portrait, alt }) => (
            <Picture
              key={id}
              src={portrait}
              alt={alt}
              sizes="(min-width: 80rem) min(50vw, 52rem), (min-width: 48rem) 57vw, 74vw"
              lead={id === first}
              draggable={false}
              {...part(id)}
            />
          ))}
        </div>
      </div>

      <div className="hero-who in-appear" style={at(260)}>
        <div className="hero-card">
          <div className="folder">
            <div className="hero-face">
              {species.map(({ id, face }) => (
                <Picture key={id} src={face} alt="" sizes="60px" {...part(id)} />
              ))}
            </div>
            <fieldset>
              <legend className="subtitle">کی رو میارید؟</legend>
              <div className="seg">
                {species.map(({ id }) => (
                  <label key={id}>
                    <input type="radio" name="hero-pet" value={id} defaultChecked={id === first} className="sr-only" />
                    {words[id].name}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="hero-bring" aria-live="polite">
              {species.map(({ id }) => (
                <p key={id} {...part(id)} className="pop">
                  {words[id].bring}
                </p>
              ))}
            </div>
            <Link href={`/appointment?pet=${first}`} data-carries="pet" className="hero-go">
              {species.map(({ id }) => (
                <span key={id} {...part(id)} className="sr-only">
                  {words[id].book}
                </span>
              ))}
              <Corner white />
            </Link>
          </div>
        </div>
        <Flight className="hero-bird" {...only('dog cat', first)}>
          <span className="bird-path">
            <span className="bird-view">
              <Picture src={picture('photos/bird-flight')} alt="" sizes="(min-width: 80rem) 960px, (min-width: 48rem) 720px, 480px" className="bird-wings" />
            </span>
          </span>
          <Picture src={picture('photos/bird-sitting')} alt="" sizes="120px" className="bird-sitting" />
        </Flight>
      </div>

      <div className="hero-actions">
        <ButtonLink href={`/appointment?pet=${first}`} data-carries="pet">
          براش نوبت بگیرید
        </ButtonLink>
        <ButtonLink href="/contact" look="white">
          شماره و آدرس
        </ButtonLink>
      </div>

      <Link href="/about#visit-title" className="hero-tile hero-first glass in-appear" style={at(180)}>
        <Picture src={picture('photos/first-visit')} alt="" sizes="112px" />
        <span>
          <span className="hero-label">دفعهٔ اوله؟</span>
          <span className="hero-tile-title">بیاید با هم آشنا بشیم</span>
        </span>
        <Corner />
      </Link>

      <Link href="/doctors" className="hero-team glass in-appear" style={at(420)}>
        <span className="hero-team-faces">
          {doctors.map(({ id, face }) => face && <Picture key={id} src={face} alt="" sizes="40px" />)}
        </span>
        با دکترها آشنا بشید
        <SampleTag show={doctors.some(({ name }) => !name)} className="hero-team-tag" />
      </Link>

      <Link href="/care#vitals" className="hero-tile hero-pulse glass in-appear" style={at(340)}>
        {species.map(({ id, vitals, pulse }) => (
          <span key={id} {...part(id)}>
            <span className="heart">
              <Icon shape={heart} size={22} className="beat" style={beat(pulse)} />
            </span>
            <span className="hero-figure">
              {typeof vitals.pulse === 'number' ? (
                toFa(vitals.pulse)
              ) : (
                <>
                  {toFa(vitals.pulse[0])} <small>تا</small> {toFa(vitals.pulse[1])}
                </>
              )}
            </span>
            <span className="hero-note">{words[id].pulse}</span>
          </span>
        ))}
        <Corner />
      </Link>
    </Choices>
  </section>
);
