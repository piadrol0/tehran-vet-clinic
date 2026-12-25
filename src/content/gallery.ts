import { picture, type PictureData } from '@/lib/pictures';

export type GalleryItem = {
  id: string;
  title: string;
  text: string;
  photo: PictureData;
  alt: string;
  position?: string;
};

/** The order matters: the page lays the pictures out in one tall and three wide, three upright, two wide. */
export const gallery: GalleryItem[] = [
  {
    id: 'exam-room',
    title: 'اتاق معاینه',
    text: 'میزش بزرگه؛ سگ بزرگ هم راحت روش دراز می‌کشه. کفش هم سر نمی‌خوره.',
    photo: picture('photos/gallery-exam-room'),
    alt: 'اتاق معاینهٔ روشن؛ دامپزشک کنار سگی که روی میز معاینه دراز کشیده است',
    position: '60% 45%',
  },
  {
    id: 'ultrasound',
    title: 'سونوگرافی',
    text: 'همون لحظه کنار خودتون نگاهش می‌کنیم و می‌گیم چی می‌بینیم.',
    photo: picture('photos/gallery-ultrasound'),
    alt: 'دامپزشک پشت دستگاه سونوگرافی با صفحهٔ روشن',
    position: '55% 45%',
  },
  {
    id: 'lab',
    title: 'آزمایشگاه',
    text: 'آزمایش‌های معمول رو همین‌جا می‌گیریم؛ تخصصی‌ها رو می‌فرستیم بیرون.',
    photo: picture('photos/gallery-lab'),
    alt: 'دستگاه‌های آزمایش خون روی پیشخوان، زیر کابینت‌های روشن',
    position: '50% 50%',
  },
  {
    id: 'scan',
    title: 'اول کارهای راحت',
    text: 'اگه ترسیده باشه، از کارهایی شروع می‌کنیم که درد نداره و زود تموم می‌شه.',
    photo: picture('photos/gallery-scan'),
    alt: 'دامپزشک دستگاهی دستی را کنار سر سگ گرفته است',
    position: '60% 45%',
  },
  {
    id: 'eye',
    title: 'چشم و گوش',
    text: 'با نور و ذره‌بین، تو اتاقی که می‌شه تاریکش کرد.',
    photo: picture('photos/gallery-eye'),
    alt: 'معاینهٔ گوش سگ سفید پشمالو با اتوسکوپ',
    position: '60% 35%',
  },
  {
    id: 'exam',
    title: 'صدای قلبش',
    text: 'هرجا راحت‌تره همون‌جا معاینه‌ش می‌کنیم، حتی اگه دراز کشیده باشه.',
    photo: picture('photos/gallery-exam'),
    alt: 'دامپزشک گوشی پزشکی را روی سینهٔ سگ گذاشته است',
    position: '50% 45%',
  },
  {
    id: 'grooming',
    title: 'میز ناخن و مو',
    text: 'ناخنش رو کوتاه می‌کنیم و گرهٔ موهاش رو باز می‌کنیم. عجله هم نداریم.',
    photo: picture('photos/gallery-grooming'),
    alt: 'کوتاه‌کردن ناخن گربهٔ خاکستری و سفید',
    position: '35% 45%',
  },
  {
    id: 'surgery-room',
    title: 'اتاق عمل',
    text: 'چراغ و میز و دستگاه بیهوشی کنار همن. درش رو هم می‌بندیم که هواش تمیز بمونه.',
    photo: picture('photos/gallery-surgery-room'),
    alt: 'اتاق عمل روشن با چراغ جراحی، میز آبی و کابینت خاکستری',
    position: '50% 60%',
  },
  {
    id: 'samples',
    title: 'نمونه‌ها',
    text: 'رو هر نمونه اسم حیوون و تاریخ می‌زنیم که بعداً بشه نتیجه‌ها رو با هم مقایسه کرد.',
    photo: picture('photos/gallery-samples'),
    alt: 'لوله‌های نمونه با درپوش‌های رنگی',
  },
];

/** What visitors ask about the building. Sample wording; adjust to the real clinic. */
export const comforts = [
  { title: 'گربه‌ها جدا می‌شینن', text: 'گربه و سگ رو کنار هم نمی‌شونیم. اگه گربه‌تون می‌ترسه، بگید که یه‌راست برید تو اتاق.' },
  { title: 'خودتون هم بیاید تو', text: 'تو بیشتر معاینه‌ها کنارش می‌مونید. صدای شما آرومش می‌کنه.' },
  { title: 'سگ بزرگ یا کم‌توان', text: 'قبل از رسیدن یه زنگ بزنید که بیایم کمک کنیم بیاریدش تو.' },
] as const;
