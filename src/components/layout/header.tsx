import { ButtonLink } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { SampleTag } from '@/components/ui/sample-tag';
import { site } from '@/content/site';
import { MainNav } from './main-nav';

/** The bar and the menu behind its button. `Navigation` watches `page-edge` and tells the bar when the page has scrolled. */
export const Header = () => (
  <>
    <span id="page-edge" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10" />
    <header id="site-header" className="site-header group/header in-drop pointer-events-none fixed inset-x-0 top-(--gutter) z-40">
      <div className="pointer-events-auto relative mx-auto flex h-(--header) w-[calc(100%-2*var(--gutter))] max-w-[116rem] items-center justify-between gap-4 px-(--pad)">
        <span aria-hidden="true" className="frost absolute inset-x-[max(0px,calc(var(--pad)-1.5rem))] inset-y-2 -z-10" />

        <Link href="/" aria-label={`${site.name}، صفحهٔ اصلی`} className="flex items-center gap-3 rounded-full">
          <LogoMark className="h-8 w-auto flex-none text-white transition-colors duration-300 group-data-scrolled/header:text-azure md:h-9" />
          <span className="hidden leading-tight min-[420px]:block">
            <span className="block text-xs leading-5 text-ink-2">کلینیک دامپزشکی</span>
            <span className="block text-base leading-6 font-semibold">طهران</span>
          </span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden lg:block">
          <MainNav
            className="flex items-center gap-1 xl:gap-3"
            linkClassName="block rounded-full border border-transparent px-3 py-2 text-sm leading-6 text-ink-2 transition-colors duration-200 hover:text-ink aria-[current=page]:border-ink/20 aria-[current=page]:font-semibold aria-[current=page]:text-ink xl:px-4"
          />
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
            command="show-modal"
            commandfor="site-menu"
            aria-haspopup="dialog"
            aria-label="باز کردن منو"
            className="grid size-11 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-white/40 lg:hidden"
          >
            <Icon shape={icons.menu} />
          </button>
        </div>
      </div>
    </header>

    <dialog
      id="site-menu"
      aria-label="منو"
      className="sheet m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-wall p-(--gutter) text-ink lg:hidden"
    >
      <div className="stage flex min-h-full flex-col px-(--pad) pb-(--pad)" style={{ width: '100%' }}>
        <div className="flex h-(--header) items-center justify-between">
          <LogoMark className="h-8 w-auto text-white" />
          <button
            type="button"
            command="close"
            commandfor="site-menu"
            autoFocus
            aria-label="بستن منو"
            className="grid size-11 place-items-center rounded-full bg-white text-ink"
          >
            <Icon shape={icons.close} />
          </button>
        </div>

        <nav aria-label="منوی موبایل" className="py-4">
          <MainNav
            itemClassName="border-b hairline"
            linkClassName="flex min-h-14 items-center justify-between text-xl aria-[current=page]:font-semibold"
            mark={<Icon shape={icons.chevron} className="text-ink-3" />}
          />
        </nav>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <ButtonLink href="/appointment">رزرو نوبت</ButtonLink>
          <ButtonLink href={site.phone.href} look="white">
            <Icon shape={icons.phone} />
            <bdi className="tabular-nums">{site.phone.label}</bdi>
            <SampleTag show={site.phone.sample} />
          </ButtonLink>
        </div>
      </div>
    </dialog>
  </>
);
