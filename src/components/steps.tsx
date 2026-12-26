import { Fold } from '@/components/ui/fold';
import { toFa } from '@/lib/fa';

/** What a first visit looks like, in order. */
const visit = [
  { title: 'نوبت می‌گیرید', text: 'از همین سایت یا با تلفن، هر کدوم راحت‌ترید. ساعتش رو با هم جور می‌کنیم.' },
  { title: 'با هم آشنا می‌شیم', text: 'چند دقیقه کاری به کارش نداریم تا به اتاق و صدای ما عادت کنه. شما هم بگید چی نگرانتون کرده.' },
  { title: 'معاینه‌ش می‌کنیم', text: 'از نوک دماغ تا سر دم، پیش خودتون. هر جا چیزی دیدیم، همون‌جا توضیح می‌دیم.' },
  { title: 'برمی‌گردید خونه', text: 'می‌دونید چی شده، چه دارویی بهش بدید و کِی دوباره بیاید. چیزی یادتون رفت؟ یه زنگ بزنید.' },
];

/** The titles alone tell the whole visit; each opens to a sentence or two. */
export const Steps = () => (
  <ol className="space-y-2">
    {visit.map(({ title, text }, index) => (
      <li key={title}>
        <Fold open={!index} heading="h3" title={title} mark={<span className="row-mark row-number">{toFa(index + 1)}</span>}>
          <p>{text}</p>
        </Fold>
      </li>
    ))}
  </ol>
);
