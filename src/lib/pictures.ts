import list from '@/assets/pictures.json';

/**
 * One picture as scripts/pictures.ts prepared it, light enough to pass to a client component.
 * `src` is an address without its ending: `-960.avif` for every width, or `.webp` for older browsers.
 */
export type PictureData = { src: string; width: number; height: number; widths: readonly number[]; tint?: string };

/** Folder and file name in src/assets. A name without a file fails the build. */
export type PictureName = keyof typeof list;

/** Only for server components and content: in a client component the whole list would travel with it. */
export const picture = (name: PictureName): PictureData => list[name];
