import { picture, type PictureData } from '@/lib/pictures';

/**
 * Who works where, as the hospital names its people on tehranpet.com. Nobody is invented here: `team` stays empty where
 * no names have been published yet, and the site then says so and asks people to call.
 */
export type Department = {
  id: string;
  name: string;
  /** What people come to them for, in plain words. */
  role: string;
  /** The service this department looks after. */
  service: string;
  team: { name: string; title?: string }[];
  photo: PictureData;
  photoAlt: string;
  /** Focal point for tall crops. */
  position: string;
};

export const departments: Department[] = [
  {
    id: 'internal',
    name: 'داخلی',
    role: 'چکاپ، دل‌درد، بی‌اشتهایی و بقیهٔ مریضی‌هایی که از بیرون معلوم نیست.',
    service: 'checkup',
    team: [
      { name: 'دکتر داریوش شیرانی', title: 'متخصص داخلی' },
      { name: 'دکتر شهرام جمشیدی', title: 'متخصص داخلی، مدیر بخش درمان' },
      { name: 'دکتر رضا احمدی' },
      { name: 'دکتر پیام اسدی' },
      { name: 'دکتر علی رحمت‌پور' },
      { name: 'دکتر فرنوش ارفعی' },
    ],
    photo: picture('photos/doctor-internal'),
    photoAlt: 'سگ سیاه و قهوه‌ای سرش را روی میز معاینه گذاشته و دامپزشک پنجه‌اش را گرفته است',
    position: '35% 55%',
  },
  {
    id: 'surgery',
    name: 'جراحی',
    role: 'عقیم کردن، توده، چشم، استخوون و ستون فقرات، و مراقبت‌های بعد از عمل.',
    service: 'surgery',
    team: [],
    photo: picture('photos/doctor-surgery'),
    photoAlt: 'جراح با کلاه سرمه‌ای، ماسک و گان آبی در اتاق عمل',
    position: '50% 40%',
  },
  {
    id: 'dental',
    name: 'دهن و دندون',
    role: 'جرم و لثه، دندون شکسته یا لق، روکش و فک شکسته.',
    service: 'dentistry',
    team: [],
    photo: picture('photos/doctor-dental'),
    photoAlt: 'گربه‌ای که خمیازه می‌کشد و همهٔ دندان‌هایش پیداست',
    position: '50% 45%',
  },
  {
    id: 'laboratory',
    name: 'آزمایشگاه',
    role: 'خون، ادرار، پوست و هر نمونه‌ای که جواب توشه. شبانه‌روز بازه.',
    service: 'laboratory',
    team: [
      { name: 'دکتر پگاه محبی', title: 'متخصص کلینیکال پاتولوژی' },
      { name: 'دکتر نگین تسلیمی', title: 'متخصص کلینیکال پاتولوژی' },
      { name: 'دکتر عارفه قدوسی', title: 'مدیر بخش مولکولی' },
    ],
    photo: picture('photos/doctor-laboratory'),
    photoAlt: 'میکروسکوپ مشکی روی میز سفید آزمایشگاه',
    position: '55% 60%',
  },
  {
    id: 'imaging',
    name: 'تصویربرداری',
    role: 'عکس رادیولوژی، سونوگرافی، اکوی قلب، سی‌تی‌اسکن و MRI.',
    service: 'imaging',
    team: [
      { name: 'دکتر نیلوفر یزدانجو', title: 'رئیس بخش' },
      { name: 'دکتر آرزو رمضانی', title: 'رادیولوژیست' },
      { name: 'دکتر سید حسین مدرس', title: 'رادیولوژیست' },
      { name: 'دکتر آتنا سلیمی', title: 'رادیولوژیست' },
      { name: 'دکتر نهال بابالی', title: 'رادیولوژیست' },
    ],
    photo: picture('photos/doctor-imaging'),
    photoAlt: 'دستگاه سونوگرافی با صفحهٔ روشن کنار میز معاینه',
    position: '60% 38%',
  },
  {
    id: 'birds',
    name: 'پرنده و حیوون‌های خاص',
    role: 'طوطی، خرگوش، همستر، لاک‌پشت، حتی ماهی آکواریوم.',
    service: 'birds-and-small-pets',
    team: [
      { name: 'دکتر محمد سلطانی', title: 'رئیس بخش' },
      { name: 'دکتر سورن درخشانی', title: 'مدیر بخش' },
      { name: 'دکتر فرشاد قاسمی', title: 'متخصص پرندگان و حیوانات خاص' },
      { name: 'دکتر ناهید دانش' },
      { name: 'دکتر بهمن وثوقی' },
    ],
    photo: picture('photos/doctor-birds'),
    photoAlt: 'عروس هلندی خاکستری با سر زرد روی یک شاخه',
    position: '55% 20%',
  },
];

export const departmentByService = (slug: string) => departments.find(({ service }) => service === slug);
