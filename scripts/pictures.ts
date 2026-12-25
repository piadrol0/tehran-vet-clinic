/**
 * Prepares every picture in src/assets for the web: AVIF in several widths, and one WebP for older browsers.
 * The files go to public/img, the list of them to src/assets/pictures.json.
 *
 * It runs before `npm run dev` and `npm run build` and only does what is missing or has changed. File names
 * carry a fingerprint of the original, so browsers may keep them for good. Commit what it writes.
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';

const source = 'src/assets';
const output = 'public/img';
const listFile = join(source, 'pictures.json');

/**
 * Per folder: widths in pixels, the width that older browsers get, and the quality of the AVIF files.
 * A new width adds files; a new quality makes the whole folder again.
 */
const folders = {
  animals: { widths: [480, 640, 800, 960, 1280, 1800], fallback: 960, quality: 50 },
  covers: { widths: [360, 540, 720, 960], fallback: 720, quality: 47 },
  faces: { widths: [96, 128, 192], fallback: 192, quality: 50 },
  photos: { widths: [360, 540, 720, 960, 1280, 1600, 1800], fallback: 960, quality: 47 },
};

type Picture = { src: string; width: number; height: number; widths: number[]; tint?: string };

const read = (file: string) => readFile(file, 'utf8').catch(() => '');
const hex = (...rgb: number[]) => `#${rgb.map((value) => value.toString(16).padStart(2, '0')).join('')}`;

/** Nothing is enlarged, and a width just below the original's gives way to the original's own. */
const usable = (widths: number[], original: number) => [
  ...widths.filter((width) => width < original * 0.92),
  ...(widths.at(-1)! < original * 0.92 ? [] : [original]),
];

/** Three colours from top to bottom, shown until the picture arrives. */
const tintOf = (rgb: Buffer) => [0, 3, 6].map((at) => hex(rgb[at]!, rgb[at + 1]!, rgb[at + 2]!)).join();

const known: Record<string, Picture> = JSON.parse((await read(listFile)) || '{}');
const existing = new Set(await readdir(output).catch(() => []));
const pictures: Record<string, Picture> = {};
const wanted = new Set<string>();
const jobs: (() => Promise<unknown>)[] = [];

for (const [folder, { widths, fallback, quality }] of Object.entries(folders)) {
  const formats = { avif: { quality, effort: 4 }, webp: { quality: 72, effort: 6 } };
  const files = await readdir(join(source, folder));
  for (const file of files.filter((name) => /\.(avif|jpe?g|png|webp)$/i.test(name)).sort()) {
    const key = `${folder}/${basename(file, extname(file))}`;
    if (pictures[key]) throw new Error(`There are two originals called ${key} in ${source}. Delete the one you no longer need.`);
    const original = await readFile(join(source, folder, file));
    const fingerprint = createHash('sha256').update(JSON.stringify([formats, fallback])).update(original).digest('hex').slice(0, 8);
    const src = `/img/${key.replace('/', '-')}-${fingerprint}`;

    let picture = known[key];
    if (picture?.src !== src) {
      const { default: sharp } = await import('sharp');
      const { width, height, hasAlpha } = await sharp(original).metadata();
      picture = { src, width, height, widths: [] };
      if (!hasAlpha) picture.tint = tintOf(await sharp(original).resize(1, 3, { fit: 'fill' }).raw().toBuffer());
    }
    picture = { ...picture, widths: usable(widths, picture.width) };
    pictures[key] = picture;

    const make = (name: string, width: number) => {
      wanted.add(name);
      if (existing.has(name)) return;
      jobs.push(async () => {
        const { default: sharp } = await import('sharp');
        const image = sharp(original).resize({ width, withoutEnlargement: true });
        await (name.endsWith('.avif') ? image.avif(formats.avif) : image.webp(formats.webp)).toFile(join(output, name));
      });
    };
    for (const width of picture.widths) make(`${basename(src)}-${width}.avif`, width);
    make(`${basename(src)}.webp`, fallback);
  }
}

const made = jobs.length;
await mkdir(output, { recursive: true });
// The encoder uses several cores by itself, so a few pictures at a time keep the machine busy but usable.
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  }),
);

const outdated = [...existing].filter((name) => !wanted.has(name));
for (const name of outdated) await rm(join(output, name));

const list = `${JSON.stringify(pictures, null, 2).replace(/\[[\d,\s]+\]/g, (widths) => widths.replace(/\s+/g, ' ').replace(/\[ | \]/g, (edge) => edge.trim()))}\n`;
if (list !== (await read(listFile))) await writeFile(listFile, list);
if (made || outdated.length) console.log(`Pictures: ${made} made, ${outdated.length} outdated removed.`);
