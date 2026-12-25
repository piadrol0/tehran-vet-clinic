import { ContactCards } from '@/components/contact-cards';
import { PairHeading } from '@/components/ui/pair-heading';
import { Photo } from '@/components/ui/photo';
import { Word } from '@/components/ui/word';
import { picture } from '@/lib/pictures';

/** Closes the homepage and opens the contact page. */
export function Contact({ page }: { page?: boolean }) {
  return (
    <section
      aria-labelledby="contact-title"
      className="stage on-dark flex min-h-[clamp(40rem,88svh,58rem)] flex-col justify-end gap-10 px-(--pad) pt-[clamp(15rem,58vw,20rem)] pb-(--pad) text-white"
    >
      <div className="absolute inset-0 -z-10">
        <Photo
          src={picture('photos/tehran-dusk')}
          narrow={{ src: picture('photos/tehran-dusk-narrow'), sizes: '38rem' }}
          alt="غروب تهران با کوه‌های البرز در پس‌زمینه"
          sizes="97vw"
          position="50% 35%"
          lead={page}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(74_122_144/0)_4%,rgb(46_90_112/0.66)_var(--veil),rgb(38_82_104/0.88)_100%)] [--veil:23%] lg:[--veil:44%]" />
        {page && <div className="absolute inset-x-0 top-0 h-60 bg-linear-to-b from-mist via-mist/96 via-38% to-mist/0" />}
      </div>
      {page && <Word name="contact" className="page-word in-sharpen lg:top-[11%] lg:left-[46%]" />}
      <PairHeading id="contact-title" as={page ? 'h1' : 'h2'} size={page ? 'display' : 'title'} pair={['راه', 'نشانی']} light />
      <ContactCards />
    </section>
  );
}
