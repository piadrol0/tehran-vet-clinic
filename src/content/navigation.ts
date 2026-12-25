import type { Route } from 'next';

export const mainNav: { label: string; href: Route }[] = [
  { label: 'خانه', href: '/' },
  { label: 'درباره ما', href: '/about' },
  { label: 'خدمات', href: '/services' },
  { label: 'پزشکان', href: '/doctors' },
  { label: 'مراقبت', href: '/care' },
  { label: 'امکانات', href: '/facilities' },
  { label: 'پرسش‌ها', href: '/faq' },
  { label: 'تماس', href: '/contact' },
];
