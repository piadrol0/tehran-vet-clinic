'use client';

import type { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';

/** The link to a page of this site that was clicked or pointed at. */
const linkBehind = (target: EventTarget | null) =>
  (target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/"]:not([target], [download])');

const pageOf = (link: HTMLAnchorElement) => link.getAttribute('href') as Route;

/** Pointing at a link for this long, in milliseconds, counts as an intention. */
const HOVER = 65;

/**
 * Looks after the links, the bar at the top and the menu, for the whole site at once.
 * Links and bar are plain HTML from the server, so there is nothing to prepare per link.
 */
export function Navigation() {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();

  // A click changes the page without a reload. A page someone points at or touches is fetched ahead of the click.
  useEffect(() => {
    let pause: ReturnType<typeof setTimeout>;

    const onPoint = ({ target, pointerType }: PointerEvent) => {
      clearTimeout(pause);
      const link = linkBehind(target);
      if (!link || link.pathname === location.pathname) return;
      pause = setTimeout(() => router.prefetch(pageOf(link)), pointerType === 'mouse' ? HOVER : 0);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = linkBehind(event.target);
      if (!link) return;
      event.preventDefault();
      link.closest('dialog')?.close();
      startLeaving(() => router.push(pageOf(link)));
    };

    document.addEventListener('pointerover', onPoint, { passive: true });
    document.addEventListener('click', onClick);
    return () => {
      clearTimeout(pause);
      document.removeEventListener('pointerover', onPoint);
      document.removeEventListener('click', onClick);
    };
  }, [router]);

  // The bar gets its frosted ground once the first few pixels have scrolled away.
  useEffect(() => {
    const observer = new IntersectionObserver(([edge]) =>
      document.getElementById('site-header')!.toggleAttribute('data-scrolled', !edge!.isIntersecting),
    );
    observer.observe(document.getElementById('page-edge')!);
    return () => observer.disconnect();
  }, []);

  // Browsers from 2025 on open and close the menu by themselves (`command`); the others get it from here.
  useEffect(() => {
    if ('command' in HTMLButtonElement.prototype) return;
    const onClick = ({ target }: MouseEvent) => {
      const button = (target as Element).closest('button[commandfor]');
      const dialog = button && (document.getElementById(button.getAttribute('commandfor')!) as HTMLDialogElement);
      if (button?.getAttribute('command') === 'show-modal') dialog?.showModal();
      else dialog?.close();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return leaving ? <span aria-hidden="true" className="progress" /> : null;
}
