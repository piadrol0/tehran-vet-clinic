import localFont from 'next/font/local';
import './globals.css';
import './hero.css';

/** Persian letters, figures and punctuation. Weights under 400 are in the file for figures only. */
const persian = localFont({ src: '../fonts/vazirmatn.woff2', variable: '--font-persian', weight: '200 600', display: 'swap' });

/** Latin letters, which only an e-mail address or a source title needs: fetched when a page shows one. */
const latin = localFont({
  src: '../fonts/vazirmatn-latin.woff2',
  variable: '--font-latin',
  weight: '400 600',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+24, U+3C, U+3E, U+41-5E, U+60-7E, U+B0' }],
});

/** For the html element: makes both available to `--font-sans`. The stylesheets come along, in one file for all pages. */
export const fonts = `${persian.variable} ${latin.variable}`;
