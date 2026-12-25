import { picture, type PictureData } from '@/lib/pictures';

/**
 * Nobody is invented here. `name`, `licence` and `bio` stay null until the clinic
 * supplies them, and the card then shows «نام پزشک» with a «نمونه» tag.
 */
export type Doctor = {
  id: string;
  name: string | null;
  /** شمارهٔ نظام دامپزشکی */
  licence: string | null;
  bio: string | null;
  department: string;
  role: string;
  focus: string[];
  /** Services this department covers. The first one is preselected in the booking form. */
  services: readonly [string, ...string[]];
  photo: PictureData;
  photoAlt: string;
  /** Focal point for tall crops. */
  position: string;
};

export const doctors: Doctor[] = [
  {
    id: 'internal',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش داخلی',
    role: 'دامپزشک داخلی',
    focus: ['چکاپ سالانه', 'گوارش و کلیه', 'واکسن'],
    services: ['checkup', 'vaccination', 'laboratory', 'urgent-care'],
    photo: picture('photos/dept-internal'),
    photoAlt: 'سگ پامرانین در آغوش دامپزشکی با روپوش سرمه‌ای',
    position: '50% 40%',
  },
  {
    id: 'surgery',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش جراحی',
    role: 'دامپزشک جراح',
    focus: ['عقیم‌سازی', 'بافت نرم', 'مراقبت بعد از عمل'],
    services: ['surgery'],
    photo: picture('photos/dept-surgery'),
    photoAlt: 'دو نفر با دستکش سگی طلایی را روی میز معاینه نگه داشته‌اند',
    position: '20% 30%',
  },
  {
    id: 'dental',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش دندان',
    role: 'دامپزشک دهان و دندان',
    focus: ['جرم‌گیری', 'عکس دندان', 'کشیدن دندان'],
    services: ['dentistry'],
    photo: picture('photos/dept-dental'),
    photoAlt: 'دامپزشک دستگاه دستی سفیدی را نزدیک پوزهٔ سگ نگه داشته است',
    position: '52% 50%',
  },
  {
    id: 'imaging',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش تصویربرداری',
    role: 'دامپزشک تصویربرداری',
    focus: ['رادیولوژی', 'سونوگرافی شکم', 'بارداری'],
    services: ['imaging'],
    photo: picture('photos/dept-imaging'),
    photoAlt: 'معاینهٔ یک پامرانین کنار دستگاه سونوگرافی',
    position: '30% 50%',
  },
  {
    id: 'birds',
    name: null,
    licence: null,
    bio: null,
    department: 'پرنده و جونده',
    role: 'دامپزشک پرنده و جونده',
    focus: ['طوطی و مرغ عشق', 'خرگوش و خوکچه', 'تغذیه و قفس'],
    services: ['birds-and-small-pets'],
    photo: picture('photos/budgie'),
    photoAlt: 'مرغ عشق آبی روی دست',
    position: '47% 50%',
  },
];

export const doctorByService = (slug: string) => doctors.find((doctor) => doctor.services.includes(slug));
