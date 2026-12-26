'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cx } from '@/lib/cx';
import { rangeFa, toFa } from '@/lib/fa';

const SECONDS = 15;
const FACTOR = 60 / SECONDS;

type Props = { species: string; range: readonly [low: number, high: number] };

const verdict = (perMinute: number, [low, high]: Props['range']) => {
  if (!perMinute) return 'چیزی ثبت نشد. هر بار که سینه‌ش بالا اومد، یه بار بزنید.';
  if (perMinute > high)
    return 'بیشتر از حد معموله. هول نکنید؛ وقتی خوابید یه بار دیگه بشمارید و اگه باز هم بالا بود، زنگ بزنید. ولی اگه با دهن باز نفس می‌کشه یا برای نفس کشیدن زور می‌زنه، منتظر شمارش دوم نمونید.';
  if (perMinute < low) return 'کمتر از حد معموله. یه بار دیگه بشمارید. اگه بی‌حاله، همین الان زنگ بزنید.';
  return 'خوبه، همون‌قدره که باید باشه. این عدد رو با تاریخ امروز یه جا بنویسید.';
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
  const done = phase === 'done';

  return (
    <div className="card mt-2.5 grid gap-x-12 p-5 sm:mt-(--gap) sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] lg:p-10">
      <div className="md:self-end">
        <h3 className="subtitle text-2xl! lg:text-3xl!">بیاید نفسش رو با هم بشماریم</h3>
        <p className={cx('mt-2 max-w-[38rem] text-ink-2 lg:text-lg', done && 'md:hidden')}>
          وقتی خوابه یا آرومه، دایره رو بزنید تا {toFa(SECONDS)} ثانیه شروع بشه. بعد هر بار که سینه‌ش بالا اومد، یه بار بزنید. {species} سالم وقتی آرومه{' '}
          {rangeFa(range)} بار تو دقیقه نفس می‌کشه.
        </p>
      </div>

      <button
        type="button"
        onClick={press}
        disabled={done}
        className={cx(
          'relative mx-auto mt-7 grid size-[14rem] touch-manipulation place-items-center rounded-full text-center md:row-span-2 md:mt-0 transition-[background-color,color,transform,box-shadow] duration-200 select-none enabled:active:scale-[0.96] sm:size-[16rem]',
          done ? 'bg-[#e2eff6] text-ink' : 'bg-azure text-white shadow-(--shadow-blue) enabled:hover:bg-cobalt',
        )}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            pathLength="100"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="100"
            strokeDashoffset={(left / SECONDS) * 100}
            className={cx('stroke-white transition-[stroke-dashoffset] duration-1000 ease-linear', phase !== 'counting' && 'opacity-0')}
          />
        </svg>
        {phase === 'ready' && <span className="text-3xl font-extrabold">شروع</span>}
        {phase === 'counting' && (
          <span>
            <span className="block text-[5rem] leading-none font-extrabold">{toFa(count)}</span>
            <span className="mt-2 block text-sm">{toFa(left)} ثانیه مونده</span>
          </span>
        )}
        {done && (
          <span>
            <span className="block text-[5rem] leading-none font-extrabold">{toFa(perMinute)}</span>
            <span className="mt-2 block text-sm">نفس تو دقیقه</span>
          </span>
        )}
      </button>

      {/* The answer: under the circle on phones, in the place of the instructions elsewhere. */}
      <div className={cx('md:col-start-1 md:row-start-2', done && 'mt-7 md:mt-2')}>
        <div role="status">{done && <p className="pop max-w-[38rem] font-semibold lg:text-lg">{verdict(perMinute, range)}</p>}</div>
        {done && (
          <Button look="line" small className="mt-4" onClick={again}>
            دوباره بشماریم
          </Button>
        )}
      </div>
    </div>
  );
}
