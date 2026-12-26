# Tehran Pet Hospital · بیمارستان دامپزشکی تهران

![The opening of the site: a blue Persian cat in front of the large word خدمات, next to the title پیشگیری و درمان](src/app/opengraph-image.jpg)

A Persian, right-to-left website for an animal hospital with two branches that never closes: homepage, about, eight service pages, doctors, six pet-care articles, facilities, a three-step appointment form, FAQ and contact. Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. The only runtime dependencies are `next`, `react` and `react-dom`.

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

## What is real, and what is still missing

The name, phone numbers, addresses, e-mail, hours, departments and doctors are the hospital's own, as it publishes them on [tehranpet.com](https://www.tehranpet.com/) (read in December 2026). Nothing was invented. Where something is not known yet, the site says so or leaves it out; a small peach «نمونه» (sample) tag marks what only stands in for the real thing.

| What | Where | Note |
| --- | --- | --- |
| Phone, e-mail, Instagram, hours | `site` in `src/content/site.ts` | Real. WhatsApp is still empty: WhatsApp then opens with the text ready and asks who to send it to. |
| Branches | `branches` in `src/content/site.ts` | Real: phone, address and map links of Kamranieh and Sattari. The first one stands for the hospital wherever there is room for only one address. Search engines get both. |
| Services | `src/content/services.ts` | Eight pages after the hospital's departments, and `extras` for what else is under the same roof: boarding, grooming, shop, pharmacy, ambulance, travel certificate. |
| Doctors | `src/content/doctors.ts` | The teams the hospital names itself. The source has no date, so have somebody there read the list. **Missing: the names in surgery and dentistry.** Their `team` is empty; fill it in, and the names also appear on the page of the service. |
| Photographs | `src/assets/photos` | Stock pictures (see [Pictures](#pictures)), so no face stands next to a doctor's name. After swapping them for the hospital's own, set `photosAreSamples: false` in `site.ts` and update the captions in `src/content/gallery.ts`. |
| Appointment requests | `APPOINTMENT_WEBHOOK_URL` | Not connected yet, see below. Until then the form says so and hands the visitor the text to send. |
| Days people can ask for | `src/lib/booking.ts` | Every day, because both branches are open day and night. Closed days would go into `shortDays`. |
| Comments from owners | `src/content/testimonials.ts` | Nobody has said anything yet, so the list is empty and the homepage leaves the section out. It comes back with the first entry. Real words only, with permission. |
| Pet-care articles and healthy numbers | `src/content/articles.ts`, `species.ts` | Written from the sources linked under each one. Have one of the vets read them first. |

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
    home/       the homepage sections
    booking/    the three-step form and its result
    care/       healthy numbers and the breath counter
    gallery/    the photo grid and its viewer
    …           what several pages share: page heads, cards, questions, sources
  content/      details and branches, services, doctors, articles, comments and FAQ, as typed data
  lib/          booking rules, Persian calendar and digits, SEO helpers
  assets/       original pictures
  fonts/        Vazirmatn, cut down to Persian and Latin letters, figures and punctuation
scripts/        prepares the pictures
public/img/     the prepared pictures; written by the script, not by hand
```

To add a service or an article, add an entry to `services.ts` or `articles.ts`. Its page, links, sitemap entry and structured data follow from it. A new branch is one more entry in `branches`.

## Pictures

1. Put the original in `src/assets/photos`, about 1600 pixels wide, or 2400 for the large one at the top of a page. Small round portraits go in `faces`. To replace a picture, delete the old file.
2. Use it by its name without the ending, for example `picture('photos/gallery-lab')`. A name without a file fails the build.
3. Run `npm run pictures`, or just start `dev` or `build`, and commit what changed in `public/img` and `src/assets/pictures.json`.

The script writes every size as AVIF and one WebP for older browsers. File names change with their content, so browsers may keep them for a year.

`scene-cat`, the cat that opens the homepage, is cut out on transparent ground. It stays as it is: no filter, no new colours, no other crop.

## Design notes

- The header is finished, and keeps the old spelling «طهران» with its cat-shaped «ط»; everywhere else the hospital goes by its full name. Its files are `layout/header.tsx`, `main-nav.tsx`, `navigation.tsx` and the parts of `ui/` they use, styled in `src/app/globals.css` together with the colours, type sizes and spacing. Everything below the header is styled in `src/app/site.css`, so work there leaves the header alone.
- Pages lie on the pale blue wall in large rounded panels, and things inside them sit on soft white cards. Bright blue marks what can be pressed and the block that leads to an appointment. Peach means "sample" or "careful".
- All text is set in Vazirmatn, served from the project: 400 to 600 for text and one heavy cut, 800, for headings. Latin letters are in a separate file that loads only where a page shows some.
- Text meets WCAG AA contrast, including white on the blue blocks.
- Pages stay short. What somebody needs first is always visible; whatever is long lies folded behind its title (`ui/fold.tsx`). A row whose arrow points down opens in place, one whose arrow points onward (`ui/row-link.tsx`) leads to another page. Folds are the browser's own `<details>`: they need no JavaScript, search engines read them, and a link to the `id` of one opens it. Before adding a section to a page, see whether a fold would do.
- On phones the booking form starts with one question and unfolds with the first answer.
- The homepage opens with the services (`home/services.tsx`): the blue cat in the mist, the word خدمات behind it, a title and one button. Large lettering and cut-out animals belong there only, so keep everything after it quiet.
- The footer is low, without a picture: when to call and the number, and under a thin line the pages, the name and the small print.
- Title sizes and speeds have names at the top of `site.css` (`--title-s` to `--title-l`, `--quick` to `--far`). Use those instead of new numbers.
- Below the header, whatever can be pressed answers on at least 44 by 44 pixels. `.tap` gives a small link that much room without changing how it looks.
- Movement is CSS only and switches off with the visitor's reduced-motion setting. Nothing moves in a loop. Every page can be read without JavaScript.

## How it talks

The site speaks the way someone at the front desk would: polite «شما», everyday spelling («بیاریدش», «یه کم», «دندون»).

- Begin with what worries the owner. Then say what happens here, then what they can do.
- Write whole sentences, as in a conversation. No slogans, no strings of three, no exclamation marks.
- Leave medical words out, or explain them right there.
- A button says what it does and for whom: «برای گربه‌تون نوبت بگیرید», not «ادامه».
- Promise nothing and praise nobody. Say only what the hospital has published or confirmed.

Search titles and descriptions are friendly too, but keep the words people search for (`fullName` in `services.ts`, `search` in `articles.ts`). Descriptions of pictures (`alt`, `photoAlt`) stay in standard written Persian, which screen readers pronounce better.

## Reviewing the interface with Claude Code

`.claude/skills/ui-ux-pro-max` holds the [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) skill (version 2.15.0, MIT, without its own tests). Claude Code picks it up in this folder. The site follows its rules for contrast, touch areas, type, spacing, movement and forms. The colours, fonts and styles it suggests are not used, because the site has its own. Nothing from it ends up on the website.

## What keeps it fast

- Pages are built ahead of time as HTML. Only what reacts to the visitor is sent as JavaScript, and nearly all of that is Next.js and React themselves.
- Links are plain HTML. One small component (`layout/navigation.tsx`) changes the page without a reload and fetches the next one when someone points at a link.
- Where a visitor picks one of several answers, all of them are already in the page and are only shown or hidden (`ui/choices.tsx`), so a choice made while the page is still loading counts too.
- The booking form's code arrives when someone comes near the form, the gallery viewer's when someone reaches for a photo.
- `sizes` on every picture says how wide it is in the layout. When you change a layout, change it too: too small looks soft, too large costs weight.

## Credits

- Vazirmatn and El Messiri: SIL Open Font License, texts in `src/fonts`. The large word خدمات is drawn from El Messiri.
- The blue cat that opens the homepage (`scene-cat`) is a generated picture, not a photograph of a real animal.
- Photographs from [Pexels](https://www.pexels.com/license/), cropped, cut out or adjusted in colour:
  [`faces/dog`](https://www.pexels.com/photo/7524671/),
  [`faces/cat`](https://www.pexels.com/photo/20016476/),
  [`faces/bird`](https://www.pexels.com/photo/28914189/),
  [about-calm](https://www.pexels.com/photo/7469229/),
  [about-visit](https://www.pexels.com/photo/9341729/),
  [service-checkup](https://www.pexels.com/photo/6816858/),
  [service-vaccination](https://www.pexels.com/photo/6816869/),
  [service-surgery](https://www.pexels.com/photo/6291297/),
  [service-dentistry](https://www.pexels.com/photo/6235113/),
  [service-laboratory](https://www.pexels.com/photo/5721687/),
  [service-imaging](https://www.pexels.com/photo/6235053/),
  [service-birds-and-small-pets](https://www.pexels.com/photo/6845635/),
  [service-urgent-care](https://www.pexels.com/photo/6235007/),
  [doctor-internal](https://www.pexels.com/photo/6235018/),
  [doctor-surgery](https://www.pexels.com/photo/6291302/),
  [doctor-dental](https://www.pexels.com/photo/1576193/),
  [doctor-laboratory](https://www.pexels.com/photo/8539727/),
  [doctor-imaging](https://www.pexels.com/photo/6235234/),
  [doctor-birds](https://www.pexels.com/photo/17566601/),
  [article-first-year-vaccines](https://www.pexels.com/photo/39550279/),
  [article-toxic-foods](https://www.pexels.com/photo/16234652/),
  [article-when-to-rush](https://www.pexels.com/photo/7421920/),
  [article-polluted-days](https://www.pexels.com/photo/23534154/),
  [article-persian-cat-care](https://www.pexels.com/photo/39550301/),
  [article-bird-signs](https://www.pexels.com/photo/28914195/),
  [gallery-exam-room](https://www.pexels.com/photo/6816861/),
  [gallery-ultrasound](https://www.pexels.com/photo/6235660/),
  [gallery-lab](https://www.pexels.com/photo/39550288/),
  [gallery-surgery-room](https://www.pexels.com/photo/39550304/),
  [gallery-scan](https://www.pexels.com/photo/6235232/),
  [gallery-eye](https://www.pexels.com/photo/39550281/),
  [gallery-grooming](https://www.pexels.com/photo/6816853/),
  [gallery-samples](https://www.pexels.com/photo/3735770/),
  [gallery-exam](https://www.pexels.com/photo/6235241/),
  [gallery-waiting](https://www.pexels.com/photo/34002026/),
  [page-about](https://www.pexels.com/photo/31373722/),
  [page-services](https://www.pexels.com/photo/10559203/),
  [page-doctors](https://www.pexels.com/photo/6816851/),
  [page-care](https://www.pexels.com/photo/35746326/),
  [page-facilities](https://www.pexels.com/photo/8459996/),
  [page-faq](https://www.pexels.com/photo/15175664/),
  [page-lost](https://www.pexels.com/photo/3860313/),
  [booking](https://www.pexels.com/photo/15102345/),
  [city](https://www.pexels.com/photo/31468385/),
  [`faces/small`](https://www.pexels.com/photo/6845638/).
