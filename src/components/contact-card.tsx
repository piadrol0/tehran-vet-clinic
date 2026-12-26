import type { ReactNode } from 'react';
import { CopyButton } from '@/components/copy-button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import { SampleTag } from '@/components/ui/sample-tag';
import { mapLinks, site } from '@/content/site';
import { cx } from '@/lib/cx';
import { picture } from '@/lib/pictures';

type RowProps = { icon: string; title: string; heading: 'h2' | 'h3'; sample?: boolean; children: ReactNode };

const Row = ({ icon, title, heading: Heading, sample, children }: RowProps) => (
  <div className="flex gap-4">
    <span className="grid size-12 flex-none place-items-center rounded-2xl bg-(--tint) text-(--link)">
      <Icon shape={icon} size={22} />
    </span>
    <div className="min-w-0 grow">
      <Heading className="flex items-center gap-2 text-sm text-ink-2">
        {title}
        <SampleTag show={sample} />
      </Heading>
      {children}
    </div>
  </div>
);

type Props = {
  /** What stands above the details, where the card needs a title of its own. */
  children?: ReactNode;
  /** The contact page opens with this card. It also tells the e-mail address. */
  page?: boolean;
};

/** Address, phone and hours on one side, the city we are in on the other. */
export const ContactCard = ({ children, page }: Props) => {
  const { address, phone, email, hours } = site;
  const heading = page ? 'h2' : 'h3';
  return (
    <div className={cx('grid bg-white p-2.5! shadow-(--shadow-card) lg:grid-cols-2', page ? 'page-block' : 'block-card')}>
      <div className="px-2.5 py-[clamp(1.25rem,3vw,3rem)] lg:ps-[calc(var(--out)-0.625rem)]">
        {children}
        <div className="space-y-5 sm:space-y-6">
          <Row icon={icons.pin} title="آدرس" heading={heading} sample={address.sample}>
            <address className="text-lg font-semibold not-italic">
              {address.city}، {address.line}
            </address>
          </Row>
          <Row icon={icons.phone} title="شماره" heading={heading} sample={phone.sample}>
            <a href={phone.href} className={cx('inline-flex min-h-11 items-center font-extrabold whitespace-nowrap', page ? 'text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-snug' : 'text-2xl')}>
              <bdi>{phone.label}</bdi>
            </a>
          </Row>
          <Row icon={icons.clock} title="چه ساعت‌هایی هستیم؟" heading={heading} sample={hours.sample}>
            <dl className="mt-0.5">
              {hours.rows.map(({ days, time }) => (
                <div key={days} className="flex flex-wrap gap-x-3 py-0.5">
                  <dt className="min-w-[7.75rem] font-semibold sm:min-w-[9.5rem]">{days}</dt>
                  <dd className="text-ink-2">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-1 text-sm text-ink-3">قبل از راه افتادن یه زنگ بزنید که مطمئن بشید هستیم.</p>
          </Row>
          {page && (
            <Row icon={icons.mail} title="ایمیل" heading={heading} sample={email.sample}>
              <a href={email.href} className="link inline-flex min-h-11 items-center font-semibold">
                <bdi>{email.label}</bdi>
              </a>
            </Row>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {mapLinks.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">
              <Icon shape={icons.external} size={18} />
              {label}
            </a>
          ))}
          {!address.sample && <CopyButton text={`${address.city}، ${address.line}`} label="کپی آدرس" />}
        </div>
      </div>
      <div className="shot min-h-[9rem] rounded-[clamp(1rem,1.6vw,1.625rem)]! max-lg:order-first sm:min-h-[15rem]">
        <Photo
          src={picture('photos/city')}
          alt="غروب تهران با کوه‌های البرز در پس‌زمینه"
          sizes="(min-width: 1024px) 60vw, 130vw"
          position="50% 70%"
          lead={page}
        />
      </div>
    </div>
  );
};
