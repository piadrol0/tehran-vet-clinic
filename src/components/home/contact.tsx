import { ContactCard } from '@/components/contact-card';

/** Last on the homepage: how to reach us, and the city we are in. */
export const Contact = () => (
  <section aria-labelledby="contact-title" className="wrap pb-2.5">
    <ContactCard>
      <h2 id="contact-title" className="title mb-6">
        بیاید پیشمون
      </h2>
    </ContactCard>
  </section>
);
