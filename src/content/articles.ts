import type { StaticImageData } from 'next/image';
import bowlCover from '@/assets/covers/bowl.webp';
import budgieCover from '@/assets/covers/budgie-portrait.webp';
import calmDogCover from '@/assets/covers/calm-dog.webp';
import catBrushCover from '@/assets/covers/cat-brush.webp';
import catPawCover from '@/assets/covers/cat-paw.webp';
import hazeCover from '@/assets/covers/tehran-haze.webp';
import bowl from '@/assets/photos/bowl.webp';
import budgie from '@/assets/photos/budgie-portrait.webp';
import calmDog from '@/assets/photos/calm-dog.webp';
import catBrush from '@/assets/photos/cat-brush.webp';
import catPaw from '@/assets/photos/cat-paw.webp';
import haze from '@/assets/photos/tehran-haze.webp';

type Block = { p: string } | { list: string[] };

export type Article = {
  slug: string;
  title: string;
  heading: readonly [first: string, second: string];
  excerpt: string;
  photo: StaticImageData;
  /** Focal point of the photograph on the article's own page. */
  position?: string;
  /** Cropped so the subject sits under the raised tab of the folder card. */
  cover: StaticImageData;
  photoAlt: string;
  minutes: number;
  /** ISO date of the last content check against the sources below. */
  checked: string;
  /** The short answer, shown before the article. */
  summary: string[];
  sections: { title: string; blocks: Block[] }[];
  sources: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: 'first-year-vaccines',
    title: 'واکسن‌های سال اول، به زبان ساده',
    heading: ['سال اول', 'واکسن‌ها'],
    excerpt: 'چرا یک تزریق کافی نیست، نوبت آخر چه زمانی است و بعد از آن هر چند سال یک‌بار.',
    photo: catPaw,
    position: '50% 0%',
    cover: catPawCover,
    photoAlt: 'بررسی پنجهٔ یک گربهٔ سفید و خاکستری پیش از واکسن',
    minutes: 4,
    checked: '2026-12-25',
    summary: [
      'شروع از ۶ هفتگی یا بعد از آن',
      'تکرار هر ۲ تا ۴ هفته تا ۱۶ هفتگی یا دیرتر',
      'یک نوبت دیگر حدود ۶ ماهگی، و بعد بر اساس وضعیت حیوان',
    ],
    sections: [
      {
        title: 'چرا چند نوبت لازم است',
        blocks: [
          {
            p: 'توله‌سگ و بچه‌گربه با پادتن‌هایی بزرگ می‌شوند که از مادر گرفته‌اند. این پادتن‌ها چند هفته‌ای از آن‌ها محافظت می‌کنند، ولی تا وقتی در خون هستند می‌توانند جلوی اثر واکسن را هم بگیرند. کسی از بیرون نمی‌داند این محافظت دقیقاً کی تمام می‌شود، برای همین واکسن چند بار تکرار می‌شود.',
          },
          {
            p: 'مهم‌ترین نوبت، نوبت آخر است. راهنمای سال ۲۰۲۴ انجمن جهانی دامپزشکی حیوانات کوچک (WSAVA) می‌گوید آن نوبت باید در ۱۶ هفتگی یا دیرتر باشد.',
          },
        ],
      },
      {
        title: 'واکسن‌های اصلی کدام‌اند',
        blocks: [
          {
            list: [
              'سگ: دیستمپر، آدنوویروس و پاروویروس',
              'گربه: پن‌لوکوپنی، هرپس‌ویروس و کلسی‌ویروس',
              'هاری: در کشورهایی که هاری هنوز وجود دارد، برای سگ و گربه جزو واکسن‌های اصلی است',
            ],
          },
          {
            p: 'واکسن‌های دیگر، مثل لپتوسپیروز، به محل زندگی و عادت‌های حیوان بستگی دارند. گربه‌ای که هیچ‌وقت از خانه بیرون نمی‌رود برنامه‌ای متفاوت از گربهٔ حیاط‌گرد دارد.',
          },
        ],
      },
      {
        title: 'بعد از ۱۶ هفتگی',
        blocks: [
          {
            p: 'در راهنمای جدید پیشنهاد شده نوبت بعدی به‌جای یک‌سالگی، حدود ۶ ماهگی باشد تا اگر نوبت‌های قبل اثر نکرده‌اند، زودتر جبران شود. پس از آن، برای حیوان کم‌خطر، واکسن‌های اصلی معمولاً زودتر از هر سه سال تکرار نمی‌شوند.',
          },
          {
            p: 'هاری استثناست. زمان تکرار آن را قانون محلی و نوع واکسن تعیین می‌کند؛ تاریخ را در دفترچه نگه دارید. چکاپ سالانه هم با تزریق یا بدون آن سر جای خودش می‌ماند.',
          },
        ],
      },
      {
        title: 'بعد از تزریق',
        blocks: [
          { p: 'کمی خواب‌آلودگی یا کم‌اشتهایی در روز اول معمول است. در این حالت‌ها فوری تماس بگیرید:' },
          { list: ['ورم صورت یا کهیر', 'استفراغ یا اسهال پشت سر هم', 'سخت‌شدن نفس یا بی‌حالی شدید'] },
        ],
      },
    ],
    sources: [
      {
        label: 'WSAVA 2024 guidelines for the vaccination of dogs and cats',
        href: 'https://wsava.org/wp-content/uploads/2024/04/WSAVA-Vaccination-guidelines-2024.pdf',
      },
      { label: 'WSAVA dog vaccination table', href: 'https://wsava.org/wp-content/uploads/2025/06/Dogs-Vaccination-Table.pdf' },
      { label: 'WSAVA cat vaccination table', href: 'https://wsava.org/wp-content/uploads/2025/06/Cats-Vaccination-Table.pdf' },
    ],
  },
  {
    slug: 'toxic-foods',
    title: 'خوراکی‌هایی که باید از دسترس دور بمانند',
    heading: ['سفرهٔ ما', 'خطرهایش'],
    excerpt: 'پیازداغ، کشمش، شکلات و آدامس؛ چیزهای ساده‌ای که برای حیوان سمی‌اند.',
    photo: bowl,
    cover: bowlCover,
    photoAlt: 'ظرف آبی غذای خشک روی کف‌پوش چوبی و پنجه‌های یک سگ کنار آن',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'پیاز و سیر، خام یا پخته یا پودر، برای سگ و به‌ویژه گربه سمی است',
      'انگور، کشمش و شکلات را اصلاً ندهید',
      'اگر خورد، بسته را نگه دارید و پیش از هر کاری تماس بگیرید',
    ],
    sections: [
      {
        title: 'فهرست کوتاه یخچال و کابینت',
        blocks: [
          {
            list: [
              'پیاز، سیر، تره و پیازچه: به گلبول قرمز آسیب می‌زنند. پخته و خشک‌شان هم همین اثر را دارد، پس پیازداغ و ادویهٔ آماده هم در این فهرست‌اند. گربه حساس‌تر است.',
              'انگور و کشمش: می‌توانند باعث نارسایی کلیه شوند. حواستان به آجیل، کیک و پلوی کشمشی باشد.',
              'شکلات، قهوه و چای: کافئین و مواد هم‌خانواده‌اش قلب و اعصاب را تحریک می‌کنند. هر چه شکلات تلخ‌تر، خطر بیشتر.',
              'زایلیتول: شیرین‌کنندهٔ آدامس و محصولات بدون قند است. قند خون را ناگهان پایین می‌آورد و به کبد آسیب می‌زند.',
              'مغز ماکادمیا: در سگ ضعف پا، لرزش و استفراغ می‌دهد.',
              'خمیر خام و الکل: خمیر در معده ور می‌آید و الکل می‌سازد.',
              'آووکادو: بیش از همه برای پرنده و خرگوش خطر دارد.',
              'استخوان و غذای خیلی شور یا چرب: خطر خفگی، پارگی روده و مشکل گوارشی.',
            ],
          },
        ],
      },
      {
        title: 'اگر چیزی خورد',
        blocks: [
          { p: 'تماس بگیرید و این چهار مورد را آماده داشته باشید:' },
          { list: ['چه چیزی خورده و بسته‌بندی‌اش', 'تقریباً چه مقدار', 'چند دقیقه یا ساعت پیش', 'وزن تقریبی حیوان'] },
          { p: 'او را سرخود به استفراغ وادار نکنید. بعضی مواد هنگام برگشتن آسیب بیشتری می‌زنند.' },
        ],
      },
      {
        title: 'به‌جایش چه بدهیم',
        blocks: [
          {
            p: 'برای تشویقی، تکه‌ای مرغ آب‌پز بی‌نمک و بی‌ادویه برای سگ و گربه انتخاب ساده‌ای است. اگر حیوان رژیم درمانی یا بیماری زمینه‌ای دارد، اول از دامپزشکش بپرسید.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'ASPCA, People foods to avoid feeding your pets',
        href: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets',
      },
      {
        label: 'Merck Veterinary Manual, Garlic and onion toxicosis',
        href: 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals',
      },
    ],
  },
  {
    slug: 'when-to-rush',
    title: 'چه وقت باید همین حالا راه بیفتید',
    heading: ['صبر', 'فوریت'],
    excerpt: 'نشانه‌هایی که نباید تا فردا صبر کنند و کارهایی که در راه می‌شود کرد.',
    photo: calmDog,
    cover: calmDogCover,
    photoAlt: 'سگی که با چشم‌های خسته سرش را روی میز گذاشته است',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'سختی نفس، خون‌ریزی بندنیامدنی، تشنج و بیهوشی صبر ندارند',
      'گربهٔ نری که زور می‌زند ولی ادرار نمی‌کند، اورژانسی است',
      'اول تماس، بعد حرکت',
    ],
    sections: [
      {
        title: 'منتظر فردا نمانید',
        blocks: [
          {
            list: [
              'خون‌ریزی شدید یا خونی که در پنج دقیقه بند نیاید',
              'خفگی، سختی نفس یا سرفه و عق‌زدن بی‌وقفه',
              'خون از بینی، دهان یا مقعد، یا خون در ادرار',
              'ناتوانی در ادرار یا مدفوع، یا درد آشکار هنگام آن',
              'آسیب به چشم',
              'خوردن سم، ضدیخ، شکلات، زایلیتول یا مرگ موش، حتی اگر فقط شک دارید',
              'تشنج یا تلوتلوخوردن',
              'شکستگی، لنگیدن شدید یا ناتوانی در تکان‌دادن پا',
              'گرمازدگی و بیهوشی',
            ],
          },
        ],
      },
      {
        title: 'تا برسید',
        blocks: [
          {
            list: [
              'خون‌ریزی: پارچهٔ تمیز بگذارید و فشار را یکسره نگه دارید.',
              'ضربه یا تصادف: حیوان را روی پتو یا تختهٔ صاف حرکت دهید. حیوان دردناک ممکن است گاز بگیرد، حتی اگر همیشه آرام بوده.',
              'گرمازدگی: به سایه ببرید و آب خنک شیر را آرام روی بدنش بریزید؛ آب نباید وارد بینی و دهان شود. اول خنک کنید، بعد راه بیفتید.',
              'مسمومیت: بسته یا عکس مادهٔ خورده‌شده را همراه بیاورید.',
            ],
          },
        ],
      },
      {
        title: 'خارج از ساعت کاری',
        blocks: [
          {
            p: 'شمارهٔ یک مرکز شبانه‌روزی نزدیک خانه را از همین حالا در تلفن ذخیره کنید. در لحظهٔ اضطراب، گشتن دنبال شماره سخت‌تر از چیزی است که به نظر می‌آید.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'AVMA, 13 animal emergencies that require immediate veterinary care',
        href: 'https://www.avma.org/resources-tools/pet-owners/emergencycare/13-animal-emergencies-require-immediate-veterinary-consultation-andor-care',
      },
      {
        label: 'PDSA, Heatstroke first aid',
        href: 'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/heatstroke-in-dogs',
      },
      {
        label: 'RVC, Heatstroke in dogs and cats',
        href: 'https://www.rvc.ac.uk/small-animal-vet/teaching-and-research/fact-files/heatstroke-in-dogs-and-cats',
      },
    ],
  },
  {
    slug: 'polluted-days',
    title: 'روزهای آلودهٔ تهران با حیوان خانگی',
    heading: ['هوای آلوده', 'حیوان خانه'],
    excerpt: 'وقتی شاخص هوا بالاست، پیاده‌روی، پنجره و قفس پرنده هر کدام قاعدهٔ خودش را دارد.',
    photo: haze,
    position: '50% 0%',
    cover: hazeCover,
    photoAlt: 'برج میلاد در روزی با هوای غبارآلود تهران',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'بیرون‌رفتن را به چند دقیقه برای دستشویی محدود کنید',
      'پرنده را به هیچ وجه بیرون یا کنار پنجره نگذارید',
      'سرفه، خس‌خس یا بی‌حالی را جدی بگیرید',
    ],
    sections: [
      {
        title: 'برای سگ و گربه',
        blocks: [
          {
            list: [
              'پیاده‌روی طولانی و بازی پرتحرک را به روز بهتر موکول کنید و بیرون‌رفتن را کوتاه نگه دارید.',
              'پنجره‌ها را ببندید و اگر دستگاه تصفیهٔ هوا دارید، در اتاقی بگذارید که حیوان بیشتر آن‌جاست.',
              'آب تازه همیشه در دسترس باشد.',
              'سرخ‌کردنی، شمع، عود، سیگار و جاروبرقی هوای خانه را بدتر می‌کنند؛ آن روز کمترشان کنید.',
            ],
          },
          {
            p: 'حیوان مسن، گربهٔ مبتلا به آسم، نژادهای پوزه‌کوتاه و حیوانی که بیماری قلبی یا ریوی دارد زودتر اذیت می‌شوند.',
          },
        ],
      },
      {
        title: 'برای پرنده',
        blocks: [
          {
            p: 'پرنده‌ها به دود و ذرات معلق حساس‌تر از بقیه‌اند. در روز آلوده قفس را روی تراس یا لب پنجره نگذارید و آن را از آشپزخانه دور نگه دارید. بخار ظرف نچسبی که بیش از حد داغ شده باشد می‌تواند باعث مرگ ناگهانی پرنده شود.',
          },
        ],
      },
      {
        title: 'این‌ها را که دیدید تماس بگیرید',
        blocks: [
          {
            list: [
              'سرفه یا عق‌زدن',
              'نفس تند یا سخت، یا خس‌خس',
              'قرمزی و اشک چشم، ترشح بینی',
              'خستگی، گیجی یا کم‌شدن اشتها',
            ],
          },
          { p: 'ماسک انسان را روی صورت حیوان نگذارید؛ نفس‌کشیدنش را سخت‌تر می‌کند.' },
        ],
      },
    ],
    sources: [
      {
        label: 'AVMA, Wildfire smoke and animals',
        href: 'https://www.avma.org/resources-tools/pet-owners/emergencycare/wildfire-smoke-and-animals',
      },
      { label: 'US EPA, Protect your pets from smoke', href: 'https://www.epa.gov/wildfires/protect-your-pets-wildfire-smoke' },
      {
        label: 'Merck Veterinary Manual, Toxicoses of pet birds',
        href: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/pet-birds/toxicoses-of-pet-birds',
      },
    ],
  },
  {
    slug: 'persian-cat-care',
    title: 'گربهٔ پرشین؛ ده دقیقه در روز',
    heading: ['مو', 'چشم پرشین'],
    excerpt: 'شانهٔ روزانه و پاک‌کردن اشک، دو کاری که پرشین بدون آن‌ها به دردسر می‌افتد.',
    photo: catBrush,
    cover: catBrushCover,
    photoAlt: 'شانه‌کردن گربهٔ سفید موبلند روی میز',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'هر روز شانه کنید؛ گرهٔ مو درد دارد',
      'گوشهٔ چشم را با پنبهٔ مرطوب، برای هر چشم یک پنبهٔ جدا، پاک کنید',
      'چشم قرمز، نیمه‌بسته یا ترشح غلیظ را به ما نشان دهید',
    ],
    sections: [
      {
        title: 'مو',
        blocks: [
          {
            p: 'موی پرشین بلند و پرزدار است و خودش از پس تمیزکردنش برنمی‌آید. شانه را از کودکی شروع کنید تا به آن عادت کند. زیر بغل، پشت گوش و دور دم زودتر از همه گره می‌خورد.',
          },
          {
            list: [
              'اول با شانهٔ دندانه‌درشت، بعد دندانه‌ریز.',
              'زمان را کوتاه نگه دارید و با تشویقی تمام کنید.',
              'گرهٔ سفت را با قیچی نبرید؛ پوست زیر آن نازک است و راحت بریده می‌شود. بگذارید ما بازش کنیم.',
            ],
          },
        ],
      },
      {
        title: 'چشم و صورت',
        blocks: [
          {
            p: 'در صورت‌های تخت، مسیر اشک معمولاً تنگ یا بسته است. اشک از گوشهٔ چشم پایین می‌آید، مو را رنگ می‌کند و پوست را مرطوب نگه می‌دارد. هر روز آن قسمت را با پنبه‌ای که با آب تمیز نم‌دار شده پاک و خشک کنید.',
          },
          { p: 'قطره یا مادهٔ پاک‌کننده را بدون نظر دامپزشک نزدیک چشم نبرید.' },
        ],
      },
      {
        title: 'نفس و دندان',
        blocks: [
          {
            p: 'کوتاهی پوزه می‌تواند نفس را پرصدا و دندان‌ها را نامرتب کند. اگر هنگام خواب صدا می‌دهد، زود خسته می‌شود یا غذا از دهانش می‌ریزد، در چکاپ بعدی حتماً بگویید.',
          },
        ],
      },
    ],
    sources: [
      {
        label: 'International Cat Care, Persian cats and brachycephaly',
        href: 'https://icatcare.org/articles/persian-cats-and-brachycephaly',
      },
      { label: 'International Cat Care, Caring for your cat’s eyes', href: 'https://icatcare.org/articles/caring-for-your-cats-eyes' },
      {
        label: 'PDSA, Persian',
        href: 'https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/kittens-cats/persian',
      },
    ],
  },
  {
    slug: 'bird-signs',
    title: 'پرنده کی مریض است',
    heading: ['پرنده', 'نشانه‌های پنهان'],
    excerpt: 'پرنده بیماری را پنهان می‌کند. دم، صدا و وزن زودتر از بقیه خبر می‌دهند.',
    photo: budgie,
    position: '50% 0%',
    cover: budgieCover,
    photoAlt: 'مرغ عشق آبی با سر سفید که رو به دوربین نشسته است',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'تکان‌خوردن دم با هر نفس یعنی پرنده برای نفس‌کشیدن زحمت می‌کشد',
      'تغییر صدا یا ساکت‌شدن ناگهانی را جدی بگیرید',
      'آشپزخانه جای قفس نیست',
    ],
    sections: [
      {
        title: 'به چه چیزی نگاه کنیم',
        blocks: [
          {
            list: [
              'نفس‌کشیدن با نوک باز یا تکان‌خوردن دم با هر نفس',
              'صدای تق‌تق یا خس‌خس، عطسهٔ مکرر',
              'تغییر صدا یا کمترشدن آواز',
              'پف‌کردن پر، خواب بیشتر و نشستن کف قفس',
              'کم‌شدن وزن؛ جناغ سینه تیزتر از قبل زیر انگشت حس می‌شود',
            ],
          },
          {
            p: 'هر کدام از این‌ها به‌تنهایی کافی است که همان روز تماس بگیرید. وقتی پرنده دیگر نمی‌تواند بیماری را پنهان کند، معمولاً وقت زیادی گذشته است.',
          },
        ],
      },
      {
        title: 'شمردن نفس',
        blocks: [
          {
            p: 'از فاصلهٔ یک تا دو متر و وقتی آرام روی میله نشسته، حرکت سینه یا دم را ۱۵ ثانیه بشمارید و در چهار ضرب کنید. عدد معمول مرغ عشق در حال استراحت ۶۰ تا ۷۵ بار در دقیقه است. برای این کار او را در دست نگیرید.',
          },
        ],
      },
      {
        title: 'جای قفس',
        blocks: [
          {
            list: [
              'دور از آشپزخانه، ظرف نچسب، اسپری، عطر و دود سیگار',
              'جایی با هوای در گردش، ولی نه جلوی کولر یا پنجرهٔ باز',
              'میله‌ها با قطرهای متفاوت و کف قفسی که هر روز تمیز می‌شود',
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: 'Merck Veterinary Manual, Lung and airway disorders of pet birds',
        href: 'https://www.merckvetmanual.com/bird-owners/disorders-and-diseases-of-birds/lung-and-airway-disorders-of-pet-birds',
      },
      { label: 'LafeberVet, Basic information sheet: parakeet', href: 'https://lafeber.com/vet/basic-information-sheet-for-the-parakeet/' },
      {
        label: 'Merck Veterinary Manual, Toxicoses of pet birds',
        href: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/pet-birds/toxicoses-of-pet-birds',
      },
    ],
  },
];

export const articleBySlug = (slug: string | undefined) => articles.find((article) => article.slug === slug);

/** Where the numbers in the vital signs tool come from. */
export const vitalSources = [
  {
    label: 'Merck Veterinary Manual, Resting heart rates',
    href: 'https://www.merckvetmanual.com/reference-values-and-conversion-tables/reference-guides/resting-heart-rates',
  },
  {
    label: 'Merck Veterinary Manual, Normal rectal temperature ranges',
    href: 'https://www.merckvetmanual.com/reference-values-and-conversion-tables/reference-guides/normal-rectal-temperature-ranges',
  },
  {
    label: 'Merck Veterinary Manual, Resting respiratory rates',
    href: 'https://www.merckvetmanual.com/reference-values-and-conversion-tables/reference-guides/resting-respiratory-rates',
  },
  { label: 'LafeberVet, Basic information sheet: parakeet', href: 'https://lafeber.com/vet/basic-information-sheet-for-the-parakeet/' },
  {
    label: 'University of Missouri, At-home monitoring',
    href: 'https://vhc.missouri.edu/small-animal-hospital/cardiology/at-home-monitoring-of-pets-with-heart-disease/',
  },
];
