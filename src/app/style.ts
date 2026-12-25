import localFont from 'next/font/local';
import './globals.css';
import './site.css';

/** Persian letters, figures and punctuation. The second file is the heavy cut that only headings use. */
const persian = localFont({
  src: [
    { path: '../fonts/vazirmatn.woff2', weight: '200 600' },
    { path: '../fonts/vazirmatn-bold.woff2', weight: '800' },
  ],
  variable: '--font-persian',
  display: 'swap',
});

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
