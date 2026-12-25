import type { ComponentProps } from 'react';
import type { Href } from '@/lib/links';

type Props = { href: Href } & Omit<ComponentProps<'a'>, 'href'>;

/**
 * Every link on the site, as plain HTML that works before any script has arrived.
 * `Navigation` turns a click on an internal one into a change of page without a reload.
 */
export const Link = ({ href, ...props }: Props) => (
  <a href={href} {...(href.startsWith('https:') && { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
);
