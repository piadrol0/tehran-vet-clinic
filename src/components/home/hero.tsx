'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type CSSProperties } from 'react';
import { Arrow } from '@/components/ui/arrow';
import { ButtonLink } from '@/components/ui/button';
import { FolderCard } from '@/components/ui/folder-card';
import { GlassObject } from '@/components/ui/glass-object';
import { Icon } from '@/components/ui/icon';
import { PairHeading } from '@/components/ui/pair-heading';
import { Word } from '@/components/ui/word';
import { species, speciesById, type HeroPet } from '@/content/species';
import { toFa } from '@/lib/fa';

const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

export function Hero() {
  const [pet, setPet] = useState<HeroPet>('cat');
  /** The other two animals are fetched once the page has settled, so they never compete with the first one. */
  const [others, setOthers] = useState(false);
  const current = speciesById(pet);

  useEffect(() => {
    const show = () => setOthers(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(show, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(show, 2500);
    return () => clearTimeout(id);
  }, []);

  return (
    <section aria-labelledby="hero-title" className="stage stage-shade hero mt-(--gutter)">
      <Word name="tehran" className="hero-word in-sharpen" style={at(450)} />

      <div className="hero-animals in-settle">
        {species.map(
          (item) =>
            (item.id === 'cat' || others) && (
              <Image
                key={item.id}
                src={item.image}
                alt={item.id === pet ? item.picture : ''}
                aria-hidden={item.id !== pet}
                data-active={item.id === pet || undefined}
                sizes="(min-width: 1200px) 60vw, (min-width: 640px) 86vw, 120vw"
                loading="eager"
                fetchPriority={item.id === 'cat' ? 'high' : 'low'}
                quality={75}
                draggable={false}
              />
            ),
        )}
      </div>

      <div className="hero-copy on-dark">
        <PairHeading id="hero-title" as="h1" pair={['درمان', 'دلگرمی']} size="display" light className="in-side" />
        <div className="in-side ps-(--indent)" style={at(90)}>
          <p className="mt-4 max-w-[19rem] text-base text-white">
            کلینیک دامپزشکی طهران؛ از معاینه و واکسن تا جراحی، برای سگ، گربه و پرنده
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/appointment?pet=${pet}`}>رزرو نوبت</ButtonLink>
            <ButtonLink href="/contact" look="white">
              تماس با ما
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="hero-side">
        <fieldset className="hero-pets in-far" style={at(420)}>
          <legend className="sr-only">حیوان همراه شما</legend>
          <div className="flex">
            {species.map((item) => (
              <label key={item.id} className="pet-face" data-active={item.id === pet || undefined}>
                <input
                  type="radio"
                  name="hero-pet"
                  value={item.id}
                  checked={item.id === pet}
                  onChange={() => setPet(item.id)}
                  className="sr-only"
                />
                <Image src={item.face} alt={item.name} sizes="64px" loading="eager" />
              </label>
            ))}
          </div>
          <p className="hero-pets-label" aria-live="polite">
            <span>همراه شما</span>
            <span className="font-semibold">{current.name}</span>
          </p>
        </fieldset>

        <div className="hero-cards">
          <Link href="/services/checkup" className="glass glass-smoke hero-card-glass in-rise" style={at(160)}>
            <GlassObject name="heart" sizes="180px" eager className="hero-card-object" />
            <span className="hero-card-text in-resolve" style={at(420)}>
              <span className="tag">چکاپ سالانه</span>
              <span className="hero-card-title text-xl leading-normal text-balance">از نوک بینی تا سر دم</span>
            </span>
            <Arrow className="absolute end-3 top-3" />
          </Link>

          <Link href={`/appointment?pet=${pet}`} className="hero-card-folder in-rise" style={at(250)}>
            <FolderCard
              className="h-full"
              bodyClassName="px-[clamp(1.125rem,11cqi,2.125rem)] pb-6"
              tab={<GlassObject name="yarn" sizes="110px" eager className="h-auto w-full drop-shadow-[0_10px_12px_rgb(0_99_235/0.28)]" />}
              corner={<Arrow white />}
            >
              <span className="in-resolve block" style={at(510)}>
                <span className="hero-card-title block text-xl leading-normal text-ink-2">نوبت آنلاین</span>
                <span className="mt-2 block text-xs leading-6 text-ink-3">
                  روز و بازه را انتخاب کنید؛ برای هماهنگی تماس می‌گیریم
                </span>
              </span>
            </FolderCard>
          </Link>

          <Link href="/care#vitals" className="glass glass-smoke hero-card-stat in-rise" style={at(340)}>
            <span className="in-resolve block" style={at(600)}>
              <span className="flex items-end gap-[0.35em]">
                <span className="numeral">{toFa(current.pulse)}</span>
                <Icon
                  name="heart"
                  className="hero-beat"
                  style={{ animationDuration: `${(60 / current.pulse).toFixed(3)}s` }}
                />
              </span>
              <span className="hero-stat-note">{current.pulseNote}</span>
            </span>
            <Arrow className="absolute end-3 top-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
