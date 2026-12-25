'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import { Icon, type IconName } from '@/components/ui/icon';
import type { HeroPet } from '@/content/species';
import { rangeFa } from '@/lib/fa';
import { BreathCounter } from './breath-counter';

type Reading = number | readonly [number, number];

type VitalsSpecies = {
  id: HeroPet;
  name: string;
  face: StaticImageData;
  vitals: Record<'temperature' | 'pulse' | 'breath', Reading>;
  advice: string;
};

const gauges: { key: keyof VitalsSpecies['vitals']; label: string; unit: string; icon: IconName; scale: [number, number]; how: string }[] = [
  {
    key: 'temperature',
    label: 'دمای بدن',
    unit: 'درجه',
    icon: 'thermometer',
    scale: [36, 43],
    how: 'با دماسنج دیجیتال مقعدی و ژل. اگر مقاومت می‌کند، رها کنید و بگذارید ما بگیریم.',
  },
  {
    key: 'pulse',
    label: 'نبض',
    unit: 'در دقیقه',
    icon: 'pulse',
    scale: [40, 300],
    how: 'دو انگشت را داخل ران، جایی که پا به بدن می‌رسد بگذارید. ۳۰ ثانیه بشمارید و دو برابر کنید.',
  },
  {
    key: 'breath',
    label: 'تنفس',
    unit: 'در دقیقه',
    icon: 'breath',
    scale: [0, 85],
    how: 'وقتی خواب است، بالا و پایین رفتن سینه یک نفس است. ۱۵ ثانیه بشمارید و در چهار ضرب کنید.',
  },
];

type Props = { species: VitalsSpecies[]; /** Adds the fifteen-second breath counter under the numbers. */ counter?: boolean };

export function Vitals({ species, counter }: Props) {
  const [id, setId] = useState<HeroPet>('cat');
  const current = species.find((item) => item.id === id)!;

  return (
    <div>
      <fieldset className="mb-6 flex flex-wrap items-center gap-1.5 sm:gap-3">
        <legend className="sr-only">حیوان شما</legend>
        {species.map((item) => (
          <label
            key={item.id}
            className="flex min-h-12 items-center gap-2 rounded-full border border-ink/20 py-1 ps-1 pe-3 transition-colors sm:min-h-14 sm:gap-3 sm:py-1.5 sm:ps-1.5 sm:pe-5 duration-200 hover:bg-white/30 has-checked:border-white has-checked:bg-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="vitals-species"
              value={item.id}
              checked={item.id === id}
              onChange={() => setId(item.id)}
              className="sr-only"
            />
            <Image src={item.face} alt="" sizes="44px" className="size-9 rounded-full bg-mist object-cover sm:size-11" />
            {item.name}
          </label>
        ))}
      </fieldset>

      <dl className="grid gap-4 md:grid-cols-3" aria-live="polite">
        {gauges.map(({ key, label, unit, icon, scale: [min, max], how }) => {
          const value = current.vitals[key];
          const [from, to] = typeof value === 'number' ? [value, value] : value;
          const position = (point: number) => (point - min) / (max - min);
          return (
            <div key={key} className="glass flex flex-col p-6 xl:p-7">
              <dt className="flex items-center gap-2.5 text-ink-2">
                <Icon name={icon} />
                {label}
              </dt>
              <dd className="mt-5">
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-[clamp(2.25rem,3.6vw,3.75rem)] leading-tight font-light">{rangeFa(value)}</span>
                  <span className="text-sm text-ink-2">{unit}</span>
                </span>
                <span aria-hidden="true" className="relative mt-5 block h-1.5 overflow-hidden rounded-full bg-ink/12">
                  <span
                    className="absolute inset-0 origin-right rounded-full bg-azure transition-transform duration-700 ease-settle"
                    style={{
                      transform: `translateX(${-position(from) * 100}%) scaleX(${Math.max(position(to) - position(from), 0.025)})`,
                    }}
                  />
                </span>
                <span className="mt-5 block text-sm text-ink-2">
                  {id === 'bird' && key !== 'breath' ? 'در خانه اندازه نگیرید؛ گرفتن پرنده در دست به او فشار می‌آورد.' : how}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>

      {counter && Array.isArray(current.vitals.breath) && (
        <BreathCounter key={id} species={current.name} range={current.vitals.breath as [number, number]} />
      )}

      <p className="mt-6 flex max-w-[46rem] gap-3 text-ink-2">
        <Icon name="alert" className="mt-1.5 flex-none" />
        {current.advice}
      </p>
    </div>
  );
}
