import Link from "next/link";
import { Icon, type IconName } from "./icons";
import { contact, tel } from "@/lib/site";

export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="tile flex size-10 shrink-0 items-center justify-center text-brand-600">
      <Icon name={name} />
    </span>
  );
}

/** Card header row: icon tile · label */
export function CardLabel({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <IconTile name={icon} />
      <span className="whitespace-nowrap font-semibold text-ink">{label}</span>
    </div>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 font-medium text-brand-600 hover:text-brand-700">
      {children}
      <Icon name="arrowRight" className="size-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PageHero({ icon, title, intro }: { icon?: IconName; title: string; intro: string }) {
  return (
    <section className="hero-glow border-b border-brand-100/60">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-36">
        {icon && <IconTile name={icon} />}
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg">{intro}</p>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-lg leading-relaxed">{children}</div>;
}

export function Section({
  title,
  intro,
  children,
  id,
  brand,
}: {
  title?: string;
  intro?: string;
  children: React.ReactNode;
  id?: string;
  /** full-width band in the primary color, to break up the white */
  brand?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${brand ? "brand-band my-10 text-on-brand" : ""}`}>
      <div className={`mx-auto max-w-6xl px-6 ${brand ? "py-20" : "py-14"}`}>
        {title && <h2 className={`text-3xl font-semibold tracking-tight ${brand ? "text-on-brand" : "text-ink"}`}>{title}</h2>}
        {intro && <p className={`mt-3 max-w-2xl text-lg ${brand ? "text-on-brand/80" : ""}`}>{intro}</p>}
        {(title || intro) && <div className="mb-10" />}
        {children}
      </div>
    </section>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i} className="card flex gap-3 p-5 text-body">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
            <Icon name="check" className="size-4" />
          </span>
          <span className="text-ink/80">{i}</span>
        </li>
      ))}
    </ul>
  );
}

// CTA network art (viewBox 600×320): devices reach the tower over the air, the tower hands calls to the backbone.
const ANTENNA = { x: 470, y: 80 };
const links = [
  { d: "M170 240 Q300 110 470 80", dur: 2.6, reverse: false }, // caller → tower
  { d: "M290 70 Q380 30 470 80", dur: 2.2, reverse: true }, // tower → device
  { d: "M470 80 Q550 120 565 210", dur: 2.4, reverse: false }, // tower → device
  { d: "M470 250 Q530 290 600 282", dur: 1.8, reverse: false }, // tower → backbone
];
const nodes = [
  { x: 170, y: 240 },
  { x: 290, y: 70 },
  { x: 565, y: 210 },
];
const bars = [10, 22, 34, 18, 28, 14, 24];

export function ContactCta({ text }: { text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-6">
      <div className="card p-3" data-no-reveal>
        <div className="brand-band relative overflow-hidden rounded-[1.1rem] px-8 py-12 text-on-brand sm:px-12 sm:py-16">
          {/* Telecom network: tower broadcasting, calls travelling between devices, a live voice waveform */}
          <svg aria-hidden viewBox="0 0 600 320" preserveAspectRatio="xMaxYMid slice" className="absolute inset-y-0 right-0 h-full w-full overflow-visible opacity-40 sm:w-3/5 sm:opacity-100">
            <defs>
              <filter id="cta-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="cta-soft"><feGaussianBlur stdDeviation="30" /></filter>
            </defs>
            <g className="fill-on-brand stroke-on-brand">
              <circle cx={ANTENNA.x} cy={150} r={110} stroke="none" fillOpacity={0.12} filter="url(#cta-soft)" />

              {/* links: faint dashed route + a bright pulse travelling along it */}
              {links.map((l) => (
                <g key={l.d} fill="none" strokeLinecap="round">
                  <path d={l.d} strokeWidth={1.5} strokeOpacity={0.3} strokeDasharray="4 6" />
                  <path
                    d={l.d}
                    pathLength={1}
                    strokeWidth={3}
                    strokeOpacity={0}
                    filter="url(#cta-glow)"
                    className="anim-link"
                    style={{ animationDuration: `${l.dur}s`, animationDirection: l.reverse ? "reverse" : "normal" }}
                  />
                </g>
              ))}

              {/* cell tower */}
              <g fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.9}>
                <path d="M450 250 L466 104 M490 250 L474 104 M455 205 H485 M459 165 H481 M463 130 H477 M455 205 L481 165 L463 130 M485 205 L459 165 L477 130 M470 104 V86" />
                <path d="M440 250 H500" strokeWidth={3} />
              </g>
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={ANTENNA.x} cy={ANTENNA.y} r={80} fill="none" strokeWidth={1.5} className="anim-signal" style={{ animationDelay: `${i * 0.8}s` }} />
              ))}
              <circle cx={ANTENNA.x} cy={ANTENNA.y} r={6} stroke="none" filter="url(#cta-glow)" />

              {/* devices */}
              {nodes.map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r={14} stroke="none" fillOpacity={0.18} />
                  <circle cx={n.x} cy={n.y} r={12} fill="none" strokeWidth={1.5} className="anim-signal" style={{ animationDelay: `${i * 0.6}s` }} />
                  <circle cx={n.x} cy={n.y} r={5} stroke="none" />
                </g>
              ))}

              {/* voice waveform above the caller */}
              <g stroke="none" fillOpacity={0.85}>
                {bars.map((h, i) => (
                  <rect key={i} x={150 + i * 6} y={222 - h} width={3.5} height={h} rx={1.75} className="anim-bar [transform-box:fill-box]" style={{ animationDuration: "1.4s", animationDelay: `${-i * 0.17}s` }} />
                ))}
              </g>
            </g>
          </svg>

          <div className="relative max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{text}</h2>
            <p className="mt-4 text-on-brand/80">
              Talk to our team on{" "}
              <a href={tel(contact.phone)} className="font-medium text-on-brand underline-offset-4 hover:underline">{contact.phone}</a>{" "}
              or send us your requirements.
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 font-medium text-brand-600 shadow-lg shadow-brand-700/30 hover:bg-brand-50">
              Contact us <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
