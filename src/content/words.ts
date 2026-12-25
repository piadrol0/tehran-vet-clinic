import about from '@/assets/words/about.svg';
import appointment from '@/assets/words/appointment.svg';
import care from '@/assets/words/care.svg';
import contact from '@/assets/words/contact.svg';
import doctors from '@/assets/words/doctors.svg';
import facilities from '@/assets/words/facilities.svg';
import faq from '@/assets/words/faq.svg';
import lost from '@/assets/words/lost.svg';
import services from '@/assets/words/services.svg';
import tehran from '@/assets/words/tehran.svg';

export type WordName = 'about' | 'appointment' | 'care' | 'contact' | 'doctors' | 'facilities' | 'faq' | 'lost' | 'services' | 'tehran';

/** Display words set behind the subject of each page, as outlines drawn from El Messiri (OFL). */
export const words: Record<WordName, { src: string; width: number; height: number }> = {
  about,
  appointment,
  care,
  contact,
  doctors,
  facilities,
  faq,
  lost,
  services,
  tehran,
};
