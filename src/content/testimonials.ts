/**
 * What owners say. Nobody has said these things yet: they show how a real answer will look, and carry a
 * «نمونه» tag until it arrives. Replace the text and the name, set `sample` to false, and the tag disappears.
 * With an empty list the section is not shown.
 */
export type Testimonial = {
  id: string;
  /** Null until the owner has agreed to be named. The page then says «نام همراه». */
  name: string | null;
  /** What they came for. */
  visit: string;
  text: string;
  sample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 'calm-cat',
    name: null,
    visit: 'با گربه‌ش اومده بود چکاپ',
    text: 'گربه‌م همیشه ته باکس قایم می‌شه. این بار صبر کردن تا خودش بیاد بیرون، بعد شروع کردن. اصلاً چنگ نزد.',
    sample: true,
  },
  {
    id: 'surgery-dog',
    name: null,
    visit: 'سگش عمل داشت',
    text: 'قبل عمل همه‌چی رو با قیمتش نوشتن دادن دستمون. عصرش هم زنگ زدن که بیدار شده و خوبه.',
    sample: true,
  },
  {
    id: 'thin-bird',
    name: null,
    visit: 'مرغ عشقش رو آورده بود',
    text: 'فکر می‌کردم فقط بی‌حوصله‌ست. وزنش کردن، گفتن غذاش باید عوض شه و یادم دادن چطوری.',
    sample: true,
  },
];
