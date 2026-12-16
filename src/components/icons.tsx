// Rounded stroke icons (24px grid): soft corners, round caps/joins. Drawn in-house so we don't
// pull in an icon library for a handful of glyphs.

/** Rounded rectangle as a path segment. */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
/** Circle as a path segment. */
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const handset =
  "M6.6 3.5h2a1.2 1.2 0 0 1 1.1.8l1 3a1.2 1.2 0 0 1-.3 1.2L9 9.9a12.5 12.5 0 0 0 5.1 5.1l1.4-1.4a1.2 1.2 0 0 1 1.2-.3l3 1a1.2 1.2 0 0 1 .8 1.1v2a2 2 0 0 1-2.1 2A15.5 15.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1Z";

const paths = {
  globe: `${circle(12, 12, 9)}M3.5 12h17M12 3.2c2.3 2.4 3.5 5.3 3.5 8.8s-1.2 6.4-3.5 8.8c-2.3-2.4-3.5-5.3-3.5-8.8s1.2-6.4 3.5-8.8Z`,
  store:
    "M4.5 10.5V18a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7.5M3.6 8.6l1.3-3.4A1.8 1.8 0 0 1 6.6 4h10.8a1.8 1.8 0 0 1 1.7 1.2l1.3 3.4" +
    "M3.5 9a2.8 2.8 0 0 0 5.6 0 2.9 2.9 0 0 0 5.8 0 2.8 2.8 0 0 0 5.6 0M10 20v-3.5a2 2 0 0 1 4 0V20",
  phoneForward: `${handset}M16 3.5h4.5V8M20.5 3.5 15.5 8.5`,
  headset: `M4 14v-2a8 8 0 0 1 16 0v2${rr(3.5, 13, 4, 6, 2)}${rr(16.5, 13, 4, 6, 2)}M18.5 19v.5a2.5 2.5 0 0 1-2.5 2.5h-3`,
  server: `${rr(3.5, 3.5, 17, 7, 2.5)}${rr(3.5, 13.5, 17, 7, 2.5)}M7.5 7h.01M7.5 17h.01`,
  building:
    "M4.5 20.5V6.3a2 2 0 0 1 1.4-1.9l5.4-1.6a1 1 0 0 1 1.2 1v16.7M12.5 9h4.5a2 2 0 0 1 2 2v9.5M3 20.5h18M8.5 8h.01M8.5 12h.01M8.5 16h.01M15.5 13h.01M15.5 17h.01",
  phone: handset,
  mail: `${rr(3, 5, 18, 14, 3)}M3.6 7.4l7.3 5.1a2 2 0 0 0 2.2 0l7.3-5.1`,
  pin: `M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11Z${circle(12, 10, 2.5)}`,
  arrowRight: "M5 12h14m-5.5-5.5L19 12l-5.5 5.5",
  document: "M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8l-5-5Zm0 0v5h5M9 14.5l2 2 4-4",
  check: "m5 12.5 4.5 4.5L19 7.5",
  clock: `${circle(12, 12, 9)}M12 7.5V12l3 2`,
  chart: "M4 4.5V17a2.5 2.5 0 0 0 2.5 2.5H20M9 15.5v-3M13.5 15.5V8M18 15.5v-5",
  shield: "M12 3.2 6.2 5.4A1.8 1.8 0 0 0 5 7.1V12c0 4.3 2.9 7.5 7 9 4.1-1.5 7-4.7 7-9V7.1a1.8 1.8 0 0 0-1.2-1.7L12 3.2Zm-3 9 2 2 4-4",
  route: `${circle(6, 18.5, 2)}${circle(18, 5.5, 2)}M8 18.5h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16`,
  wallet: `${rr(3, 6.5, 18, 13.5, 3)}M17 6.5V5a1.5 1.5 0 0 0-1.9-1.4L5.5 6.3M21 11h-3.5a2 2 0 0 0 0 4H21`,
  monitor: `${rr(3, 4, 18, 12.5, 2.5)}M12 16.5V20M8.5 20h7`,
  mobile: `${rr(6.5, 2.5, 11, 19, 2.5)}M11 18.5h2`,
  mic: `${rr(9, 3, 6, 11, 3)}M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3`,
  keypad: [5.5, 12, 18.5].flatMap((y) => [5.5, 12, 18.5].map((x) => circle(x, y, 0.8))).join(""),
  pause: "M9 6v12M15 6v12",
  transfer: "M4 8.5h15.5L16 5M20 15.5H4.5L8 19",
  hangUp: "M3 14c0-5.5 18-5.5 18 0v1.6a1.5 1.5 0 0 1-1.8 1.5l-2.5-.5a1.5 1.5 0 0 1-1.2-1.5v-1.8c-2.3-.7-4.7-.7-7 0v1.8a1.5 1.5 0 0 1-1.2 1.5l-2.5.5A1.5 1.5 0 0 1 3 15.6Z",
  users: `${circle(9, 8, 3.5)}M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a5.5 5.5 0 0 0-3.5-5.1`,
};

export type IconName = keyof typeof paths;

/** Icon for use inside an SVG drawing, centred on x/y. Set the color with a stroke-* class. */
export function Glyph({ name, x, y, size, className }: { name: IconName; x: number; y: number; size: number; className: string }) {
  const s = size / 24;
  return (
    <path d={paths[name]} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} />
  );
}

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
