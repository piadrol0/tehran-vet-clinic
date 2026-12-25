/** Display words set behind the subject of each page. Artwork: public/words, drawn from El Messiri (OFL). */
export const words = {
  tehran: '2935/900',
  about: '2169/893',
  services: '2858/664',
  doctors: '3404/1097',
  care: '2918/893',
  facilities: '3310/664',
  appointment: '2165/893',
  contact: '2720/918',
  faq: '3091/1097',
  lost: '3357/792',
} as const;

export type WordName = keyof typeof words;
