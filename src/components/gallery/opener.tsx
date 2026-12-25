'use client';

import { useState, type ReactNode } from 'react';
import type { GalleryItem } from '@/content/gallery';

const load = () => import('./viewer');

const tileBehind = (target: EventTarget) => (target as Element).closest<HTMLElement>('[data-tile]');

/** Opens the viewer on the tile that was chosen. The viewer's code is fetched when someone reaches for a tile. */
export function Opener({ pictures, children }: { pictures: GalleryItem[]; children: ReactNode }) {
  const [viewer, setViewer] = useState<{ View: Awaited<ReturnType<typeof load>>['Viewer']; start: number; turn: number }>();

  const open = async (start: number) => {
    const { Viewer } = await load();
    setViewer((before) => ({ View: Viewer, start, turn: (before?.turn ?? 0) + 1 }));
  };
  const prepare = ({ target }: { target: EventTarget }) => {
    if (tileBehind(target)) load().catch(() => {});
  };

  return (
    <>
      <div
        className="contents"
        onPointerOver={prepare}
        onFocus={prepare}
        onClick={({ target }) => {
          const tile = tileBehind(target);
          if (tile) open(Number(tile.dataset.tile));
        }}
      >
        {children}
      </div>
      {viewer && <viewer.View key={viewer.turn} pictures={pictures} start={viewer.start} />}
    </>
  );
}
