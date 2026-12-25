import { picture, type PictureData } from '@/lib/pictures';

type Block = { p: string } | { list: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  /** Title and text in search results and shared links, in the words people type there. */
  search: { title: string; description: string };
  photo: PictureData;
  /** Focal point of the photograph. */
  position?: string;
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
    title: 'واکسن‌های سال اول، به زبون ساده',
    excerpt: 'چرا یه تزریق کافی نیست، نوبت آخر کِیه و بعدش هر چند سال یه بار.',
    search: { title: 'واکسن‌های سال اول، به زبان ساده', description: 'چرا یک تزریق کافی نیست، نوبت آخر چه زمانی است و بعد از آن هر چند سال یک‌بار.' },
    photo: picture('photos/article-first-year-vaccines'),
    position: '50% 14%',
    photoAlt: 'توله‌سگ پشمالوی طلایی که روی صندلی اتاق انتظار نشسته است',
    minutes: 4,
    checked: '2026-12-25',
    summary: [
      'از ۶ هفتگی یا بعدش شروع می‌شه.',
      'هر ۲ تا ۴ هفته تکرار می‌شه، تا ۱۶ هفتگی یا دیرتر.',
      'یه نوبت دیگه حدود ۶ ماهگی. از اون به بعد بستگی به وضع خودش داره.',
    ],
    sections: [
      {
        title: 'چرا یه بار کافی نیست؟',
        blocks: [
          {
            p: 'توله‌سگ و بچه‌گربه با پادتن‌هایی بزرگ می‌شن که از مامانشون گرفتن. این پادتن‌ها چند هفته مراقبشونن، ولی تا وقتی تو بدنشون هستن می‌تونن جلوی اثر واکسن رو هم بگیرن. کسی از بیرون نمی‌دونه این محافظت دقیقاً کِی تموم می‌شه، واسه همین واکسن رو چند بار می‌زنیم.',
          },
          {
            p: 'مهم‌ترینش نوبت آخره. راهنمای سال ۲۰۲۴ انجمن جهانی دامپزشکی حیوانات کوچک (WSAVA) می‌گه این نوبت باید تو ۱۶ هفتگی یا دیرتر باشه.',
          },
        ],
      },
      {
        title: 'واکسن‌های اصلی کدومان؟',
        blocks: [
          {
            list: [
              'سگ: دیستمپر، آدنوویروس و پاروویروس',
              'گربه: پن‌لوکوپنی، هرپس‌ویروس و کلسی‌ویروس',
              'هاری: تو کشورهایی که هنوز هاری هست، برای سگ و گربه جزو واکسن‌های اصلیه',
            ],
          },
          {
            p: 'بقیهٔ واکسن‌ها، مثلاً لپتوسپیروز، بستگی داره کجا زندگی کنه و چه عادت‌هایی داشته باشه. برنامهٔ گربه‌ای که هیچ‌وقت از خونه بیرون نمی‌ره با گربه‌ای که تو حیاط می‌چرخه فرق داره.',
          },
        ],
      },
      {
        title: 'بعد از ۱۶ هفتگی',
        blocks: [
          {
            p: 'راهنمای جدید پیشنهاد می‌کنه نوبت بعدی به جای یه‌سالگی، حدود ۶ ماهگی باشه. این‌جوری اگه نوبت‌های قبلی اثر نکرده باشه، زودتر جبران می‌شه. بعد از اون، برای حیوونی که تو خطر خاصی نیست، واکسن‌های اصلی معمولاً زودتر از هر سه سال تکرار نمی‌شه.',
          },
          {
            p: 'هاری فرق داره. زمان تکرارش رو قانون هر جا و نوع واکسن تعیین می‌کنه، پس تاریخش رو تو دفترچه نگه دارید. چکاپ سالانه هم سر جاشه، چه واکسن داشته باشه چه نه.',
          },
        ],
      },
      {
        title: 'بعد از تزریق',
        blocks: [
          { p: 'روز اول یه کم خواب‌آلودگی یا کم‌اشتهایی عادیه. ولی اگه این‌ها رو دیدید، همون موقع زنگ بزنید:' },
          { list: ['صورتش ورم کرده یا کهیر زده', 'پشت سر هم بالا میاره یا اسهال داره', 'سخت نفس می‌کشه یا خیلی بی‌حاله'] },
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
    title: 'خوراکی‌هایی که نباید دستش بهشون برسه',
    excerpt: 'پیازداغ، کشمش، شکلات، آدامس؛ چیزهای ساده‌ای که براش سمی‌ان.',
    search: { title: 'خوراکی‌هایی که باید از دسترس دور بمانند', description: 'پیازداغ، کشمش، شکلات و آدامس؛ چیزهای ساده‌ای که برای حیوان سمی‌اند.' },
    photo: picture('photos/article-toxic-foods'),
    position: '50% 60%',
    photoAlt: 'گلدن رتریور جوانی که کنار پایهٔ میز دراز کشیده و به بالا نگاه می‌کند',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'پیاز و سیر، چه خام چه پخته چه پودر، برای سگ و مخصوصاً گربه سمیه.',
      'انگور، کشمش و شکلات اصلاً بهش ندید.',
      'اگه خورد، بسته‌ش رو نگه دارید و قبل از هر کاری زنگ بزنید.',
    ],
    sections: [
      {
        title: 'یه نگاه به یخچال و کابینت',
        blocks: [
          {
            list: [
              'پیاز، سیر، تره و پیازچه: به گلبول قرمز آسیب می‌زنن. پخته و خشکشون هم همینه، پس پیازداغ و ادویهٔ آماده هم حسابه. گربه حساس‌تره.',
              'انگور و کشمش: ممکنه کلیه رو از کار بندازن. حواستون به آجیل، کیک و پلوی کشمشی باشه.',
              'شکلات، قهوه و چای: کافئین و هم‌خانواده‌هاش قلب و اعصابش رو تحریک می‌کنن. شکلات هرچی تلخ‌تر، خطرناک‌تر.',
              'زایلیتول: شیرین‌کنندهٔ آدامس و خوراکی‌های بدون قنده. قند خونش رو یه‌دفعه پایین میاره و به کبدش آسیب می‌زنه.',
              'مغز ماکادمیا: سگ پاهاش ضعیف می‌شه، می‌لرزه و بالا میاره.',
              'خمیر خام و الکل: خمیر تو معده‌ش ور میاد و الکل درست می‌کنه.',
              'آووکادو: بیشتر از همه برای پرنده و خرگوش خطر داره.',
              'استخوون و غذای خیلی شور یا چرب: خطر خفگی، پاره شدن روده و مشکل گوارشی داره.',
            ],
          },
        ],
      },
      {
        title: 'اگه چیزی خورد',
        blocks: [
          { p: 'زنگ بزنید و این چهار تا رو دم دست داشته باشید:' },
          { list: ['چی خورده، با بسته‌بندیش', 'تقریباً چقدر', 'چند دقیقه یا چند ساعت پیش', 'وزن تقریبیش'] },
          { p: 'سرخود کاری نکنید که بالا بیاره. بعضی چیزها موقع برگشتن بیشتر آسیب می‌زنن.' },
        ],
      },
      {
        title: 'به جاش چی بدیم؟',
        blocks: [
          {
            p: 'یه تیکه مرغ آب‌پز، بی‌نمک و بی‌ادویه، تشویقی ساده‌ایه که هم به سگ می‌شه داد هم به گربه. فقط اگه رژیم درمانی داره یا مریضی زمینه‌ای، اول از دامپزشکش بپرسید.',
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
    title: 'کِی باید همین الان راه بیفتید؟',
    excerpt: 'نشونه‌هایی که تا فردا صبر نمی‌کنن، و کارهایی که تو راه می‌شه کرد.',
    search: { title: 'چه وقت باید همین حالا راه بیفتید', description: 'نشانه‌هایی که نباید تا فردا صبر کنند و کارهایی که در راه می‌شود کرد.' },
    photo: picture('photos/article-when-to-rush'),
    position: '50% 55%',
    photoAlt: 'سگ بیگل بی‌حالی که سرش را روی میز چوبی گذاشته است',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'نفس سخت، خونی که بند نمیاد، تشنج و بیهوشی صبر نداره.',
      'گربهٔ نری که زور می‌زنه ولی ادرارش نمیاد، اورژانسیه.',
      'اول زنگ بزنید، بعد راه بیفتید.',
    ],
    sections: [
      {
        title: 'تا فردا صبر نکنید',
        blocks: [
          {
            list: [
              'خون‌ریزی شدید، یا خونی که تو پنج دقیقه بند نیاد',
              'خفگی، نفس سخت، یا سرفه و عقی که قطع نمی‌شه',
              'خون از بینی، دهن یا مقعد، یا خون تو ادرار',
              'نتونه ادرار یا مدفوع کنه، یا موقعش معلومه که درد داره',
              'آسیب به چشم',
              'خوردن سم، ضدیخ، شکلات، زایلیتول یا مرگ موش، حتی اگه فقط شک دارید',
              'تشنج یا تلوتلو خوردن',
              'شکستگی، لنگیدن شدید، یا پایی که نمی‌تونه تکونش بده',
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
              'خون‌ریزی: یه پارچهٔ تمیز بذارید روش و یکسره فشار بدید.',
              'ضربه یا تصادف: روی پتو یا یه تختهٔ صاف جابه‌جاش کنید. حیوونی که درد داره ممکنه گاز بگیره، حتی اگه همیشه آروم بوده.',
              'گرمازدگی: ببریدش تو سایه و آب خنک شیر رو آروم بریزید روی بدنش. آب نباید بره تو دماغ و دهنش. اول خنکش کنید، بعد راه بیفتید.',
              'مسمومیت: بسته یا عکس چیزی که خورده رو با خودتون بیارید.',
            ],
          },
        ],
      },
      {
        title: 'بیرون از ساعت کاری',
        blocks: [
          {
            p: 'همین الان شمارهٔ یه مرکز شبانه‌روزی نزدیک خونه رو تو گوشیتون ذخیره کنید. وقتی آدم هول کرده، پیدا کردن شماره سخت‌تر از چیزیه که فکر می‌کنید.',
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
    title: 'روزهای آلودهٔ تهران با حیوون خونگی',
    excerpt: 'هوا که آلوده می‌شه، پیاده‌روی و پنجره و قفس پرنده رو چی کار کنیم.',
    search: { title: 'روزهای آلودهٔ تهران با حیوان خانگی', description: 'وقتی شاخص هوا بالاست، پیاده‌روی، پنجره و قفس پرنده هر کدام قاعدهٔ خودش را دارد.' },
    photo: picture('photos/article-polluted-days'),
    position: '50% 32%',
    photoAlt: 'برج میلاد در روزی با هوای غبارآلود تهران',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'بیرون رفتن در حد چند دقیقه، فقط برای دستشویی.',
      'پرنده رو اصلاً بیرون یا کنار پنجره نذارید.',
      'سرفه، خس‌خس یا بی‌حالی رو جدی بگیرید.',
    ],
    sections: [
      {
        title: 'سگ و گربه',
        blocks: [
          {
            list: [
              'پیاده‌روی طولانی و بازی پرتحرک رو بذارید برای یه روز بهتر و بیرون رفتن رو کوتاه کنید.',
              'پنجره‌ها رو ببندید. اگه دستگاه تصفیهٔ هوا دارید، بذاریدش تو اتاقی که حیوونتون بیشتر اون‌جاست.',
              'آب تازه همیشه دم دستش باشه.',
              'سرخ کردن، شمع، عود، سیگار و جاروبرقی هوای خونه رو بدتر می‌کنن. اون روز کمترشون کنید.',
            ],
          },
          {
            p: 'حیوون پیر، گربه‌ای که آسم داره، نژادهای پوزه‌کوتاه و اونی که قلب یا ریه‌ش مشکل داره زودتر اذیت می‌شن.',
          },
        ],
      },
      {
        title: 'پرنده',
        blocks: [
          {
            p: 'پرنده‌ها از بقیه به دود و ذره‌های معلق حساس‌ترن. روز آلوده قفس رو نذارید روی تراس یا لب پنجره، از آشپزخونه هم دور نگهش دارید. بخار ظرف نچسبی که زیادی داغ شده می‌تونه پرنده رو یه‌دفعه بکشه.',
          },
        ],
      },
      {
        title: 'اگه این‌ها رو دیدید، زنگ بزنید',
        blocks: [
          {
            list: ['سرفه یا عق زدن', 'نفس تند یا سخت، یا خس‌خس', 'چشم قرمز و اشکی، یا ترشح بینی', 'خستگی، گیجی یا کم شدن اشتها'],
          },
          { p: 'ماسک آدم رو روی صورتش نذارید. نفس کشیدنش رو سخت‌تر می‌کنه.' },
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
    title: 'گربهٔ پرشین، روزی ده دقیقه',
    excerpt: 'شونهٔ هر روز و پاک کردن اشکش؛ دو تا کاری که پرشین بدونشون به دردسر می‌افته.',
    search: { title: 'گربهٔ پرشین؛ ده دقیقه در روز', description: 'شانهٔ روزانه و پاک‌کردن اشک، دو کاری که پرشین بدون آن‌ها به دردسر می‌افتد.' },
    photo: picture('photos/article-persian-cat-care'),
    position: '50% 40%',
    photoAlt: 'گربهٔ پرشین نقره‌ای با چشم‌های زرد در دست‌های دامپزشک',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'هر روز شونه‌ش کنید. گرهٔ مو درد داره.',
      'گوشهٔ چشمش رو با پنبهٔ نم‌دار پاک کنید؛ برای هر چشم یه پنبهٔ جدا.',
      'اگه چشمش قرمز یا نیمه‌بسته‌ست یا ترشح غلیظ داره، بیاریدش ببینیمش.',
    ],
    sections: [
      {
        title: 'مو',
        blocks: [
          {
            p: 'موی پرشین بلند و پرزداره و خودش از پس تمیز کردنش برنمیاد. شونه رو از بچگی شروع کنید که عادت کنه. زیر بغل، پشت گوش و دور دم زودتر از همه گره می‌خوره.',
          },
          {
            list: [
              'اول با شونهٔ دندونه‌درشت، بعد دندونه‌ریز.',
              'زیاد طولش ندید و آخرش هم تشویقی بدید.',
              'گرهٔ سفت رو با قیچی نزنید. پوست زیرش نازکه و راحت بریده می‌شه. بیاریدش، خودمون بازش می‌کنیم.',
            ],
          },
        ],
      },
      {
        title: 'چشم و صورت',
        blocks: [
          {
            p: 'تو صورت‌های تخت، راه اشک معمولاً تنگه یا بسته‌ست. اشک از گوشهٔ چشم میاد پایین، مو رو رنگ می‌کنه و پوست رو خیس نگه می‌داره. هر روز اون‌جا رو با پنبه‌ای که با آب تمیز نم‌دار کردید پاک کنید و بعد خشکش کنید.',
          },
          { p: 'قطره یا مایع پاک‌کننده رو بدون نظر دامپزشک نزدیک چشمش نبرید.' },
        ],
      },
      {
        title: 'نفس و دندون',
        blocks: [
          {
            p: 'پوزهٔ کوتاه می‌تونه نفسش رو پرصدا و دندون‌هاش رو نامرتب کنه. اگه موقع خواب صدا می‌ده، زود خسته می‌شه یا غذا از دهنش می‌ریزه، تو چکاپ بعدی حتماً بهمون بگید.',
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
    title: 'از کجا بفهمیم پرنده مریضه؟',
    excerpt: 'پرنده مریضیش رو قایم می‌کنه. دم، صدا و وزنش زودتر از بقیه خبر می‌دن.',
    search: { title: 'پرنده کی مریض است', description: 'پرنده بیماری را پنهان می‌کند. دم، صدا و وزن زودتر از بقیه خبر می‌دهند.' },
    photo: picture('photos/article-bird-signs'),
    position: '50% 40%',
    photoAlt: 'سر مرغ عشق آبی از نزدیک',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'اگه با هر نفس دمش تکون می‌خوره، داره برای نفس کشیدن زحمت می‌کشه.',
      'اگه صداش عوض شد یا یه‌دفعه ساکت شد، جدی بگیرید.',
      'آشپزخونه جای قفس نیست.',
    ],
    sections: [
      {
        title: 'به چی نگاه کنیم؟',
        blocks: [
          {
            list: [
              'با نوک باز نفس می‌کشه، یا با هر نفس دمش تکون می‌خوره',
              'صدای تق‌تق یا خس‌خس می‌ده، یا زیاد عطسه می‌کنه',
              'صداش عوض شده یا کمتر می‌خونه',
              'پرهاش رو پف می‌کنه، بیشتر می‌خوابه یا کف قفس می‌شینه',
              'لاغر شده و جناغ سینه‌ش زیر انگشت تیزتر از قبله',
            ],
          },
          {
            p: 'هر کدوم از این‌ها تنهایی کافیه که همون روز زنگ بزنید. وقتی پرنده دیگه نمی‌تونه مریضیش رو قایم کنه، معمولاً وقت زیادی گذشته.',
          },
        ],
      },
      {
        title: 'نفسش رو بشمارید',
        blocks: [
          {
            p: 'از یکی دو متری، وقتی آروم روی میله نشسته، تکون سینه یا دمش رو ۱۵ ثانیه بشمارید و ضرب‌در چهار کنید. مرغ عشق وقتی آرومه معمولاً ۶۰ تا ۷۵ بار تو دقیقه نفس می‌کشه. برای این کار نگیریدش تو دست.',
          },
        ],
      },
      {
        title: 'جای قفس',
        blocks: [
          {
            list: [
              'دور از آشپزخونه، ظرف نچسب، اسپری، عطر و دود سیگار',
              'جایی که هواش جریان داره، ولی نه جلوی کولر یا پنجرهٔ باز',
              'میله‌ها با قطرهای مختلف، و کف قفسی که هر روز تمیز می‌شه',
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
