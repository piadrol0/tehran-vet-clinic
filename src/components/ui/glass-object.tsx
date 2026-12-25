import Image from 'next/image';
import { ViewTransition } from 'react';
import { glass, type GlassName } from '@/content/glass';

type Props = {
  name: GlassName;
  sizes: string;
  className?: string;
  /** Already in view when the page opens. */
  eager?: boolean;
  /** The main picture of the page: fetched before everything else. */
  lead?: boolean;
  /** Give the same key on two pages and the object travels between them. */
  shared?: string;
};

export function GlassObject({ name, sizes, className, eager, lead, shared }: Props) {
  const image = (
    <Image
      src={glass[name]}
      alt=""
      sizes={sizes}
      className={className}
      loading={eager || lead ? 'eager' : 'lazy'}
      fetchPriority={lead ? 'high' : 'auto'}
      quality={85}
      draggable={false}
    />
  );
  if (!shared) return image;
  return (
    <ViewTransition name={`object-${shared}`} share="object" default="none">
      {image}
    </ViewTransition>
  );
}
