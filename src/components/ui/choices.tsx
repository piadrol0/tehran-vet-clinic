'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * One choice, and everything that follows it.
 *
 * All variants are in the page from the start, marked `data-for="dog"`, with `hidden` on those that wait.
 * Choosing a radio button swaps them.
 */
export function Choices({ children, className = 'contents' }: { children: ReactNode; className?: string }) {
  const group = useRef<HTMLDivElement>(null);

  const choose = (choice: string) => {
    group.current!.dataset.chosen = choice;
    for (const part of group.current!.querySelectorAll<HTMLElement>('[data-for]')) {
      part.hidden = !part.dataset.for!.split(' ').includes(choice);
    }
  };

  // A choice made before this code arrived, or restored by the browser, still counts.
  useEffect(() => {
    const made = group.current!.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    if (made && !made.defaultChecked) choose(made.value);
  }, []);

  return (
    <div ref={group} className={className} onChange={({ target }) => choose((target as HTMLInputElement).value)}>
      {children}
    </div>
  );
}
