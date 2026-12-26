import { Choices } from '@/components/ui/choices';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { serviceBySlug, serviceName, services } from '@/content/services';
import { site } from '@/content/site';
import { only } from '@/lib/choices';

/** What people say at the desk, and what we answer. Each one belongs to a department. */
const reasons: { slug: string; said: string; answer: string; urgent?: boolean }[] = [
  { slug: 'vaccination', said: 'وقت واکسنشه', answer: 'چه خوب که حواستون بود. دفترچهٔ واکسنش رو بیارید؛ اگه ناقصه یا گم شده هم عیبی نداره، با هم مرتبش می‌کنیم.' },
  { slug: 'checkup', said: 'غذا نمی‌خوره', answer: 'دلیلش می‌تونه خیلی ساده باشه، می‌تونه هم نباشه. بیاریدش ببینیمش. فقط اگه خرگوشه و چند ساعته لب به غذا نزده، صبر نکنید و همین الان زنگ بزنید.' },
  { slug: 'dentistry', said: 'دهنش بو می‌ده', answer: 'بیشتر وقت‌ها کارِ جرم دندون یا لثه‌ست. یه نگاه به دهنش می‌ندازیم و می‌گیم جرم‌گیری می‌خواد یا نه.' },
  { slug: 'laboratory', said: 'خودش رو می‌خارونه', answer: 'از کک و حساسیت گرفته تا قارچ، خیلی چیزها می‌تونه باشه. گاهی یه نمونهٔ کوچیک از پوستش جواب رو معلوم می‌کنه.' },
  { slug: 'imaging', said: 'داره می‌لنگه', answer: 'تا ببینیمش، نذارید بپره یا از پله بالا بره. اول پاش رو معاینه می‌کنیم و اگه لازم باشه ازش عکس می‌گیریم.' },
  { slug: 'surgery', said: 'می‌خوام عقیمش کنم', answer: 'کِی انجام بشه بهتره؟ بستگی به گونه، نژاد و جثه‌ش داره. بیاریدش معاینه‌ش کنیم و با هم یه وقت خوب براش پیدا کنیم.' },
  { slug: 'urgent-care', said: 'حالش خیلی بده', answer: 'معطل نکنید، همین الان زنگ بزنید. بگید چی شده تا بگیم تو راه چی کار کنید.', urgent: true },
];

const first = reasons[0]!.slug;

export const Services = () => (
  <section aria-labelledby="services-title" className="wrap pb-(--section)">
    <Choices>
      <div className="text-center">
        <h2 id="services-title" className="title">
          خب، چی شده؟
        </h2>
        <p className="lead mx-auto mt-2 max-w-[44rem] text-balance">لازم نیست اسمش رو بدونید یا بدونید کارتون به کدوم بخش می‌خوره. همون‌جوری که به یه دوست می‌گید، به ما هم بگید.</p>
      </div>

      <fieldset className="mt-6">
        <legend className="sr-only">چی شده؟</legend>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {reasons.map(({ slug, said }) => (
            <label key={slug} className="chip">
              <input type="radio" name="reason" value={slug} defaultChecked={slug === first} className="sr-only" />
              {said}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mx-auto mt-6 flex max-w-[46rem] items-end gap-3 sm:mt-7" aria-live="polite">
        <span className="grid size-12 flex-none place-items-center rounded-full bg-azure text-white max-sm:hidden">
          <LogoMark className="h-6 w-auto" />
        </span>
        <div className="min-w-0 grow">
          {reasons.map(({ slug, answer, urgent }) => {
            const service = serviceBySlug(slug)!;
            return (
              <div key={slug} {...only(slug, first)} className="bubble pop px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-lg">{answer}</p>
                <p className="mt-1 flex flex-wrap gap-x-6">
                  {urgent ? (
                    <MoreLink href="/contact">شمارهٔ کلینیک</MoreLink>
                  ) : (
                    <MoreLink href={`/appointment?service=${slug}` as '/appointment'}>{service.book}</MoreLink>
                  )}
                  <MoreLink href={`/services/${slug}`}>بیشتر دربارهٔ {serviceName(service)}</MoreLink>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <ul className="mt-[clamp(1.75rem,3.4vw,3.25rem)] grid gap-2.5 sm:grid-cols-2 sm:gap-(--gap) lg:grid-cols-4">
        {services.map(({ slug, name, photo, photoAlt, position, short }) => (
          <li key={slug}>
            <Link href={`/services/${slug}`} className="service card lift flex h-full items-center gap-3 p-2 sm:block">
              {reasons.some((reason) => reason.slug === slug) && <span className="picked" {...only(slug, first)} />}
              <span className="shot aspect-square w-20 flex-none sm:aspect-[1.36] sm:w-auto">
                <Photo src={photo} alt={photoAlt} position={position} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 80px" />
              </span>
              <div className="grow sm:px-3 sm:pt-3.5 sm:pb-3">
                <h3 className="subtitle">{name}</h3>
                <p className="service-text text-sm">{short}</p>
              </div>
              <Icon shape={icons.chevron} size={18} className="me-2 flex-none sm:hidden" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center empty:hidden">
        <SampleTag show={site.servicesAreSamples}>لیست خدمات نمونه‌ست</SampleTag>
      </p>
    </Choices>
  </section>
);
