# Tehran Veterinary Clinic · کلینیک دامپزشکی طهران

![The opening scene: a blue Persian cat in front of the word طهران](src/app/opengraph-image.jpg)

A Persian, right-to-left website for a veterinary clinic: homepage, about, eight service pages, doctors, six pet-care articles, facilities, a three-step appointment form, FAQ and contact. Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. The only runtime dependencies are `next`, `react` and `react-dom`.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
```

```bash
npm run dev
```

The site opens on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run pictures` | Prepares new or changed pictures. `dev` and `build` do this by themselves. |
| `npm run typecheck` | Types, including a check that every internal link points to a real page |
| `npm test` | Booking rules, phone numbers and calendar |

## Before it goes live

Nothing about the clinic was invented. Whatever is still missing is a placeholder, and most placeholders carry a small peach «نمونه» (sample) tag on the site.

| What | Where | Note |
| --- | --- | --- |
| Phone, email, address, opening hours | `src/content/site.ts` | Replace the value and set `sample: false`. The tag disappears everywhere, and phone, email and address are added to the data search engines read. |
| WhatsApp, maps (Google, Neshan, Balad), Instagram, Telegram | `src/content/site.ts` | Paste the links. Anything left empty is not shown; without a Google link the map button searches for the clinic by name. |
| Bookable days and hours | `shortDays` and `windows` in `src/lib/booking.ts` | Keep them in step with the opening hours above. |
| Doctors | `src/content/doctors.ts` | `name`, `licence` and `bio` are `null` and show as «نام پزشک» until they are filled in. Add a portrait too. |
| Photographs | `src/assets/photos` | Stock pictures (see [Pictures](#pictures)). After swapping them for the clinic's own, set `photosAreSamples: false` in `site.ts` and update the captions in `src/content/gallery.ts`. |
| Services, FAQ, promises on the about page | `src/content/services.ts`, `faq.ts`, `about.ts` | Realistic sample wording without a tag. The clinic should confirm each one, above all what is said about prices and emergencies. |
| Pet-care articles and vital signs | `src/content/articles.ts`, `species.ts` | Written from the sources linked under each one. Have one of the clinic's vets read them first. |

## Appointment requests

The form collects the animal, the reason, a day and time window, and a name and mobile number. The server checks everything again and sends it as JSON to one address of your choice: n8n, Make, Google Apps Script, a CRM or your own service.

Copy `.env.example` to `.env.local`, or set the same variables on your host:

| Variable | |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for canonical links, the sitemap and share images |
| `APPOINTMENT_WEBHOOK_URL` | Where requests are POSTed |
| `APPOINTMENT_WEBHOOK_TOKEN` | Optional, sent as `Authorization: Bearer …` |

```json
{
  "pet": "cat",
  "petName": "میشا",
  "service": "vaccination",
  "day": "2026-12-26",
  "window": "morning",
  "owner": "…",
  "phone": "09120000000",
  "note": "",
  "petLabel": "گربه",
  "serviceLabel": "واکسن و انگل‌زدایی",
  "dayLabel": "شنبه ۵ دی",
  "windowLabel": "۹ تا ۱۲",
  "text": "درخواست نوبت\nحیوان: گربه، میشا\n…",
  "receivedAt": "2026-12-25T13:52:17.493Z"
}
```

`text` is the whole request as a ready-made Persian message. Any 2xx answer counts as delivered. If the address is missing, answers with an error or takes longer than eight seconds, the visitor is told plainly that nothing was sent and gets the same text to copy, share, or send on WhatsApp.

## Where things are

```
src/
  app/          routes, global styles, metadata, the server action behind the form
  components/
    ui/         folder card, two-line heading, display word, line icons, buttons …
    home/       the nine homepage sections
    booking/    the three-step form and its result
    care/       vital signs and the breath counter
    gallery/    the photo grid and its viewer
    layout/     header, footer and page changes
  content/      clinic details, services, doctors, articles and FAQ, as typed data
  lib/          booking rules, Persian calendar and digits, SEO helpers
  assets/       original pictures, and the giant display words as outlines
  fonts/        Vazirmatn, cut down to Persian and Latin letters, figures and punctuation
scripts/        prepares the pictures
public/img/     the prepared pictures; written by the script, not by hand
```

To add a service or an article, add an entry to `services.ts` or `articles.ts`. Its page, links, sitemap entry and structured data follow from it.

## Pictures

1. Put the original in `src/assets/photos`, about 1800 pixels wide. Article covers go in `covers`, small round portraits in `faces`. To replace a picture, delete the old file.
2. Use it by its name without the ending, for example `picture('photos/exam-room')`. A name without a file fails the build.
3. Run `npm run pictures`, or just start `dev` or `build`, and commit what changed in `public/img` and `src/assets/pictures.json`.

The script writes every size as AVIF and one WebP for older browsers. File names change with their content, so browsers may keep them for a year.

## Design notes

- Colours, type sizes, radii and spacing are variables at the top of `src/app/globals.css`. `hero.css` holds only the opening scene.
- All text is set in Vazirmatn, served from the project. The file covers weights 400 to 600; 200 and 300 exist for figures only. Latin letters are in a second file that loads only where a page shows some.
- The giant words behind the animals are artwork drawn from El Messiri. A new one is an SVG in `src/assets/words`, listed in `src/content/words.ts`.
- White type always sits on `.copy-shade`, `.glass-smoke` or a photo label. Those keep it at WCAG AA contrast; the pale stage alone does not.
- Movement is CSS only and switches off with the visitor's reduced-motion setting. Every page can be read without JavaScript.

## What keeps it fast

- Pages are built ahead of time as HTML. Only what reacts to the visitor is sent as JavaScript, and nearly all of that is Next.js and React themselves.
- Links are plain HTML. One small component (`layout/navigation.tsx`) changes the page without a reload and fetches the next one when someone points at a link.
- All three animals and all eight services are already in the page and are only shown or hidden (`ui/choices.tsx`), so a choice made while the page is still loading counts too.
- The booking form's code arrives when someone comes near the form, the gallery viewer's when someone reaches for a photo.
- `sizes` on every picture says how wide it is in the layout. When you change a layout, change it too: too small looks soft, too large costs weight.

## Credits

- Vazirmatn and El Messiri: SIL Open Font License, texts in `src/fonts`.
- The cat, dog and budgerigar in the opening scenes are AI-generated pictures.
- Photographs from [Pexels](https://www.pexels.com/license/):
  [bowl](https://www.pexels.com/photo/4432260/),
  [budgie](https://www.pexels.com/photo/8838179/),
  [budgie-portrait](https://www.pexels.com/photo/28914189/),
  [calm-dog](https://www.pexels.com/photo/6235007/),
  [cat-brush](https://www.pexels.com/photo/6816855/),
  [cat-eye](https://www.pexels.com/photo/6816861/),
  [cat-nails](https://www.pexels.com/photo/6816853/),
  [cat-paw](https://www.pexels.com/photo/6816851/),
  [cat-vaccine](https://www.pexels.com/photo/6816869/),
  [dental-exam](https://www.pexels.com/photo/7468978/),
  [dept-dental](https://www.pexels.com/photo/6235228/),
  [dept-imaging](https://www.pexels.com/photo/6235242/),
  [dept-internal](https://www.pexels.com/photo/6235664/),
  [dept-surgery](https://www.pexels.com/photo/7469233/),
  [exam-dog](https://www.pexels.com/photo/6235231/),
  [exam-room](https://www.pexels.com/photo/6234618/),
  [hamster, also in `faces/small`](https://www.pexels.com/photo/2013665/),
  [lab-hands](https://www.pexels.com/photo/5721687/),
  [lab-tubes](https://www.pexels.com/photo/3735770/),
  [scan-dog](https://www.pexels.com/photo/6235240/),
  [surgery-hands](https://www.pexels.com/photo/6604130/),
  [tehran-dusk](https://www.pexels.com/photo/31468385/),
  [tehran-haze](https://www.pexels.com/photo/23534154/),
  [ultrasound](https://www.pexels.com/photo/6234610/),
  [ultrasound-table and ultrasound-close](https://www.pexels.com/photo/6235653/).
