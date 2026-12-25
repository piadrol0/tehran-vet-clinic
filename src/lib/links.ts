import type { Route } from 'next';

/** Pages of this site. Static routes are checked at build time; the two patterns cover service and article pages. */
export type InternalHref = Route | `/services/${string}` | `/care/${string}`;

/** Everything that leaves the site must carry its scheme. */
export type Href = InternalHref | `tel:${string}` | `mailto:${string}` | `https://${string}`;

export const isExternal = (href: string) => /^[a-z]+:/i.test(href);
