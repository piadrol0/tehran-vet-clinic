'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { mainNav } from '@/content/navigation';
import { site } from '@/content/site';
import { cx } from '@/lib/cx';

const isCurrent = (pathname: string, href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

export function Header() {
  const pathname = usePathname();
  const top = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry!.isIntersecting));
    observer.observe(top.current!);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <>
      <span ref={top} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10" />
      <header
        data-scrolled={scrolled || undefined}
        className="site-header group/header in-drop pointer-events-none fixed inset-x-0 top-(--gutter) z-40"
      >
        <div className="pointer-events-auto relative mx-auto flex h-(--header) w-[calc(100%-2*var(--gutter))] max-w-[116rem] items-center justify-between gap-4 px-(--pad)">
          <span
            aria-hidden="true"
            className="frost absolute inset-x-[max(0px,calc(var(--pad)-1.5rem))] inset-y-2 -z-10"
          />

          <Link href="/" aria-label={`${site.name}، صفحهٔ اصلی`} className="flex items-center gap-3 rounded-full">
            <LogoMark className="h-8 w-auto flex-none text-white transition-colors duration-300 group-data-scrolled/header:text-azure md:h-9" />
            <span className="hidden leading-tight min-[420px]:block">
              <span className="block text-xs leading-5 text-ink-2">کلینیک دامپزشکی</span>
              <span className="block text-base leading-6 font-semibold">طهران</span>
            </span>
          </Link>

          <nav aria-label="منوی اصلی" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {mainNav.map(({ label, href }) => {
                const current = isCurrent(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={current ? 'page' : undefined}
                      className={cx(
                        'block rounded-full border px-3 py-2 text-sm leading-6 transition-colors duration-200 xl:px-4',
                        current
                          ? 'border-ink/20 font-semibold text-ink'
                          : 'border-transparent text-ink-2 hover:text-ink',
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/appointment"
              look="white"
              small
              className="transition-colors duration-300 group-data-scrolled/header:bg-azure group-data-scrolled/header:text-white"
            >
              رزرو نوبت
            </ButtonLink>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label="باز کردن منو"
              onClick={() => menu.current?.showModal()}
              className="grid size-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-white/40 lg:hidden"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="منو"
        className="sheet m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-wall p-(--gutter) text-ink lg:hidden"
      >
        <div className="stage flex min-h-full flex-col px-(--pad) pb-(--pad)" style={{ width: '100%' }}>
          <div className="flex h-(--header) items-center justify-between">
            <LogoMark className="h-8 w-auto text-white" />
            <button
              type="button"
              autoFocus
              aria-label="بستن منو"
              onClick={closeMenu}
              className="grid size-11 place-items-center rounded-full bg-white text-ink"
            >
              <Icon name="close" />
            </button>
          </div>

          <nav aria-label="منوی موبایل" className="py-4">
            <ul>
              {mainNav.map(({ label, href }) => (
                <li key={href} className="border-b hairline">
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={isCurrent(pathname, href) ? 'page' : undefined}
                    className="flex min-h-14 items-center justify-between text-xl aria-[current=page]:font-semibold"
                  >
                    {label}
                    <Icon name="chevron" className="text-ink-3" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <ButtonLink href="/appointment" onClick={closeMenu}>
              رزرو نوبت
            </ButtonLink>
            <ButtonLink href={site.phone.href as `tel:${string}`} look="white">
              <Icon name="phone" />
              <bdi className="tabular-nums">{site.phone.label}</bdi>
              <SampleTag show={site.phone.sample} />
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
