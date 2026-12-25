import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/ui/breadcrumbs';
import { Photo } from '@/components/ui/photo';
import { cx } from '@/lib/cx';
import type { PictureData } from '@/lib/pictures';

type Props = {
  title: string;
  lead: string;
  photo: { src: PictureData; alt: string; position?: string };
  /** The photograph lies under the words from edge to edge instead of beside them. */
  wide?: boolean;
  /** For titles that are whole sentences. */
  long?: boolean;
  /** Where the page sits; its own name closes the line. */
  trail?: Crumb[];
  /** What to do next: buttons, or places to jump to. */
  children?: ReactNode;
};

/** Opens every inner page the way the homepage opens: words on plain mist, which the header lies on as well, and one photograph. */
export const PageHead = ({ title, lead, photo: { src, alt, position }, wide, long, trail, children }: Props) => (
  <section aria-labelledby="page-title" className={cx('panel panel-mist page-head', wide && 'page-head-wide')}>
    <div className="page-words">
      <div>
        {trail && <Breadcrumbs trail={trail} current={title} className="mb-3 text-ink-2" />}
        <h1 id="page-title" className={cx('page-title', long && 'page-title-long')}>
          {title}
        </h1>
      </div>
      <div>
        <p className="lead max-w-[34rem]">{lead}</p>
        {children && <div className="mt-6 flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </div>
    <div className="page-photo page-block shot">
      <Photo
        src={src}
        alt={alt}
        position={position}
        sizes={wide ? '(min-width: 640px) 97vw, 130vw' : '(min-width: 1024px) 53vw, (min-width: 768px) 49vw, 95vw'}
        heights={wide ? undefined : '37rem, 26rem, 76vw'}
        lead
      />
    </div>
  </section>
);
