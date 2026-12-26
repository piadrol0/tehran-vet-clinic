/**
 * What owners say. Nobody has said anything yet, and nobody's words are made up: until real ones arrive, each place
 * holds a question we would like to hear about, with a «نمونه» tag. Put in the words and the name, with permission,
 * and set `sample` to false. With an empty list the section is not shown.
 */
export type Testimonial = {
  id: string;
  name: string;
  /** What they came for. */
  visit: string;
  text: string;
  sample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 'first-visit',
    name: 'اسم شما',
    visit: 'و رفیقی که با خودتون آوردید',
    text: 'دفعهٔ اولی که اومدید چطور گذشت؟ ترسیده بود یا زود باهامون دوست شد؟',
    sample: true,
  },
  {
    id: 'good',
    name: 'اسم شما',
    visit: 'و اینکه برای چی اومده بودید',
    text: 'چی به دلتون نشست؟ شاید یه توضیح ساده، شاید فقط یه برخورد خوب.',
    sample: true,
  },
  {
    id: 'better',
    name: 'اسم شما',
    visit: 'اگه دوست داشتید، با یه عکس از خودش',
    text: 'کجا می‌تونستیم بهتر باشیم؟ این یکی رو هم رک و راست بگید.',
    sample: true,
  },
];
