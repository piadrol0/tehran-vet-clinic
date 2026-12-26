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
    excerpt: 'چرا یه بار کافی نیست، نوبت آخرش کِیه و بعدش هر چند وقت یه بار باید تکرار بشه.',
    search: {
      title: 'واکسن توله‌سگ و بچه‌گربه در سال اول',
      description: 'واکسن توله‌سگ و بچه‌گربه از کِی شروع می‌شه، چرا یه بار کافی نیست و نوبت آخرش کِیه. ساده و کوتاه، با منبع.',
    },
    photo: picture('photos/article-first-year-vaccines'),
    position: '50% 14%',
    photoAlt: 'توله‌سگ پشمالوی طلایی که روی صندلی اتاق انتظار نشسته است',
    minutes: 4,
    checked: '2026-12-25',
    summary: [
      'از ۶ هفتگی به بعد شروع می‌شه.',
      'هر ۲ تا ۴ هفته تکرار می‌شه، تا ۱۶ هفتگی یا دیرتر.',
      'یه نوبت دیگه حدود ۶ ماهگی داره. بعد از اون به زندگی خودش بستگی داره.',
    ],
    sections: [
      {
        title: 'چرا یه بار کافی نیست؟',
        blocks: [
          {
            p: 'توله‌سگ و بچه‌گربه یه محافظت موقت از مامانشون می‌گیرن. این محافظت چند هفته مواظبشونه، ولی یه بدی هم داره: تا وقتی تو بدنشونه، ممکنه نذاره واکسن کار خودش رو بکنه. از بیرون هم معلوم نیست دقیقاً کِی تموم می‌شه. واسه همین واکسن رو چند بار می‌زنیم تا بالاخره یکیش به‌موقع برسه.',
          },
          {
            p: 'از همه مهم‌تر نوبت آخره. راهنمای سال ۲۰۲۴ انجمن جهانی دامپزشکی حیوانات کوچک (WSAVA) می‌گه این یکی باید تو ۱۶ هفتگی یا دیرتر باشه.',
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
              'هاری: تو کشورهایی که هنوز هاری هست، هم برای سگ جزو اصلی‌هاست هم برای گربه',
            ],
          },
          {
            p: 'بقیهٔ واکسن‌ها، مثلاً لپتوسپیروز، به زندگی خودش بستگی داره. گربه‌ای که پاش رو از خونه بیرون نمی‌ذاره با گربه‌ای که تو حیاط می‌چرخه، یه جور واکسن لازم ندارن.',
          },
        ],
      },
      {
        title: 'بعد از ۱۶ هفتگی',
        blocks: [
          {
            p: 'راهنمای جدید می‌گه نوبت بعدی رو به جای یه‌سالگی، حدود ۶ ماهگی بزنید. این‌جوری اگه نوبت‌های قبلی اثر نکرده باشه، زودتر جبران می‌شه. بعد از اون، اگه تو خطر خاصی نباشه، واکسن‌های اصلی معمولاً زودتر از هر سه سال تکرار نمی‌شه.',
          },
          {
            p: 'هاری حسابش جداست. اینکه کِی تکرار بشه رو قانون هر جا و نوع واکسن تعیین می‌کنه، پس تاریخش رو تو دفترچه‌ش نگه دارید. چکاپ سالانه هم سر جاشه؛ چه اون سال واکسن داشته باشه، چه نه.',
          },
        ],
      },
      {
        title: 'بعد از تزریق',
        blocks: [
          { p: 'روز اول اگه یه کم خواب‌آلود یا کم‌اشتها بود، نگران نشید؛ عادیه. ولی اگه این‌ها رو دیدید، همون موقع زنگ بزنید:' },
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
    excerpt: 'پیازداغ، کشمش، شکلات، آدامس. چیزهایی که برای ما بی‌آزارن و برای اون سمی.',
    search: {
      title: 'چه خوراکی‌هایی برای سگ و گربه سمیه؟',
      description: 'پیاز، کشمش، شکلات، آدامس بدون قند و چند تا چیز دیگه که باید از سگ و گربه دور بمونن، و اینکه اگه خورد چی کار کنید.',
    },
    photo: picture('photos/article-toxic-foods'),
    position: '50% 60%',
    photoAlt: 'گلدن رتریور جوانی که کنار پایهٔ میز دراز کشیده و به بالا نگاه می‌کند',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'پیاز و سیر، چه خام چه پخته چه پودر، برای سگ سمیه و برای گربه حتی بیشتر.',
      'انگور، کشمش و شکلات بهش ندید؛ حتی یه ذره.',
      'اگه خورد، بسته‌ش رو نگه دارید و قبل از هر کاری زنگ بزنید.',
    ],
    sections: [
      {
        title: 'یه نگاه به یخچال و کابینت',
        blocks: [
          {
            list: [
              'پیاز، سیر، تره و پیازچه: به گلبول‌های قرمزش آسیب می‌زنن. پخته و خشکشون هم فرقی نداره، پس پیازداغ و ادویهٔ آماده هم حسابه. گربه از سگ حساس‌تره.',
              'انگور و کشمش: ممکنه کلیه‌ش رو از کار بندازن. حواستون به آجیل، کیک و پلوی کشمشی هم باشه.',
              'شکلات، قهوه و چای: کافئین و هم‌خانواده‌هاش به قلب و اعصابش فشار میارن. شکلات هرچی تلخ‌تر باشه، خطرناک‌تره.',
              'زایلیتول: همون شیرین‌کننده‌ای که تو آدامس و خوراکی‌های بدون قنده. قند خونش رو یه‌دفعه می‌ندازه و به کبدش آسیب می‌زنه.',
              'مغز ماکادمیا: سگ بعدش پاهاش سست می‌شه، می‌لرزه و بالا میاره.',
              'خمیر خام و الکل: خمیر تو معده‌ش ور میاد و الکل درست می‌کنه.',
              'آووکادو: بیشتر از همه برای پرنده و خرگوش خطرناکه.',
              'استخوون و غذای خیلی شور یا چرب: استخوون می‌تونه تو گلوش گیر کنه یا روده‌ش رو پاره کنه. شور و چرب هم شکمش رو به هم می‌ریزه.',
            ],
          },
        ],
      },
      {
        title: 'اگه چیزی خورد',
        blocks: [
          { p: 'اول زنگ بزنید. این چهار تا رو هم دم دستتون داشته باشید:' },
          { list: ['چی خورده؛ بسته‌ش رو دور نندازید', 'حدوداً چقدر', 'چند دقیقه یا چند ساعت پیش', 'وزن تقریبیش'] },
          { p: 'سرخود کاری نکنید که بالا بیاره. بعضی چیزها موقع برگشتن بدتر آسیب می‌زنن.' },
        ],
      },
      {
        title: 'به جاش چی بدیم؟',
        blocks: [
          {
            p: 'یه تیکه مرغ آب‌پز، بی‌نمک و بی‌ادویه، هم برای سگ تشویقی خوبیه هم برای گربه. فقط اگه غذای رژیمی می‌خوره یا مریضی‌ای داره، اول از دامپزشکش بپرسید.',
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
    search: {
      title: 'کِی حال حیوون خونگی اورژانسیه؟',
      description: 'نفس سخت، خونی که بند نمیاد، تشنج یا مسمومیت؛ نشونه‌هایی که نباید تا فردا صبر کنن و کارهایی که تا رسیدن به دامپزشک می‌شه کرد.',
    },
    photo: picture('photos/article-when-to-rush'),
    position: '50% 55%',
    photoAlt: 'سگ بیگل بی‌حالی که سرش را روی میز چوبی گذاشته است',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'نفس سخت، خونی که بند نمیاد، تشنج و بیهوشی صبر نداره.',
      'گربهٔ نری که زور می‌زنه ولی ادرارش نمیاد، اورژانسیه.',
      'قبل از راه افتادن یه زنگ بزنید که بدونیم دارید میاید.',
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
              'نمی‌تونه ادرار یا مدفوع کنه، یا معلومه موقعش درد داره',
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
              'خون‌ریزی: یه پارچهٔ تمیز بذارید روش و یکسره فشار بدید. هی برندارید ببینید بند اومده یا نه.',
              'ضربه یا تصادف: روی پتو یا یه تختهٔ صاف جابه‌جاش کنید. حیوونی که درد داره ممکنه گاز بگیره، حتی اگه همیشه آروم بوده.',
              'گرمازدگی: ببریدش تو سایه و آب خنک شیر رو آروم بریزید روی بدنش. آب نباید بره تو دماغ و دهنش. اول خنکش کنید، بعد راه بیفتید.',
              'مسمومیت: بسته یا عکس چیزی که خورده رو با خودتون بیارید.',
            ],
          },
        ],
      },
      {
        title: 'نصفه‌شب یا روز تعطیل',
        blocks: [
          {
            p: 'ما شبانه‌روز هستیم، روزهای تعطیل هم. همین الان که همه‌چی آرومه، شماره‌مون رو تو گوشیتون ذخیره کنید. آدم وقتی هول می‌کنه، پیدا کردن یه شماره هم براش سخت می‌شه.',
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
    excerpt: 'هوا که آلوده می‌شه، با پیاده‌روی و پنجره و قفس پرنده چی کار کنیم؟',
    search: {
      title: 'هوای آلودهٔ تهران و حیوون خونگی',
      description: 'روزهایی که هوای تهران آلوده‌ست، سگ رو چقدر ببریم بیرون، پنجره رو باز بذاریم یا نه و قفس پرنده کجا باشه.',
    },
    photo: picture('photos/article-polluted-days'),
    position: '50% 32%',
    photoAlt: 'برج میلاد در روزی با هوای غبارآلود تهران',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'بیرون رفتن رو کوتاه کنید؛ در حد دستشویی.',
      'پرنده رو نه بیرون بذارید، نه کنار پنجره.',
      'سرفه، خس‌خس یا بی‌حالی رو جدی بگیرید.',
    ],
    sections: [
      {
        title: 'سگ و گربه',
        blocks: [
          {
            list: [
              'پیاده‌روی طولانی و بدوبدو رو بذارید برای یه روز بهتر. امروز زود برگردید خونه.',
              'پنجره‌ها رو ببندید. اگه دستگاه تصفیهٔ هوا دارید، بذاریدش تو اتاقی که بیشتر وقتش رو اون‌جاست.',
              'آب تازه همیشه دم دستش باشه.',
              'سرخ کردن، شمع، عود، سیگار و جاروبرقی هوای خونه رو هم بدتر می‌کنن. اگه می‌شه یه روز بی‌خیالشون بشید.',
            ],
          },
          {
            p: 'اگه حیوونتون پیره، آسم داره، پوزه‌ش کوتاهه یا قلب و ریه‌ش مشکل داره، بیشتر حواستون باشه؛ زودتر از بقیه اذیت می‌شه.',
          },
        ],
      },
      {
        title: 'پرنده',
        blocks: [
          {
            p: 'پرنده‌ها از همه به دود و گردوغبار هوا حساس‌ترن. روز آلوده قفس رو روی تراس یا لب پنجره نذارید و از آشپزخونه هم دور نگهش دارید. این یکی خیلی مهمه: بخار ظرف نچسبی که زیادی داغ شده، می‌تونه پرنده رو یه‌دفعه بکشه.',
          },
        ],
      },
      {
        title: 'اگه این‌ها رو دیدید، زنگ بزنید',
        blocks: [
          {
            list: ['سرفه یا عق زدن', 'نفس تند یا سخت، یا خس‌خس', 'چشم قرمز و اشکی، یا ترشح بینی', 'خستگی، گیجی یا کم شدن اشتها'],
          },
          { p: 'ماسک خودتون رو هم روی صورتش نذارید. نفس کشیدن رو براش سخت‌تر می‌کنه.' },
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
    excerpt: 'پرشین بدون شونهٔ هر روز و پاک کردن اشکش زود به دردسر می‌افته. خبر خوب اینه که وقت زیادی نمی‌بره.',
    search: {
      title: 'مراقبت از گربهٔ پرشین تو خونه',
      description: 'شونه کردن موی گربهٔ پرشین، پاک کردن اشکش و چیزهایی که باید حواستون بهشون باشه؛ روزی ده دقیقه.',
    },
    photo: picture('photos/article-persian-cat-care'),
    position: '50% 40%',
    photoAlt: 'گربهٔ پرشین نقره‌ای با چشم‌های زرد در دست‌های دامپزشک',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'هر روز شونه‌ش کنید. موی گره‌خورده پوستش رو می‌کشه و درد داره.',
      'گوشهٔ چشمش رو با پنبهٔ نم‌دار پاک کنید؛ برای هر چشم یه پنبهٔ جدا.',
      'اگه چشمش قرمز یا نیمه‌بسته‌ست یا ترشح غلیظ داره، بیاریدش ببینیمش.',
    ],
    sections: [
      {
        title: 'مو',
        blocks: [
          {
            p: 'موی پرشین اون‌قدر بلند و پرپشته که خودش از پسش برنمیاد. اگه از بچگی شونه‌ش کنید، عادت می‌کنه و حتی خوشش میاد. زیر بغل، پشت گوش و دور دمش زودتر از همه گره می‌خوره.',
          },
          {
            list: [
              'اول با شونهٔ دندونه‌درشت، بعد دندونه‌ریز.',
              'زیاد طولش ندید و آخرش هم یه تشویقی بهش بدید.',
              'گرهٔ سفت رو با قیچی نزنید. پوست زیرش نازکه و راحت بریده می‌شه. بیاریدش پیش یکی که بلده.',
            ],
          },
        ],
      },
      {
        title: 'چشم و صورت',
        blocks: [
          {
            p: 'صورت پرشین تخته و راه اشکش معمولاً تنگ یا بسته‌ست. واسه همین اشکش از گوشهٔ چشم سر می‌خوره پایین، موهاش رو رنگ می‌کنه و پوستش رو خیس نگه می‌داره. هر روز اون‌جا رو با پنبه و آب تمیز پاک کنید و بعد خشکش کنید.',
          },
          { p: 'قطره یا مایع پاک‌کننده رو بدون نظر دامپزشک نزدیک چشمش نبرید.' },
        ],
      },
      {
        title: 'نفس و دندون',
        blocks: [
          {
            p: 'پوزهٔ کوتاه ممکنه نفسش رو پرصدا کنه و دندون‌هاش هم جا نداشته باشن مرتب دربیان. اگه تو خواب خرخر می‌کنه، زود خسته می‌شه یا غذا از دهنش می‌ریزه، تو چکاپ بعدی حتماً بهمون بگید.',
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
    excerpt: 'پرنده مریضیش رو قایم می‌کنه، ولی دم و صدا و وزنش معمولاً لوش می‌دن.',
    search: {
      title: 'نشونه‌های مریضی پرنده',
      description: 'پرنده تا بتونه مریضیش رو قایم می‌کنه. به دم، صدا، پر و وزنش نگاه کنید؛ این‌ها زودتر از بقیه خبر می‌دن.',
    },
    photo: picture('photos/article-bird-signs'),
    position: '50% 40%',
    photoAlt: 'سر مرغ عشق آبی از نزدیک',
    minutes: 3,
    checked: '2026-12-25',
    summary: [
      'اگه با هر نفس دمش تکون می‌خوره، داره برای نفس کشیدن زحمت می‌کشه.',
      'اگه صداش عوض شد یا یه‌دفعه ساکت شد، جدی بگیریدش.',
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
            p: 'هر کدوم از این‌ها رو دیدید، همون روز زنگ بزنید. پرنده وقتی دیگه نتونه مریضیش رو قایم کنه، معمولاً مدت‌هاست که مریضه.',
          },
        ],
      },
      {
        title: 'نفسش رو بشمارید',
        blocks: [
          {
            p: 'وقتی آروم روی میله نشسته، از یکی دو متری نگاهش کنید و بشمارید سینه یا دمش تو ۱۵ ثانیه چند بار تکون می‌خوره. ضرب‌در چهار کنید، می‌شه نفسش تو یه دقیقه. مرغ عشق وقتی آرومه معمولاً ۶۰ تا ۷۵ بار نفس می‌کشه. لازم نیست بگیریدش تو دستتون.',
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
              'میله‌ها با کلفتی‌های مختلف، و کفی که هر روز تمیز می‌شه',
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
