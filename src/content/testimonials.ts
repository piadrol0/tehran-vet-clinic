/**
 * What owners say, in their own words and with their permission. Nobody has said anything yet, and nobody's words are
 * made up, so the list is empty and the homepage leaves the section out. With the first entry it comes back by itself:
 *
 * { id: 'misha', name: 'اسم صاحبش', visit: 'واکسن میشا', text: 'چیزی که خودش نوشته.' }
 */
export type Testimonial = {
  id: string;
  name: string;
  /** What they came for. */
  visit: string;
  text: string;
};

export const testimonials: Testimonial[] = [];
