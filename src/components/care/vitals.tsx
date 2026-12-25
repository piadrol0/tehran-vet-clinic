import type { ComponentType, CSSProperties } from 'react';
import { Choices } from '@/components/ui/choices';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Picture } from '@/components/ui/picture';
import { species, type Species } from '@/content/species';
import { only } from '@/lib/choices';
import { rangeFa } from '@/lib/fa';

type Reading = Species['vitals']['pulse'];

const gauges: { key: keyof Species['vitals']; label: string; unit: string; icon: string; scale: [number, number]; how: string }[] = [
  {
    key: 'temperature',
    label: 'دمای بدن',
    unit: 'درجه',
    icon: icons.thermometer,
    scale: [36, 43],
    how: 'با دماسنج دیجیتال مقعدی و ژل. اگر مقاومت می‌کند، رها کنید و بگذارید ما بگیریم.',
  },
  {
    key: 'pulse',
    label: 'نبض',
    unit: 'در دقیقه',
    icon: icons.pulse,
    scale: [40, 300],
    how: 'دو انگشت را داخل ران، جایی که پا به بدن می‌رسد بگذارید. ۳۰ ثانیه بشمارید و دو برابر کنید.',
  },
  {
    key: 'breath',
    label: 'تنفس',
    unit: 'در دقیقه',
    icon: icons.breath,
    scale: [0, 85],
    how: 'وقتی خواب است، بالا و پایین رفتن سینه یک نفس است. ۱۵ ثانیه بشمارید و در چهار ضرب کنید.',
  },
];

const part = (ids: string) => only(ids, 'cat');

/** Where a reading lies on its gauge. The bar slides between the three when the animal changes. */
const bar = (reading: Reading, [min, max]: [number, number]) => {
  const [from, to] = typeof reading === 'number' ? [reading, reading] : reading;
  const at = (point: number) => (point - min) / (max - min);
  return `translateX(${(-at(from) * 100).toFixed(2)}%) scaleX(${Math.max(at(to) - at(from), 0.025).toFixed(4)})`;
};

type Props = {
  /** Goes under the numbers, once per animal. Passed in, so that only the page that has it loads it. */
  counter?: ComponentType<{ species: string; range: readonly [low: number, high: number] }>;
};

export const Vitals = ({ counter: Counter }: Props) => (
  <Choices className="vitals">
    <fieldset className="mb-6 flex flex-wrap items-center gap-1.5 sm:gap-3">
      <legend className="sr-only">حیوان شما</legend>
      {species.map(({ id, name, face }) => (
        <label
          key={id}
          className="flex min-h-12 items-center gap-2 rounded-full border border-ink/20 py-1 ps-1 pe-3 transition-colors duration-200 hover:bg-white/30 has-checked:border-white has-checked:bg-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink sm:min-h-14 sm:gap-3 sm:py-1.5 sm:ps-1.5 sm:pe-5"
        >
          <input type="radio" name="vitals-species" value={id} defaultChecked={id === 'cat'} className="sr-only" />
          <Picture src={face} alt="" sizes="44px" className="size-9 rounded-full bg-mist object-cover sm:size-11" />
          {name}
        </label>
      ))}
    </fieldset>

    <dl className="grid gap-4 md:grid-cols-3" aria-live="polite">
      {gauges.map(({ key, label, unit, icon, scale, how }) => (
        <div key={key} className="glass flex flex-col p-6 xl:p-7">
          <dt className="flex items-center gap-2.5 text-ink-2">
            <Icon shape={icon} />
            {label}
          </dt>
          <dd className="mt-5">
            <span className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-[clamp(2.25rem,3.6vw,3.75rem)] leading-tight font-light">
                {species.map(({ id, vitals }) => (
                  <span key={id} {...part(id)}>
                    {rangeFa(vitals[key])}
                  </span>
                ))}
              </span>
              <span className="text-sm text-ink-2">{unit}</span>
            </span>
            <span aria-hidden="true" className="relative mt-5 block h-1.5 overflow-hidden rounded-full bg-ink/12">
              <span
                className="gauge"
                style={Object.fromEntries(species.map(({ id, vitals }) => [`--${id}`, bar(vitals[key], scale)])) as CSSProperties}
              />
            </span>
            {key === 'breath' ? (
              <span className="mt-5 block text-sm text-ink-2">{how}</span>
            ) : (
              <>
                <span {...part('cat dog')} className="mt-5 block text-sm text-ink-2">
                  {how}
                </span>
                <span {...part('bird')} className="mt-5 block text-sm text-ink-2">
                  در خانه اندازه نگیرید؛ گرفتن پرنده در دست به او فشار می‌آورد.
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

    <p className="mt-6 flex max-w-[46rem] gap-3 text-ink-2">
      <Icon shape={icons.alert} className="mt-1.5 flex-none" />
      {species.map(({ id, advice }) => (
        <span key={id} {...part(id)}>
          {advice}
        </span>
      ))}
    </p>
  </Choices>
);
