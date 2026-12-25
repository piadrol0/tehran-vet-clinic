const faDigits = '۰۱۲۳۴۵۶۷۸۹';
const arDigits = '٠١٢٣٤٥٦٧٨٩';

/** 38.1 → ۳۸٫۱ */
export const toFa = (value: string | number) =>
  String(value)
    .replace(/(\d)\.(\d)/g, '$1٫$2')
    .replace(/\d/g, (digit) => faDigits[Number(digit)]!);

/** Accepts Persian and Arabic digits typed on any keyboard. */
export const toLatinDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(faDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(arDigits.indexOf(digit)));

/** [38.1, 39.2] → «۳۸٫۱ تا ۳۹٫۲» */
export const rangeFa = (value: number | readonly [number, number]) =>
  typeof value === 'number' ? toFa(value) : `${toFa(value[0])} تا ${toFa(value[1])}`;
