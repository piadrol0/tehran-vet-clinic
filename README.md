# Tehran Veterinary Clinic · کلینیک دامپزشکی طهران

![The opening of the site: a corgi watching a blue budgie fly past the big word طهران, next to the question حال رفیقتون چطوره؟](src/app/opengraph-image.jpg)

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

Nothing about the clinic was invented. What is still missing is a placeholder, and placeholders carry a small peach «نمونه» (sample) tag on the site.

| What | Where | Note |
| --- | --- | --- |
| Phone, email, address, opening hours | `src/content/site.ts` | Replace the value and set `sample: false`. The tag disappears everywhere, and phone, email and address are added to the data search engines read. |
| WhatsApp, maps (Google, Neshan, Balad), Instagram, Telegram | `src/content/site.ts` | Paste the links. Anything left empty is not shown; without a Google link the map button searches for the clinic by name. |
| Days and times people can ask for | `src/lib/booking.ts` | Every day can be chosen until the opening hours are known. Then list closed days and half days in `shortDays`, and put real times into the `hint` of each window. |
| Services | `src/content/services.ts` | What clinics like this usually do. Remove what this one does not offer, then set `servicesAreSamples: false` in `site.ts`; until then the list has the tag and search engines do not get it. |
| Animals | `src/content/species.ts`, `pets` in `src/lib/booking.ts` | The site welcomes dogs, cats, birds, rabbits and rodents. If that is not so, change it here, in the `description` in `site.ts` and in the service page for birds and small pets. |
| Doctors | `src/content/doctors.ts` | `name`, `licence` and `bio` are `null` and show as «اسم دکتر» until they are filled in. The departments are samples too. Add portraits as well: the people in the pictures come from a stock library and do not work at the clinic. |
| Comments from owners | `src/content/testimonials.ts` | Nobody has said anything yet, so the list is empty and the homepage leaves the section out. It comes back with the first entry. Real words only, with permission. |
| FAQ, how a visit goes | `src/content/faq.ts`, `about.ts` | Answers that depend on this clinic (coming without an appointment, prices, which animals) are marked `sample: true`: they have the tag and stay out of the search data. Remove the mark once the clinic agrees. |
| Photographs | `src/assets/photos` | Stock pictures (see [Pictures](#pictures)). After swapping them for the clinic's own, set `photosAreSamples: false` in `site.ts` and update the captions in `src/content/gallery.ts`. |
| Pet-care articles and healthy numbers | `src/content/articles.ts`, `species.ts` | Written from the sources linked under each one. Have one of the clinic's vets read them first. |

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
  "windowLabel": "صبح",
  "text": "سلام، یه نوبت می‌خواستم.\nحیوون: گربه، میشا\n…",
  "receivedAt": "2026-12-25T13:52:17.493Z"
}
```

`text` is the whole request as a ready-made Persian message. Any 2xx answer counts as delivered. If the address is missing, answers with an error or takes longer than eight seconds, the visitor is told plainly that nothing was sent and gets the same text to copy, share, or send on WhatsApp.

## Where things are

```
src/
  app/          routes, styles, metadata, the server action behind the form
  components/
    layout/     header, footer and page changes
    ui/         buttons, links, line icons, pictures, breadcrumbs, ticked lists, folds and rows
    home/       the homepage sections, and the bird that flies in
    booking/    the three-step form and its result
    care/       healthy numbers and the breath counter
    gallery/    the photo grid and its viewer
    …           what several pages share: page heads, cards, questions, sources
  content/      clinic details, services, doctors, articles, comments and FAQ, as typed data
  lib/          booking rules, Persian calendar and digits, SEO helpers
  assets/       original pictures
  fonts/        Vazirmatn, cut down to Persian and Latin letters, figures and punctuation
scripts/        prepares the pictures
public/img/     the prepared pictures; written by the script, not by hand
```

To add a service or an article, add an entry to `services.ts` or `articles.ts`. Its page, links, sitemap entry and structured data follow from it.

## Pictures

1. Put the original in `src/assets/photos`, about 1600 pixels wide, or 2400 for the large one at the top of a page. Small round portraits go in `faces`. To replace a picture, delete the old file.
2. Use it by its name without the ending, for example `picture('photos/gallery-lab')`. A name without a file fails the build.
3. Run `npm run pictures`, or just start `dev` or `build`, and commit what changed in `public/img` and `src/assets/pictures.json`.

The script writes every size as AVIF and one WebP for older browsers. File names change with their content, so browsers may keep them for a year.

The animals that open the homepage (`portrait-dog`, `portrait-cat`, `portrait-bird`) are cut out and stand on square, transparent canvases of the same size, so each fits the same place. `bird-flight` holds five moments of a wingbeat side by side; the styles play them forth and back.

## Design notes

- The header is finished. Its files are `layout/header.tsx`, `main-nav.tsx`, `navigation.tsx` and the parts of `ui/` they use, styled in `src/app/globals.css` together with the colours, type sizes and spacing. Everything below the header is styled in `src/app/site.css`, so work there leaves the header alone.
- Pages lie on the pale blue wall in large rounded panels, and things inside them sit on soft white cards. Bright blue marks what can be pressed and the block that leads to an appointment. Peach means "sample" or "careful".
- All text is set in Vazirmatn, served from the project: 400 to 600 for text and one heavy cut, 800, for headings. Latin letters are in a separate file that loads only where a page shows some.
- Text meets WCAG AA contrast, including white on the blue blocks.
- Pages stay short. What somebody needs first is always visible; whatever is long lies folded behind its title (`ui/fold.tsx`). A row whose arrow points down opens in place, one whose arrow points onward (`ui/row-link.tsx`) leads to another page. Folds are the browser's own `<details>`: they need no JavaScript, search engines read them, and a link to the `id` of one opens it. Before adding a section to a page, see whether a fold would do.
- On phones the booking form starts with one question and unfolds with the first answer.
- The homepage opens with one scene: the clinic's name in large letters, the chosen animal in front of it, and frosted cards on top. Everything in it does something. The switch changes the animal, the advice, the pulse and where the buttons lead; the heart beats as fast as the number beside it says.
- The services have a scene of their own further down (`home/services.tsx`): the blue cat in front of the word خدمات. It is the one other place with large lettering, so keep new sections quiet.
- Movement is CSS only and switches off with the visitor's reduced-motion setting. The bird flies in once per visit and stays seated after that. Every page can be read without JavaScript.

## How it talks

The site speaks the way someone at the front desk would: polite «شما», everyday spelling («بیاریدش», «یه کم», «دندون»).

- Begin with what worries the owner. Then say what happens here, then what they can do.
- Write whole sentences, as in a conversation. No slogans, no strings of three, no exclamation marks.
- Leave medical words out, or explain them right there.
- A button says what it does and for whom: «برای گربه‌تون نوبت بگیرید», not «ادامه».
- Promise nothing and praise nobody. What the clinic has not confirmed gets the «نمونه» tag.

Search titles and descriptions are friendly too, but keep the words people search for (`fullName` in `services.ts`, `search` in `articles.ts`). Descriptions of pictures (`alt`, `photoAlt`) stay in standard written Persian, which screen readers pronounce better.

## What keeps it fast

- Pages are built ahead of time as HTML. Only what reacts to the visitor is sent as JavaScript, and nearly all of that is Next.js and React themselves.
- Links are plain HTML. One small component (`layout/navigation.tsx`) changes the page without a reload and fetches the next one when someone points at a link.
- All three animals and their numbers are already in the page and are only shown or hidden (`ui/choices.tsx`), so a choice made while the page is still loading counts too.
- The booking form's code arrives when someone comes near the form, the gallery viewer's when someone reaches for a photo.
- The bird's pictures, about 20 KB, are fetched after everything else on the page has loaded. With reduced motion the flight is not fetched at all.
- `sizes` on every picture says how wide it is in the layout. When you change a layout, change it too: too small looks soft, too large costs weight.

## Credits

- Vazirmatn and El Messiri: SIL Open Font License, texts in `src/fonts`. The large words طهران and خدمات are drawn from El Messiri.
- The blue cat in front of the services (`scene-cat`) is a generated picture, not a photograph of a real animal.
- The flying budgie (`bird-flight`): photograph by Klaus Sure, [Flugbild Sure 4](https://commons.wikimedia.org/wiki/File:Flugbild_Sure_4.JPG) on Wikimedia Commons, free for any use. Cut out, with the wings set in motion.
- Photographs from [Pexels](https://www.pexels.com/license/), cropped, cut out or adjusted in colour:
  [portrait-dog and `faces/dog`](https://www.pexels.com/photo/7524671/),
  [portrait-cat and `faces/cat`](https://www.pexels.com/photo/20016476/),
  [portrait-bird and `faces/bird`](https://www.pexels.com/photo/28914189/),
  [bird-sitting](https://www.pexels.com/photo/236576/),
  [first-visit](https://www.pexels.com/photo/6234633/),
  [about-calm](https://www.pexels.com/photo/7468980/),
  [about-visit](https://www.pexels.com/photo/6235107/),
  [service-checkup](https://www.pexels.com/photo/6816858/),
  [service-vaccination](https://www.pexels.com/photo/6816869/),
  [service-surgery](https://www.pexels.com/photo/6291297/),
  [service-dentistry](https://www.pexels.com/photo/6235113/),
  [service-laboratory](https://www.pexels.com/photo/5721687/),
  [service-imaging](https://www.pexels.com/photo/6234610/),
  [service-birds-and-small-pets](https://www.pexels.com/photo/6845635/),
  [service-urgent-care](https://www.pexels.com/photo/6235007/),
  [doctor-internal](https://www.pexels.com/photo/6234609/),
  [doctor-surgery](https://www.pexels.com/photo/6291302/),
  [doctor-dental](https://www.pexels.com/photo/39550296/),
  [doctor-imaging](https://www.pexels.com/photo/6234600/),
  [doctor-birds](https://www.pexels.com/photo/34605570/),
  [article-first-year-vaccines](https://www.pexels.com/photo/39550279/),
  [article-toxic-foods](https://www.pexels.com/photo/16234652/),
  [article-when-to-rush](https://www.pexels.com/photo/7421920/),
  [article-polluted-days](https://www.pexels.com/photo/23534154/),
  [article-persian-cat-care](https://www.pexels.com/photo/39550301/),
  [article-bird-signs](https://www.pexels.com/photo/28914195/),
  [gallery-exam-room](https://www.pexels.com/photo/6235114/),
  [gallery-ultrasound](https://www.pexels.com/photo/6235660/),
  [gallery-lab](https://www.pexels.com/photo/39550288/),
  [gallery-surgery-room](https://www.pexels.com/photo/39550304/),
  [gallery-scan](https://www.pexels.com/photo/6235240/),
  [gallery-eye](https://www.pexels.com/photo/39550281/),
  [gallery-grooming](https://www.pexels.com/photo/6816853/),
  [gallery-samples](https://www.pexels.com/photo/3735770/),
  [gallery-exam](https://www.pexels.com/photo/6235241/),
  [gallery-waiting](https://www.pexels.com/photo/34002026/),
  [page-about](https://www.pexels.com/photo/31373722/),
  [page-services](https://www.pexels.com/photo/6235108/),
  [page-doctors](https://www.pexels.com/photo/6234612/),
  [page-care](https://www.pexels.com/photo/6589021/),
  [page-facilities](https://www.pexels.com/photo/8459996/),
  [page-faq](https://www.pexels.com/photo/6235118/),
  [page-lost](https://www.pexels.com/photo/3860313/),
  [booking](https://www.pexels.com/photo/6235008/),
  [city](https://www.pexels.com/photo/31468385/),
  [`faces/small`](https://www.pexels.com/photo/6845638/).
