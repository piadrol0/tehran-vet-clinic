'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

/** Coming in once is enough. Whoever returns to this page finds the bird sitting there. */
let landed = false;

/** Fetches the bird's pictures when everything else on the page is there, and only then lets it in. */
export function Flight(props: ComponentProps<'span'>) {
  const bird = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const enter = async () => {
      const sits = landed || matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pictures = [...bird.current!.querySelectorAll('img')].slice(sits ? -1 : 0);
      for (const picture of pictures) picture.loading = 'eager';
      await Promise.all(pictures.map((picture) => picture.decode()));
      if (bird.current) bird.current.dataset.bird = sits ? 'sits' : 'flies';
    };
    const tryToEnter = () => void enter().catch(() => {});

    if (document.readyState === 'complete') tryToEnter();
    else addEventListener('load', tryToEnter, { once: true });
    return () => removeEventListener('load', tryToEnter);
  }, []);

  return (
    <span
      ref={bird}
      aria-hidden="true"
      onAnimationEnd={({ animationName }) => {
        if (animationName !== 'bird-lands') return;
        landed = true;
        bird.current!.dataset.bird = 'sits';
      }}
      {...props}
    />
  );
}
