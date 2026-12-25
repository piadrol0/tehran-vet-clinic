import { CopyButton } from '@/components/copy-button';
import { Arrow } from '@/components/ui/arrow';
import { FolderCard } from '@/components/ui/folder-card';
import { GlassObject } from '@/components/ui/glass-object';
import { Icon } from '@/components/ui/icon';
import { SampleTag } from '@/components/ui/sample-tag';
import { mapLinks, site } from '@/content/site';

/** Address, phone and hours, in the three materials of the opening scene. */
export function ContactCards() {
  const { address, phone, email, hours } = site;
  return (
    <div className="grid w-full items-end gap-4 text-white md:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="glass glass-smoke flex min-h-[15rem] flex-col p-6 xl:p-7">
        <p className="flex items-center gap-2.5 text-sm">
          <Icon name="pin" />
          نشانی
          <SampleTag show={address.sample} />
        </p>
        <address className="mt-4 text-xl not-italic">
          {address.city}
          <br />
          {address.line}
        </address>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {mapLinks.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-white btn-sm">
              {label}
              <Icon name="external" size={18} />
            </a>
          ))}
          {!address.sample && <CopyButton text={`${address.city}، ${address.line}`} label="کپی نشانی" />}
        </div>
      </div>

      <a href={phone.href} className="block text-ink-2">
        <FolderCard
          bodyClassName="px-[clamp(1.25rem,9cqi,2rem)] pb-7"
          tab={<GlassObject name="bone" sizes="110px" className="h-auto w-full" />}
          corner={<Arrow white />}
        >
          <span className="flex items-center gap-2 text-sm text-ink-3">
            تلفن
            <SampleTag show={phone.sample} />
          </span>
          <bdi className="mt-1 block text-right text-2xl font-light">{phone.label}</bdi>
          <span className="mt-2 block text-sm text-ink-3">در ساعت کاری جواب می‌دهیم</span>
        </FolderCard>
      </a>

      <div className="glass glass-smoke min-h-[15rem] p-6 md:max-xl:col-span-2 xl:p-7">
        <p className="flex items-center gap-2.5 text-sm">
          <Icon name="clock" />
          ساعت کاری
          <SampleTag show={hours.sample} />
        </p>
        <dl className="mt-3">
          {hours.rows.map(({ days, time }) => (
            <div key={days} className="flex flex-wrap justify-between gap-x-4 border-b border-white/25 py-2.5">
              <dt>{days}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
        <a href={email.href} className="link mt-4 inline-flex min-h-9 items-center gap-2 text-sm">
          <Icon name="mail" size={18} />
          <bdi>{email.label}</bdi>
          <SampleTag show={email.sample} />
        </a>
      </div>
    </div>
  );
}
