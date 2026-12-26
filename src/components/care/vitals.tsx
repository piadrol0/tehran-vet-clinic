import type { ComponentType, CSSProperties, ReactNode } from 'react';
import { Choices } from '@/components/ui/choices';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Picture } from '@/components/ui/picture';
import { species, type Species } from '@/content/species';
import { only } from '@/lib/choices';
import { rangeFa } from '@/lib/fa';

type Reading = Species['vitals']['pulse'];

const gauges: { key: keyof Species['vitals']; label: string; unit: string; scale: [number, number]; how: string }[] = [
  { key: 'temperature', label: 'دما', unit: 'درجه', scale: [36, 43], how: 'تب‌سنج دیجیتال رو با یه کم ژل چرب کنید و آروم از مقعد بگیرید. اگه نذاشت، اصرار نکنید؛ بسپاریدش به ما.' },
  { key: 'pulse', label: 'نبض', unit: 'بار در دقیقه', scale: [40, 300], how: 'دو تا انگشتتون رو بذارید قسمت داخلی رونش، ۳۰ ثانیه بشمارید و ضرب‌در دو کنید.' },
  { key: 'breath', label: 'نفس', unit: 'بار در دقیقه', scale: [0, 85], how: 'وقتی خوابه، بشمارید سینه‌ش تو ۱۵ ثانیه چند بار بالا میاد و ضرب‌در چهار کنید.' },
];

const first = species[0]!.id;
const part = (ids: string) => only(ids, first);

/** Where a reading lies on its gauge, cut out of a full bar so that its ends stay round. */
const bar = (reading: Reading, [min, max]: [number, number]) => {
  const [from, to] = typeof reading === 'number' ? [reading, reading] : reading;
  const at = (point: number) => ((point - min) / (max - min)) * 100;
  return `inset(0 ${at(from).toFixed(1)}% 0 ${(100 - at(to)).toFixed(1)}% round 99px)`;
};

type Props = {
  /** Title and introduction. The choice of animal stands beside them. */
  children: ReactNode;
  /** Goes under the numbers, once per animal. Passed in, so that only the page that has it loads it. */
  counter?: ComponentType<{ species: string; range: readonly [low: number, high: number] }>;
};

export const Vitals = ({ children, counter: Counter }: Props) => (
  <Choices className="vitals">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
      <div>{children}</div>
      <fieldset className="w-full sm:w-[26rem]">
        <legend className="sr-only">حیوون شما</legend>
        <div className="seg bg-white!">
          {species.map(({ id, name, face }) => (
            <label key={id}>
              <input type="radio" name="vitals-species" value={id} defaultChecked={id === first} className="sr-only" />
              <Picture src={face} alt="" sizes="40px" />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
    </div>

    <dl tabIndex={0} className="rail mt-[clamp(1.25rem,2.6vw,2.5rem)] gap-2.5 sm:grid sm:gap-(--gap) md:grid-cols-3" style={{ '--stop': '84%', '--pad': '1.125rem' } as CSSProperties} aria-live="polite">
      {gauges.map(({ key, label, unit, scale, how }) => (
        <div key={key} className="card @container p-5 sm:p-6">
          <dt className="flex items-baseline justify-between gap-3">
            <span className="subtitle">{label}</span>
            <span className="text-sm text-ink-2">{unit}</span>
          </dt>
          <dd>
            <span className="mt-1 block text-[clamp(1.75rem,14.5cqi,3.5rem)] leading-snug font-extrabold whitespace-nowrap">
              {species.map(({ id, vitals }) => (
                <span key={id} {...part(id)} className="pop inline-block">
                  {rangeFa(vitals[key])}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="relative mt-3 block h-2.5 overflow-hidden rounded-full bg-[#e2eff6]">
              <span
                className="gauge"
                style={Object.fromEntries(species.map(({ id, vitals }) => [`--${id}`, bar(vitals[key], scale)])) as CSSProperties}
              />
            </span>
            {key === 'breath' ? (
              <span className="mt-4 block text-ink-2">{how}</span>
            ) : (
              <>
                <span {...part('cat dog')} className="mt-4 block text-ink-2">
                  {how}
                </span>
                <span {...part('bird')} className="mt-4 block text-ink-2">
                  این یکی رو تو خونه نگیرید. پرنده تو دست آدم خیلی می‌ترسه.
                </span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>

    {Counter &&
      species.map(({ id, name, vitals: { breath } }) => (
        <div key={id} {...part(id)}>
          {typeof breath !== 'number' && <Counter species={name} range={breath} />}
        </div>
      ))}

    <p className="mt-2.5 flex gap-3 rounded-(--card) bg-peach px-5 py-4 text-[#5c2a19] sm:mt-(--gap) sm:px-6">
      <Icon shape={icons.alert} className="mt-1 flex-none" />
      {species.map(({ id, advice }) => (
        <span key={id} {...part(id)}>
          {advice}
        </span>
      ))}
    </p>
  </Choices>
);
