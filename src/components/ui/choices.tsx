'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** After this many milliseconds a change no longer waits for its picture. */
const PATIENCE = 1500;

const belongsTo = (part: HTMLElement, choice: string) => part.dataset.for!.split(' ').includes(choice);

/** Nothing to fetch for a panel that is not laid out, such as the photographs beside the services on a phone. */
const inLayout = (picture: HTMLElement) => picture.closest('picture')!.parentElement!.getClientRects().length > 0;

const load = (picture: HTMLImageElement) => {
  picture.loading = 'eager';
  return picture.decode().catch(() => {});
};

/**
 * One choice, and everything that follows it.
 *
 * All variants are in the page from the start, marked `data-for="dog"`, with `hidden` on those that wait. Choosing a
 * radio button, or pointing at or tabbing to something marked `data-choice`, swaps them. Pictures are fetched when
 * someone reaches for them and take over once they can be painted, so the place never goes blank.
 */
export function Choices({ children, className = 'contents' }: { children: ReactNode; className?: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const latest = useRef<string>(undefined);

  const partsOf = (choice: string) => {
    const all = [...scene.current!.querySelectorAll<HTMLElement>('[data-for]')];
    const pictures = all.filter((part) => part instanceof HTMLImageElement);
    return { all, pictures, wanted: pictures.filter((picture) => belongsTo(picture, choice) && inLayout(picture)) };
  };

  const choose = async (choice: string | undefined) => {
    if (!choice || choice === latest.current) return;
    latest.current = choice;
    const { all, pictures, wanted } = partsOf(choice);
    const swap = (parts: HTMLElement[]) => parts.forEach((part) => (part.hidden = !belongsTo(part, choice)));

    swap(all.filter((part) => !(part instanceof HTMLImageElement)));
    for (const link of scene.current!.querySelectorAll<HTMLAnchorElement>('a[data-carries]')) {
      // Not `link.search`: that would write out the whole address, and the link would no longer count as one of this site.
      link.setAttribute('href', `${link.pathname}?${link.dataset.carries}=${choice}`);
    }
    await Promise.race([Promise.all(wanted.map(load)), new Promise((resolve) => setTimeout(resolve, PATIENCE))]);
    if (latest.current !== choice || !scene.current) return;
    scene.current.dataset.chosen = choice;
    swap(pictures);
  };

  // A choice made before this code arrived, or restored by the browser, still counts.
  useEffect(() => {
    const made = scene.current!.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    if (made && !made.defaultChecked) choose(made.value);
  }, []);

  return (
    <div
      ref={scene}
      className={className}
      onChange={({ target }) => choose((target as HTMLInputElement).value)}
      onFocus={({ target }) => choose(target.closest<HTMLElement>('[data-choice]')?.dataset.choice)}
      onPointerOver={({ target }) => {
        const element = target as Element;
        choose(element.closest<HTMLElement>('[data-choice]')?.dataset.choice);
        const radio = element.closest('label')?.control as HTMLInputElement | null | undefined;
        if (radio) partsOf(radio.value).wanted.forEach(load);
      }}
    >
      {children}
    </div>
  );
}
