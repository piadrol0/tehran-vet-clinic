import { picture, type PictureData } from '@/lib/pictures';

/**
 * Nobody is invented here. `name`, `licence` and `bio` stay null until the clinic supplies them; until then the site shows
 * «اسم دکتر» with a «نمونه» tag, and says what will stand in the empty places. The departments are samples as well:
 * keep the ones the clinic really has.
 */
export type Doctor = {
  id: string;
  name: string | null;
  /** شمارهٔ نظام دامپزشکی */
  licence: string | null;
  /** Two or three sentences in the doctor's own words. */
  bio: string | null;
  department: string;
  /** What people come to them for, in plain words. Not a title: degrees and specialties go into `bio` once confirmed. */
  role: string;
  focus: string[];
  /** Services this department covers. The first one is preselected in the booking form. */
  services: readonly [string, ...string[]];
  photo: PictureData;
  photoAlt: string;
  /** Focal point for tall crops. */
  position: string;
  /** A close crop for the small round pictures. Left out where a mask hides the face. */
  face?: PictureData;
};

export const doctors: Doctor[] = [
  {
    id: 'internal',
    name: null,
    licence: null,
    bio: null,
    department: 'داخلی',
    role: 'چکاپ، واکسن و مریضی‌های داخلی',
    focus: ['چکاپ سالانه', 'دل‌درد و بی‌اشتهایی', 'واکسن و انگل‌زدایی'],
    services: ['checkup', 'vaccination', 'laboratory', 'urgent-care'],
    photo: picture('photos/doctor-internal'),
    photoAlt: 'دامپزشک با روپوش سفید کنار سگ پامرانین نشسته و لبخند می‌زند',
    position: '50% 40%',
    face: picture('faces/doctor-internal'),
  },
  {
    id: 'surgery',
    name: null,
    licence: null,
    bio: null,
    department: 'جراحی',
    role: 'عمل و مراقبت‌های بعدش',
    focus: ['عقیم کردن', 'درآوردن توده', 'مراقبت بعد از عمل'],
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
    department: 'دهن و دندون',
    role: 'لثه، جرم و دندون‌درد',
    focus: ['جرم‌گیری', 'دندون شکسته یا لق', 'مسواک زدن تو خونه'],
    services: ['dentistry'],
    photo: picture('photos/doctor-dental'),
    photoAlt: 'دامپزشک با روپوش بنفش بچه‌گربه‌ای را در آغوش گرفته است',
    position: '50% 40%',
    face: picture('faces/doctor-dental'),
  },
  {
    id: 'imaging',
    name: null,
    licence: null,
    bio: null,
    department: 'تصویربرداری',
    role: 'عکس رادیولوژی و سونوگرافی',
    focus: ['لنگیدن و شکستگی', 'سونوگرافی شکم', 'بارداری'],
    services: ['imaging'],
    photo: picture('photos/doctor-imaging'),
    photoAlt: 'دامپزشک با روپوش سرمه‌ای و گوشی پزشکی دور گردن',
    position: '50% 35%',
    face: picture('faces/doctor-imaging'),
  },
  {
    id: 'birds',
    name: null,
    licence: null,
    bio: null,
    department: 'پرنده و جونده',
    role: 'طوطی، خرگوش و کوچیک‌ترها',
    focus: ['طوطی و مرغ عشق', 'خرگوش و خوکچه', 'غذا و قفس'],
    services: ['birds-and-small-pets'],
    photo: picture('photos/doctor-birds'),
    photoAlt: 'دامپزشک با روسری سفید و روپوش آبی، دست‌به‌سینه',
    position: '50% 40%',
    face: picture('faces/doctor-birds'),
  },
];

export const doctorByService = (slug: string) => doctors.find((doctor) => doctor.services.includes(slug));
