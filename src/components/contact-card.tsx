import type { ReactNode } from 'react';
import { CopyButton } from '@/components/copy-button';
import { Icon } from '@/components/ui/icon';
import * as icons from '@/components/ui/icons';
import { Photo } from '@/components/ui/photo';
import { branches, site } from '@/content/site';
import { cx } from '@/lib/cx';
import { picture } from '@/lib/pictures';

type RowProps = { icon: string; title: ReactNode; heading: 'h2' | 'h3'; children: ReactNode };

const Row = ({ icon, title, heading: Heading, children }: RowProps) => (
  <div className="flex gap-4">
    <span className="grid size-12 flex-none place-items-center rounded-2xl bg-(--tint) text-(--link) max-[15rem]:hidden">
      <Icon shape={icon} size={22} />
    </span>
    <div className="min-w-0 grow">
      <Heading className="text-sm text-ink-2">{title}</Heading>
      {children}
    </div>
  </div>
);

type Props = {
  /** What stands above the details, where the card needs a title of its own. */
  children?: ReactNode;
  /** The contact page opens with this card. It also tells the e-mail address and Instagram. */
  page?: boolean;
};

/** Both branches with everything it takes to get there, when we are open, and beside them the city we are in. */
export const ContactCard = ({ children, page }: Props) => {
  const { hours, email, instagram } = site;
  const heading = page ? 'h2' : 'h3';
  return (
    <div className={cx('grid grid-cols-1 bg-white p-2.5! shadow-(--shadow-card) lg:grid-cols-2', page ? 'page-block' : 'block-card')}>
      <div className="px-2.5 py-[clamp(1.25rem,3vw,3rem)] lg:ps-[calc(var(--out)-0.625rem)]">
        {children}
        <div className="space-y-6">
          {branches.map(({ id, name, area, address, phone, maps }) => (
            <Row
              key={id}
              icon={icons.pin}
              heading={heading}
              title={
                <>
                  <span className="font-semibold text-ink">{name}</span>، {area}
                </>
              }
            >
              <a href={phone.href} className={cx('inline-flex min-h-11 items-center text-right font-extrabold', page ? 'text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-snug' : 'text-2xl')}>
                <bdi>{phone.label}</bdi>
              </a>
              <address className="max-w-[34rem] text-pretty not-italic">{address}</address>
              <div className="mt-3 flex flex-wrap gap-2">
                {maps.map(({ label, href }) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}، ${name}`} className="btn btn-line btn-sm">
                    <Icon shape={icons.external} size={18} />
                    {label}
                  </a>
                ))}
                <CopyButton text={address} label="کپی آدرس" whose={name} />
              </div>
            </Row>
          ))}
          <Row icon={icons.clock} title="چه ساعت‌هایی هستیم؟" heading={heading}>
            <p className="text-lg font-semibold">{hours}</p>
          </Row>
          {page && (
            <Row icon={icons.mail} title="ایمیل و اینستاگرام" heading={heading}>
              <p className="flex flex-wrap gap-x-6 wrap-anywhere">
                <a href={email.href} className="link inline-flex min-h-11 items-center font-semibold">
                  <bdi>{email.label}</bdi>
                </a>
                <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
                  <bdi>{instagram.label}</bdi>
                </a>
              </p>
            </Row>
          )}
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
