import 'react';

/** Buttons that open and close a dialog by themselves. React hands these attributes on; its types do not list them yet. */
declare module 'react' {
  interface ButtonHTMLAttributes<T> {
    command?: 'show-modal' | 'close';
    commandfor?: string;
  }
}
