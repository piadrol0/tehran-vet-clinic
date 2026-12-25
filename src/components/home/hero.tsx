import type { CSSProperties } from 'react';
import { Arrow } from '@/components/ui/arrow';
import { ButtonLink } from '@/components/ui/button';
import { Choices } from '@/components/ui/choices';
import { FolderCard, TabIcon } from '@/components/ui/folder-card';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { PairHeading } from '@/components/ui/pair-heading';
import { Picture } from '@/components/ui/picture';
import { Word } from '@/components/ui/word';
import { species } from '@/content/species';
import { only } from '@/lib/choices';
import { toFa } from '@/lib/fa';

const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

/** The cat opens the page; the other two wait until one of them is chosen. */
const part = (id: string) => only(id, 'cat');

export const Hero = () => (
  <section aria-labelledby="hero-title" className="stage stage-shade hero mt-(--gutter)">
    <Choices>
      <Word name="tehran" className="hero-word in-sharpen" style={at(450)} />

      <div className="hero-animals in-settle">
        {species.map(({ id, image, picture }) => (
          <Picture
            key={id}
            src={image}
            alt={picture}
            sizes="(min-width: 1200px) 60vw, (min-width: 640px) 86vw, 120vw"
            lead={id === 'cat'}
            draggable={false}
            {...part(id)}
          />
        ))}
      </div>

      <div className="hero-copy on-dark">
        <PairHeading id="hero-title" as="h1" pair={['درمان', 'دلگرمی']} size="display" light className="in-side" />
        <div className="in-side ps-(--indent)" style={at(90)}>
          <p className="mt-4 max-w-[19rem] text-base text-white">
            کلینیک دامپزشکی طهران؛ از معاینه و واکسن تا جراحی، برای سگ، گربه و پرنده
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/appointment?pet=cat" data-carries="pet">
              رزرو نوبت
            </ButtonLink>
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
            {species.map(({ id, name, face }) => (
              <label key={id} className="pet-face">
                <input type="radio" name="hero-pet" value={id} defaultChecked={id === 'cat'} className="sr-only" />
                <Picture src={face} alt={name} sizes="56px" />
              </label>
            ))}
          </div>
          <p className="hero-pets-label" aria-live="polite">
            <span>همراه شما</span>
            {species.map(({ id, name }) => (
              <span key={id} className="font-semibold" {...part(id)}>
                {name}
              </span>
            ))}
          </p>
        </fieldset>

        <div className="hero-cards">
          <Link href="/services/checkup" className="glass glass-smoke hero-card-glass in-rise" style={at(160)}>
            <span className="hero-card-text in-resolve" style={at(420)}>
              <span className="tag">چکاپ سالانه</span>
              <span className="text-2xl text-balance">از نوک بینی تا سر دم</span>
            </span>
            <Arrow className="absolute end-3 top-3" />
          </Link>

          <Link href="/appointment?pet=cat" data-carries="pet" className="hero-card-folder in-rise" style={at(250)}>
            <FolderCard
              className="h-full"
              bodyClassName="px-[clamp(1.125rem,11cqi,2.125rem)] pb-6"
              tab={<TabIcon shape={icons.calendar} />}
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
              {species.map(({ id, pulse, pulseNote }) => (
                <span key={id} {...part(id)}>
                  <span className="flex items-end gap-[0.35em]">
                    <span className="numeral">{toFa(pulse)}</span>
                    {/* Beats as fast as the number says. */}
                    <Icon shape={icons.pulse} className="hero-beat" style={{ animationDuration: `${(60 / pulse).toFixed(3)}s` }} />
                  </span>
                  <span className="hero-stat-note">{pulseNote}</span>
                </span>
              ))}
            </span>
            <Arrow className="absolute end-3 top-3" />
          </Link>
        </div>
      </div>
    </Choices>
  </section>
);
