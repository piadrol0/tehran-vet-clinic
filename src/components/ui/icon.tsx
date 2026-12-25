import type { SVGProps } from 'react';

/** One set, one stroke. Directional icons are already drawn for right-to-left. */
const shapes = {
  arrow: 'M17 17 7 7M7 15.5V7h8.5',
  back: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'm14 7-5 5 5 5',
  menu: 'M4 8h16M4 16h11',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  phone:
    'M9.2 4.8 7.6 3.9a1.7 1.7 0 0 0-2 .3L4.4 5.4c-.6.6-.8 1.5-.6 2.4 1.1 6 6.4 11.3 12.4 12.4.9.2 1.8 0 2.4-.6l1.2-1.2a1.7 1.7 0 0 0 .3-2l-.9-1.6a1.7 1.7 0 0 0-2-.8l-2 .7a1.4 1.4 0 0 1-1.5-.4L10 11a1.4 1.4 0 0 1-.4-1.5l.7-2a1.7 1.7 0 0 0-1.1-2.7Z',
  mail: 'M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5ZM4.6 7.5 12 12.8l7.4-5.3',
  pin: 'M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0c0 5.6-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2',
  calendar: 'M7.5 3.5v3M16.5 3.5v3M4 10h16M6.5 5h11A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5Z',
  copy: 'M9 9.5A1.5 1.5 0 0 1 10.5 8h7A1.5 1.5 0 0 1 19 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 9 18.5ZM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-7A1.5 1.5 0 0 0 5 5.5v9A1.5 1.5 0 0 0 6.5 16H9',
  share: 'M12 14.5V4M8 7.5 12 3.5l4 4M5 12.5v5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-5',
  chat: 'M12 4a8 8 0 0 0-6.9 12.1L4 20l4-1a8 8 0 1 0 4-15Z',
  alert: 'M12 8v4.5M12 16h.01M10.3 4.5 3.5 16.3A2 2 0 0 0 5.2 19.3h13.6a2 2 0 0 0 1.7-3L13.7 4.5a2 2 0 0 0-3.4 0Z',
  thermometer: 'M14 13.5V5.5a2.5 2.5 0 0 0-5 0v8a4.5 4.5 0 1 0 5 0ZM11.5 9v7.5',
  pulse: 'M3 12.5h4l2-6 4 11.5 2.5-7 1.5 1.5h4',
  breath: 'M4 9h9.5a2.5 2.5 0 1 0-2.4-3.2M4 13h13.5a2.5 2.5 0 1 1-2.4 3.2M4 17h6.5a2 2 0 1 1-1.9 2.6',
  apart: 'M12 4v16M4 14.5h5M15 14.5h5M4 9v9.5M9 14.5v4M20 9v9.5M15 14.5v4',
  together: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19a5.5 5.5 0 0 1 11 0M15.6 5.4a3 3 0 0 1 0 5.2M17 13.9a5.5 5.5 0 0 1 3.5 5.1',
  wheelchair: 'M10.5 5h.01M10.5 8.5v6h4.8l2.2 4.5M10.5 11h4M8 11.9a4.6 4.6 0 1 0 6.1 6.2',
  expand: 'M9 4.5H4.5V9M15 19.5h4.5V15M4.5 4.5 10 10M19.5 19.5 14 14',
  external: 'M10 5.5H7A2.5 2.5 0 0 0 4.5 8v9A2.5 2.5 0 0 0 7 19.5h9a2.5 2.5 0 0 0 2.5-2.5v-3M13.5 4.5h6v6M19.5 4.5 11 13',
} as const;

export type IconName = keyof typeof shapes;

type Props = Omit<SVGProps<SVGSVGElement>, 'name'> & { name: IconName; size?: number };

export function Icon({ name, size = 20, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={shapes[name]} />
    </svg>
  );
}
