import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Photo } from './photo';

/** A photograph cut to the folder silhouette. Children sit over the picture. */
export const FolderPhoto = ({ className, children, ...photo }: ComponentProps<typeof Photo> & { children?: ReactNode }) => (
  <div className={cx('folder-box', className)}>
    <div className="folder">
      <div className="absolute inset-0">
        <Photo {...photo} />
      </div>
      {children}
    </div>
  </div>
);
