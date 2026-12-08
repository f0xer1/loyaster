// Generated from lucide-static 1.89.0 (ISC licence, https://lucide.dev). Only the
// icons used by the app are included; each icon is a list of SVG shapes on a 24x24 grid.

export type IconShape =
  | { readonly tag: 'path'; readonly d: string }
  | {
      readonly tag: 'circle';
      readonly cx: string;
      readonly cy: string;
      readonly r: string;
      readonly fill?: string;
    }
  | {
      readonly tag: 'rect';
      readonly x: string;
      readonly y: string;
      readonly width: string;
      readonly height: string;
      readonly rx?: string;
      readonly ry?: string;
    }
  | {
      readonly tag: 'line';
      readonly x1: string;
      readonly y1: string;
      readonly x2: string;
      readonly y2: string;
    }
  | { readonly tag: 'polyline' | 'polygon'; readonly points: string }
  | {
      readonly tag: 'ellipse';
      readonly cx: string;
      readonly cy: string;
      readonly rx: string;
      readonly ry: string;
    };

const ICON_DATA = {
  home: [
    { tag: 'path', d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' },
    {
      tag: 'path',
      d: 'M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    },
  ],
  database: [
    { tag: 'ellipse', cx: '12', cy: '5', rx: '9', ry: '3' },
    { tag: 'path', d: 'M3 5v14a9 3 0 0 0 18 0V5' },
    { tag: 'path', d: 'M3 12a9 3 0 0 0 18 0' },
  ],
  users: [
    { tag: 'path', d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' },
    { tag: 'path', d: 'M16 3.128a4 4 0 0 1 0 7.744' },
    { tag: 'path', d: 'M22 21v-2a4 4 0 0 0-3-3.87' },
    { tag: 'circle', cx: '9', cy: '7', r: '4' },
  ],
  'file-input': [
    { tag: 'path', d: 'M14 2v5a1 1 0 0 0 1 1h5' },
    {
      tag: 'path',
      d: 'M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1',
    },
    { tag: 'path', d: 'M4 15h8' },
    { tag: 'path', d: 'm9 18 3-3-3-3' },
  ],
  building: [
    { tag: 'path', d: 'M10 12h4' },
    { tag: 'path', d: 'M10 8h4' },
    { tag: 'path', d: 'M14 21v-3a2 2 0 0 0-4 0v3' },
    { tag: 'path', d: 'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2' },
    { tag: 'path', d: 'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16' },
  ],
  target: [
    { tag: 'circle', cx: '12', cy: '12', r: '10' },
    { tag: 'circle', cx: '12', cy: '12', r: '6' },
    { tag: 'circle', cx: '12', cy: '12', r: '2' },
  ],
  key: [
    {
      tag: 'path',
      d: 'M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z',
    },
    { tag: 'circle', cx: '16.5', cy: '7.5', r: '.5', fill: 'currentColor' },
  ],
  more: [
    { tag: 'circle', cx: '12', cy: '12', r: '1' },
    { tag: 'circle', cx: '12', cy: '5', r: '1' },
    { tag: 'circle', cx: '12', cy: '19', r: '1' },
  ],
  search: [
    { tag: 'path', d: 'm21 21-4.34-4.34' },
    { tag: 'circle', cx: '11', cy: '11', r: '8' },
  ],
  close: [
    { tag: 'path', d: 'M18 6 6 18' },
    { tag: 'path', d: 'm6 6 12 12' },
  ],
  'chevron-left': [{ tag: 'path', d: 'm15 18-6-6 6-6' }],
  'chevron-right': [{ tag: 'path', d: 'm9 18 6-6-6-6' }],
  'chevron-down': [{ tag: 'path', d: 'm6 9 6 6 6-6' }],
  'arrow-up': [
    { tag: 'path', d: 'm5 12 7-7 7 7' },
    { tag: 'path', d: 'M12 19V5' },
  ],
  'arrow-down': [
    { tag: 'path', d: 'M12 5v14' },
    { tag: 'path', d: 'm19 12-7 7-7-7' },
  ],
  'arrow-up-down': [
    { tag: 'path', d: 'm21 16-4 4-4-4' },
    { tag: 'path', d: 'M17 20V4' },
    { tag: 'path', d: 'm3 8 4-4 4 4' },
    { tag: 'path', d: 'M7 4v16' },
  ],
  'arrow-right': [
    { tag: 'path', d: 'M5 12h14' },
    { tag: 'path', d: 'm12 5 7 7-7 7' },
  ],
  check: [{ tag: 'path', d: 'M20 6 9 17l-5-5' }],
  alert: [
    { tag: 'circle', cx: '12', cy: '12', r: '10' },
    { tag: 'line', x1: '12', y1: '8', x2: '12', y2: '12' },
    { tag: 'line', x1: '12', y1: '16', x2: '12.01', y2: '16' },
  ],
  paperclip: [
    {
      tag: 'path',
      d: 'm16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551',
    },
  ],
  ship: [
    { tag: 'path', d: 'M12 2v2' },
    { tag: 'path', d: 'M12 9.189V13' },
    { tag: 'path', d: 'M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6' },
    {
      tag: 'path',
      d: 'M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76',
    },
    {
      tag: 'path',
      d: 'M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
    },
  ],
  'shield-check': [
    {
      tag: 'path',
      d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    },
    { tag: 'path', d: 'm9 12 2 2 4-4' },
  ],
  'shield-user': [
    {
      tag: 'path',
      d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    },
    { tag: 'path', d: 'M6.376 18.91a6 6 0 0 1 11.249.003' },
    { tag: 'circle', cx: '12', cy: '11', r: '4' },
  ],
  property: [
    { tag: 'path', d: 'M12 10h.01' },
    { tag: 'path', d: 'M12 14h.01' },
    { tag: 'path', d: 'M12 6h.01' },
    { tag: 'path', d: 'M16 10h.01' },
    { tag: 'path', d: 'M16 14h.01' },
    { tag: 'path', d: 'M16 6h.01' },
    { tag: 'path', d: 'M8 10h.01' },
    { tag: 'path', d: 'M8 14h.01' },
    { tag: 'path', d: 'M8 6h.01' },
    { tag: 'path', d: 'M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3' },
    { tag: 'rect', x: '4', y: '2', width: '16', height: '20', rx: '2' },
  ],
  umbrella: [
    { tag: 'path', d: 'M12 13v7a2 2 0 0 0 4 0' },
    { tag: 'path', d: 'M12 2v2' },
    {
      tag: 'path',
      d: 'M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z',
    },
  ],
  'trend-up': [
    { tag: 'circle', cx: '12', cy: '12', r: '10' },
    { tag: 'path', d: 'm16 12-4-4-4 4' },
    { tag: 'path', d: 'M12 16V8' },
  ],
  'trend-down': [
    { tag: 'circle', cx: '12', cy: '12', r: '10' },
    { tag: 'path', d: 'M12 8v8' },
    { tag: 'path', d: 'm8 12 4 4 4-4' },
  ],
  rocket: [
    { tag: 'path', d: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5' },
    {
      tag: 'path',
      d: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09',
    },
    {
      tag: 'path',
      d: 'M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z',
    },
    { tag: 'path', d: 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05' },
  ],
  filter: [
    {
      tag: 'path',
      d: 'M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z',
    },
  ],
  layers: [
    {
      tag: 'path',
      d: 'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z',
    },
    { tag: 'path', d: 'M2 12.65 11.17 16.8a2 2 0 0 0 1.66 0L22 12.65' },
    { tag: 'path', d: 'M2 17.65 11.17 21.8a2 2 0 0 0 1.66 0L22 17.65' },
  ],
  plus: [
    { tag: 'path', d: 'M5 12h14' },
    { tag: 'path', d: 'M12 5v14' },
  ],
  pencil: [
    {
      tag: 'path',
      d: 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z',
    },
    { tag: 'path', d: 'm15 5 4 4' },
  ],
  eye: [
    {
      tag: 'path',
      d: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
    },
    { tag: 'circle', cx: '12', cy: '12', r: '3' },
  ],
  retry: [
    { tag: 'path', d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' },
    { tag: 'path', d: 'M3 3v5h5' },
  ],
} as const satisfies Record<string, readonly IconShape[]>;

export type IconName = keyof typeof ICON_DATA;

export const ICONS: Readonly<Record<IconName, readonly IconShape[]>> = ICON_DATA;
