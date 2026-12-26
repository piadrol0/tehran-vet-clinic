import { picture, type PictureData } from '@/lib/pictures';

export type GalleryItem = {
  id: string;
  title: string;
  text: string;
  photo: PictureData;
  alt: string;
  position?: string;
};

/** The first picture is shown four times as large as the others. The homepage takes the first five, on phones the first three. */
export const gallery: GalleryItem[] = [
  {
    id: 'exam-room',
    title: 'اتاق معاینه',
    text: 'اولین جایی که میاید. همین‌جا حرف می‌زنیم، معاینه‌ش می‌کنیم و می‌گیم قدم بعدی چیه.',
    photo: picture('photos/gallery-exam-room'),
    alt: 'دامپزشک با ماسک و دستکش چشم گربه‌ای سفید را روی میز معاینه نگاه می‌کند',
    position: '50% 45%',
  },
  {
    id: 'ultrasound',
    title: 'سونوگرافی',
    text: 'صفحه‌ش رو با هم نگاه می‌کنیم و می‌گیم اون سایه‌های سیاه‌وسفید چی‌ان.',
    photo: picture('photos/gallery-ultrasound'),
    alt: 'دستی روی دکمه‌های دستگاه سونوگرافی با صفحهٔ روشن',
    position: '60% 35%',
  },
  {
    id: 'lab',
    title: 'آزمایشگاه',
    text: 'چند قطره خون می‌ره تو این دستگاه‌ها و یه عالمه عدد درمیاد. معنی کردنش با ماست.',
    photo: picture('photos/gallery-lab'),
    alt: 'دستگاه‌های آزمایش خون روی پیشخوان، زیر کابینت‌های روشن',
    position: '50% 50%',
  },
  {
    id: 'scan',
    title: 'اول کارهای راحت',
    text: 'اگه ترسیده باشه، از کاری شروع می‌کنیم که درد نداره و زود تموم می‌شه.',
    photo: picture('photos/gallery-scan'),
    alt: 'دستی با دستکش که دستگاهی کوچک را کنار سر سگ گرفته است',
    position: '55% 45%',
  },
  {
    id: 'eye',
    title: 'گوش‌هاش',
    text: 'با یه چراغ کوچیک ته گوشش رو می‌بینیم. زود تموم می‌شه.',
    photo: picture('photos/gallery-eye'),
    alt: 'معاینهٔ گوش سگ سفید پشمالو با اتوسکوپ',
    position: '60% 35%',
  },
  {
    id: 'exam',
    title: 'صدای قلبش',
    text: 'هر جور راحت‌تره همون‌جوری معاینه‌ش می‌کنیم. دوست داره دراز بکشه؟ خب بکشه.',
    photo: picture('photos/gallery-exam'),
    alt: 'دامپزشک با دستکش و گوشی پزشکی آبی صدای قلب سگی خوابیده را گوش می‌دهد',
    position: '50% 24%',
  },
  {
    id: 'grooming',
    title: 'ناخن‌هاش',
    text: 'ناخن که زیادی بلند بشه، راه رفتن براش سخت می‌شه. یکی‌یکی و بی‌عجله کوتاهش می‌کنیم.',
    photo: picture('photos/gallery-grooming'),
    alt: 'کوتاه‌کردن ناخن گربهٔ خاکستری و سفید',
    position: '35% 45%',
  },
  {
    id: 'surgery-room',
    title: 'اتاق عمل',
    text: 'درِ این اتاق معمولاً بسته‌ست. عکسش رو گذاشتیم که بدونید اون تو چه شکلیه.',
    photo: picture('photos/gallery-surgery-room'),
    alt: 'اتاق عمل روشن با چراغ جراحی، میز آبی و کابینت خاکستری',
    position: '50% 60%',
  },
  {
    id: 'samples',
    title: 'نمونه‌ها',
    text: 'اسم و تاریخ رو هر لوله نوشته می‌شه که با مال کس دیگه‌ای قاطی نشه.',
    photo: picture('photos/gallery-samples'),
    alt: 'لوله‌های نمونه با درپوش‌های رنگی',
  },
];

/** For the wait before the visit. Things people can do themselves, so nothing here depends on how the building looks. */
export const comforts = [
  { title: 'گربه‌تون از سگ‌ها می‌ترسه؟', text: 'باکسش رو بذارید رو پاتون، نه رو زمین، و یه پارچه بندازید روش. هرچی کمتر ببینه، کمتر می‌ترسه.' },
  { title: 'تو ماشین آروم‌تره؟', text: 'خب همون‌جا بمونید. فقط یه زنگ بزنید که بدونیم رسیدید.' },
  { title: 'سگ بزرگ یا کم‌توان دارید؟', text: 'قبل از راه افتادن بهمون بگید تا با هم ببینیم چطور راحت‌تر بیاریدش تو.' },
] as const;
