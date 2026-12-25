import { Choices } from '@/components/ui/choices';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Link } from '@/components/ui/link';
import { LogoMark } from '@/components/ui/logo';
import { MoreLink } from '@/components/ui/more-link';
import { Photo } from '@/components/ui/photo';
import { serviceBySlug, serviceName, services } from '@/content/services';
import { only } from '@/lib/choices';

/** What people say at the desk, and what we answer. Each one belongs to a department. */
const reasons: { slug: string; said: string; answer: string; urgent?: boolean }[] = [
  { slug: 'vaccination', said: 'وقت واکسنشه', answer: 'خوبه که یادتون بود. دفترچه‌ش رو بیارید، حتی اگه ناقصه؛ نوبت بعدی رو هم همون‌جا براتون می‌نویسیم.' },
  { slug: 'checkup', said: 'غذا نمی‌خوره', answer: 'خیلی چیزها می‌تونه باشه، با یه معاینهٔ کامل شروع می‌کنیم. فقط اگه خرگوشه و چند ساعته چیزی نخورده، همین الان زنگ بزنید.' },
  { slug: 'dentistry', said: 'دهنش بو می‌ده', answer: 'معمولاً از جرم دندون یا لثه‌ست. دهنش رو نگاه می‌کنیم و می‌گیم جرم‌گیری لازم داره یا نه.' },
  { slug: 'laboratory', said: 'خودش رو می‌خارونه', answer: 'ممکنه انگل باشه یا قارچ. یه نمونهٔ کوچیک از پوستش می‌گیریم تا حدس نزنیم.' },
  { slug: 'imaging', said: 'داره می‌لنگه', answer: 'اول پاش رو معاینه می‌کنیم. اگه لازم بود عکس می‌گیریم و کنار خودتون نگاهش می‌کنیم.' },
  { slug: 'surgery', said: 'می‌خوام عقیمش کنم', answer: 'سن مناسبش به نژاد و جثه‌ش بستگی داره. اول معاینه و آزمایش خون، بعد عمل.' },
  { slug: 'urgent-care', said: 'حالش خیلی بده', answer: 'معطل نکنید، اول زنگ بزنید. همون پشت تلفن می‌گیم تو راه چی کار کنید.', urgent: true },
];

const first = reasons[0]!.slug;

export const Services = () => (
  <section aria-labelledby="services-title" className="wrap pb-(--section)">
    <Choices>
      <div className="text-center">
        <h2 id="services-title" className="title">
          خب، چی شده؟
        </h2>
        <p className="lead mx-auto mt-2 max-w-[44rem] text-balance">لازم نیست بدونید کارتون به کدوم بخش می‌خوره. بگید چی شده، بقیه‌ش با ما.</p>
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
          {reasons.map(({ slug, answer, urgent }) => (
            <div key={slug} {...only(slug, first)} className="bubble pop px-5 py-4 sm:px-6 sm:py-5">
              <p className="text-lg">{answer}</p>
              <p className="mt-1 flex flex-wrap gap-x-6">
                {urgent ? (
                  <MoreLink href="/contact">شمارهٔ کلینیک</MoreLink>
                ) : (
                  <MoreLink href={`/appointment?service=${slug}` as '/appointment'}>نوبت بگیرید</MoreLink>
                )}
                <MoreLink href={`/services/${slug}`}>{serviceName(serviceBySlug(slug)!)}</MoreLink>
              </p>
            </div>
          ))}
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
    </Choices>
  </section>
);
