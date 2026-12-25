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
    photo: picture('photos/doctor-internal'),
    photoAlt: 'دامپزشک با روپوش سفید کنار سگ پامرانین نشسته و لبخند می‌زند',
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
    photo: picture('photos/doctor-surgery'),
    photoAlt: 'جراح با کلاه سرمه‌ای، ماسک و گان آبی در اتاق عمل',
    position: '50% 40%',
  },
  {
    id: 'dental',
    name: null,
    licence: null,
    bio: null,
    department: 'بخش دندون',
    role: 'دامپزشک دهان و دندان',
    focus: ['جرم‌گیری', 'عکس دندون', 'کشیدن دندون'],
    services: ['dentistry'],
    photo: picture('photos/doctor-dental'),
    photoAlt: 'دامپزشک با روپوش بنفش بچه‌گربه‌ای را در آغوش گرفته است',
    position: '50% 40%',
  },
  {
    id: 'imaging',
    name: null,
    licence: null,
    bio: null,
    department: 'عکس و سونوگرافی',
    role: 'دامپزشک تصویربرداری',
    focus: ['رادیولوژی', 'سونوگرافی شکم', 'بارداری'],
    services: ['imaging'],
    photo: picture('photos/doctor-imaging'),
    photoAlt: 'دامپزشک با روپوش سرمه‌ای و گوشی پزشکی دور گردن',
    position: '50% 35%',
  },
  {
    id: 'birds',
    name: null,
    licence: null,
    bio: null,
    department: 'پرنده و جونده',
    role: 'دامپزشک پرنده و جونده',
    focus: ['طوطی و مرغ عشق', 'خرگوش و خوکچه', 'غذا و قفس'],
    services: ['birds-and-small-pets'],
    photo: picture('photos/doctor-birds'),
    photoAlt: 'دامپزشک با روسری سفید و روپوش آبی، دست‌به‌سینه',
    position: '50% 40%',
  },
];

export const doctorByService = (slug: string) => doctors.find((doctor) => doctor.services.includes(slug));
