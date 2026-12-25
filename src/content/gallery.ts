import type { StaticImageData } from 'next/image';
import catEye from '@/assets/photos/cat-eye.webp';
import catNails from '@/assets/photos/cat-nails.webp';
import examDog from '@/assets/photos/exam-dog.webp';
import examRoom from '@/assets/photos/exam-room.webp';
import labHands from '@/assets/photos/lab-hands.webp';
import labTubes from '@/assets/photos/lab-tubes.webp';
import scanDog from '@/assets/photos/scan-dog.webp';
import ultrasound from '@/assets/photos/ultrasound.webp';

export type GalleryItem = {
  id: string;
  title: string;
  text: string;
  photo: StaticImageData;
  alt: string;
  position?: string;
};

export const gallery: GalleryItem[] = [
  {
    id: 'exam-room',
    title: 'اتاق معاینه',
    text: 'میز کوتاه و کف غیرلغزنده، تا سگ بزرگ هم بدون بلندکردن معاینه شود.',
    photo: examRoom,
    alt: 'اتاق معاینهٔ روشن با کمد سفید و سگی که روی میز نشسته است',
    position: '60% 40%',
  },
  {
    id: 'ultrasound',
    title: 'سونوگرافی',
    text: 'تصویر را همان لحظه کنار شما می‌بینیم و توضیح می‌دهیم.',
    photo: ultrasound,
    alt: 'دستگاه سونوگرافی کنار میز معاینه و یک سگ کوچک',
    position: '50% 40%',
  },
  {
    id: 'lab',
    title: 'آزمایشگاه',
    text: 'آزمایش‌های پایه همین‌جا انجام می‌شوند؛ نمونه‌های تخصصی ارسال می‌شوند.',
    photo: labHands,
    alt: 'دست‌هایی با دستکش آبی که نمونه‌ای را روی پلیت می‌گذارند',
  },
  {
    id: 'scan',
    title: 'اندازه‌گیری بدون تماس',
    text: 'برای حیوان ترسیده، اول از راه‌هایی شروع می‌کنیم که نیاز به گرفتن ندارد.',
    photo: scanDog,
    alt: 'دامپزشک دستگاهی دستی را کنار سر سگ گرفته است',
    position: '55% 50%',
  },
  {
    id: 'eye',
    title: 'معاینهٔ چشم و گوش',
    text: 'با نور و ذره‌بین، در اتاقی که می‌شود تاریکش کرد.',
    photo: catEye,
    alt: 'معاینهٔ چشم گربهٔ سفید با ذره‌بین',
    position: '45% 50%',
  },
  {
    id: 'grooming',
    title: 'میز ناخن و مو',
    text: 'کوتاه‌کردن ناخن و بازکردن گرهٔ مو، با حوصله و استراحت بین کار.',
    photo: catNails,
    alt: 'کوتاه‌کردن ناخن گربهٔ خاکستری و سفید',
    position: '35% 40%',
  },
  {
    id: 'exam',
    title: 'گوش‌دادن به قلب',
    text: 'جایی که حیوان راحت‌تر است معاینه می‌کنیم، حتی اگر دراز کشیده باشد.',
    photo: examDog,
    alt: 'دامپزشک با گوشی پزشکی کنار سگی که دراز کشیده است',
    position: '60% 50%',
  },
  {
    id: 'samples',
    title: 'نگه‌داری نمونه',
    text: 'هر نمونه با نام حیوان و تاریخ نگه داشته می‌شود تا نتیجه‌ها قابل مقایسه باشند.',
    photo: labTubes,
    alt: 'ظرف‌های نمونه با درپوش آبی و قرمز',
  },
];

/** What visitors ask about the building. Sample wording; adjust to the real clinic. */
export const comforts = [
  { title: 'انتظار جدا', text: 'گربه و سگ در یک ردیف نمی‌نشینند. اگر گربه‌تان می‌ترسد، بگویید تا مستقیم به اتاق بروید.' },
  { title: 'همراه در اتاق', text: 'در بیشتر معاینه‌ها کنار حیوان‌تان می‌مانید؛ صدای شما آرامش می‌کند.' },
  { title: 'ورود با باکس و ویلچر', text: 'اگر سگ بزرگ یا ناتوان دارید، پیش از رسیدن تماس بگیرید تا برای جابه‌جایی کمک کنیم.' },
] as const;
