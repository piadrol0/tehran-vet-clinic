import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/ui/breadcrumbs';
import { FolderPhoto } from '@/components/ui/folder-photo';
import { GlassObject } from '@/components/ui/glass-object';
import { PairHeading } from '@/components/ui/pair-heading';
import { Word } from '@/components/ui/word';
import type { GlassName } from '@/content/glass';
import type { WordName } from '@/content/words';

const at = (ms: number) => ({ '--at': `${ms}ms` }) as CSSProperties;

type Props = {
  word: WordName;
  pair: readonly [first: string, second: string];
  lead: string;
  trail?: Crumb[];
  /** What stands in the light: one glass object, one animal or one photograph. */
  subject:
    | { glass: GlassName; shared?: string }
    | { animal: StaticImageData; alt: string }
    | { photo: StaticImageData; alt: string; position?: string };
  actions?: ReactNode;
};

export function PageStage({ word, pair, lead, trail, subject, actions }: Props) {
  return (
    <section
      aria-labelledby="page-title"
      className="stage stage-shade page-stage mt-(--gutter) max-lg:[--shade-from:12rem] max-lg:[--shade-to:clamp(21rem,76vw,33rem)]"
    >
      <Word name={word} className="page-word in-sharpen" style={at(260)} />
      {'photo' in subject && (
        <FolderPhoto
          src={subject.photo}
          alt={subject.alt}
          position={subject.position}
          sizes="(min-width: 1024px) 50vw, 92vw"
          lead
          className="page-photo in-settle"
        />
      )}
      {'glass' in subject && (
        <div className="page-subject in-settle">
          <GlassObject
            name={subject.glass}
            shared={subject.shared}
            sizes="(min-width: 1024px) 40vw, 80vw"
            lead
            className="object-contain drop-shadow-[0_34px_40px_rgb(38_82_104/0.34)]"
          />
        </div>
      )}
      {'animal' in subject && (
        <div className="page-subject page-animal in-settle">
          <Image
            src={subject.animal}
            alt={subject.alt}
            sizes="(min-width: 1024px) 60vw, 110vw"
            loading="eager"
            fetchPriority="high"
            draggable={false}
          />
        </div>
      )}

      {trail && <Breadcrumbs trail={trail} current={pair.join(' و ')} className="page-trail in-side text-white lg:text-ink-2" />}

      <div className="on-dark in-side copy-shade text-white">
        <PairHeading id="page-title" as="h1" size="display" pair={pair} light />
        <div className="ps-(--indent)">
          <p className="mt-4 max-w-[24rem] text-lg">{lead}</p>
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
