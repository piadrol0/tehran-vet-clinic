'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cx } from '@/lib/cx';
import { rangeFa, toFa } from '@/lib/fa';

const SECONDS = 15;
const FACTOR = 60 / SECONDS;

type Props = { species: string; range: readonly [low: number, high: number] };

const verdict = (perMinute: number, [low, high]: Props['range']) => {
  if (!perMinute) return 'هیچ نفسی ثبت نشد. با هر بار بالا آمدن سینه یک بار بزنید.';
  if (perMinute > high)
    return 'بیشتر از محدودهٔ معمول است. وقتی خواب است دوباره بشمارید و اگر باز بالا بود تماس بگیرید. اگر با دهان باز نفس می‌کشد یا تقلا می‌کند، منتظر شمارش دوم نمانید.';
  if (perMinute < low) return 'کمتر از محدودهٔ معمول است. یک بار دیگر بشمارید؛ اگر بی‌حال است همین حالا تماس بگیرید.';
  return 'در محدودهٔ معمول استراحت است. این عدد را با تاریخ امروز یادداشت کنید.';
};

/** Tap once per breath for fifteen seconds; the result is multiplied up to a minute. */
export function BreathCounter({ species, range }: Props) {
  const [phase, setPhase] = useState<'ready' | 'counting' | 'done'>('ready');
  const [count, setCount] = useState(0);
  const [left, setLeft] = useState(SECONDS);

  useEffect(() => {
    if (phase !== 'counting') return;
    const startedAt = performance.now();
    const timer = setInterval(() => {
      const rest = SECONDS - (performance.now() - startedAt) / 1000;
      setLeft(Math.max(Math.ceil(rest), 0));
      if (rest <= 0) setPhase('done');
    }, 100);
    return () => clearInterval(timer);
  }, [phase]);

  const press = () => {
    if (phase === 'counting') setCount((value) => value + 1);
    if (phase === 'ready') setPhase('counting');
  };

  const again = () => {
    setCount(0);
    setLeft(SECONDS);
    setPhase('ready');
  };

  const perMinute = count * FACTOR;

  return (
    <div className="glass mt-4 grid items-center gap-x-[clamp(2rem,5vw,6rem)] gap-y-8 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] xl:p-10">
      <div>
        <h3 className="text-2xl">تنفسش را با هم بشماریم</h3>
        <p className="mt-3 max-w-[36rem] text-ink-2">
          وقتی خواب یا آرام است، دایره را بزنید تا {toFa(SECONDS)} ثانیه شروع شود. بعد با هر بار بالا آمدن سینه یک بار بزنید. {species} سالم در استراحت{' '}
          {rangeFa(range)} بار در دقیقه نفس می‌کشد.
        </p>
        <div role="status" className="mt-5 max-w-[36rem] md:min-h-[7rem]">
          {phase === 'done' && <p className="font-medium">{verdict(perMinute, range)}</p>}
        </div>
        {phase === 'done' && (
          <Button look="line" small className="mt-3" onClick={again}>
            دوباره بشمار
          </Button>
        )}
      </div>

      <button
        type="button"
        onClick={press}
        disabled={phase === 'done'}
        className="relative mx-auto grid size-[15rem] touch-manipulation place-items-center rounded-full bg-white/45 text-center transition-[background-color,transform] duration-150 select-none enabled:hover:bg-white/60 enabled:active:scale-[0.97] sm:size-[17rem]"
      >
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
          <circle cx="50" cy="50" r="48" fill="none" stroke="rgb(23 56 74 / 0.12)" strokeWidth="1.5" />
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            pathLength="100"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={phase === 'ready' ? 100 : (left / SECONDS) * 100}
            className={cx('stroke-azure transition-[stroke-dashoffset] duration-1000 ease-linear', phase === 'ready' && 'opacity-0')}
          />
        </svg>
        {phase === 'ready' && <span className="text-2xl">شروع</span>}
        {phase === 'counting' && (
          <span>
            <span className="block text-[5rem] leading-none font-extralight">{toFa(count)}</span>
            <span className="mt-2 block text-sm text-ink-2">{toFa(left)} ثانیه مانده</span>
          </span>
        )}
        {phase === 'done' && (
          <span className="text-ink">
            <span className="block text-[5rem] leading-none font-extralight">{toFa(perMinute)}</span>
            <span className="mt-2 block text-sm text-ink-2">نفس در دقیقه</span>
          </span>
        )}
      </button>
    </div>
  );
}
