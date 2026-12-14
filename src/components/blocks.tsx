import Link from "next/link";
import { Icon, type IconName } from "./icons";
import { contact, registrations, tel } from "@/lib/site";

export function IconTile({ name }: { name: IconName }) {
  return (
    <span className="tile flex size-10 shrink-0 rounded-full! items-center justify-center text-brand-600">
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
  art,
}: {
  title?: string;
  intro?: string;
  children: React.ReactNode;
  id?: string;
  /** full-width band in the primary color, to break up the white */
  brand?: boolean;
  /** decorative background layer (e.g. <SignalWaves>), drawn behind the content */
  art?: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${brand ? "brand-band my-10 text-on-brand" : ""} ${art ? "relative overflow-hidden" : ""}`}>
      {art}
      <div className={`relative mx-auto max-w-6xl px-6 ${brand ? "py-20" : "py-14"}`}>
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

/** Sine wave as repeated quadratic curves (half-period 100) up to x = `to`, so it can scroll seamlessly by 200. */
const wave = (amp: number, to: number) =>
  `M-400 0 Q-350 ${-amp} -300 0` + Array.from({ length: (to + 200) / 100 + 1 }, (_, i) => ` T${-200 + i * 100} 0`).join("");

/**
 * Brand-band background art: frosted signal waves flowing sideways + broadcast rings.
 * Geometry is in viewBox units; `id` keeps the blur filter ids unique per instance.
 */
export function SignalWaves({
  id,
  className,
  width = 600,
  height = 320,
  y = 190,
  tilt = -30,
  rings = [510, 70],
  preserve = "xMaxYMid slice",
  minimal,
}: {
  id: string;
  className: string;
  width?: number;
  height?: number;
  /** baseline of the waves */
  y?: number;
  /** wave angle in degrees */
  tilt?: number;
  /** broadcast ring centre */
  rings?: [number, number];
  preserve?: string;
  /** just two thin, faint lines drifting slowly: no blur ribbons, no rings */
  minimal?: boolean;
}) {
  const to = width + 500;
  if (minimal)
    return (
      <svg aria-hidden viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={preserve} className={className}>
        <g transform={`translate(0 ${y}) rotate(${tilt} ${width / 2} 0)`} fill="none" strokeLinecap="round" className="stroke-on-brand">
          <g className="anim-wave [animation-duration:16s]"><path d={wave(40, to)} strokeWidth={1.5} strokeOpacity={0.25} /></g>
          <g className="anim-wave [animation-duration:24s]" transform="translate(0 40)"><path d={wave(28, to)} strokeWidth={1.5} strokeOpacity={0.15} /></g>
        </g>
      </svg>
    );
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={preserve} className={className}>
      <defs>
        <filter id={`${id}-soft`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
        <filter id={`${id}-glass`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2" /></filter>
      </defs>
      <g transform={`translate(0 ${y}) rotate(${tilt} ${width / 2} 0)`} fill="none" strokeLinecap="round" className="stroke-on-brand">
        <g className="anim-wave [animation-duration:9s]"><path d={wave(70, to)} strokeWidth={46} strokeOpacity={0.16} filter={`url(#${id}-soft)`} /></g>
        <g className="anim-wave [animation-duration:6s]"><path d={wave(50, to)} strokeWidth={14} strokeOpacity={0.35} filter={`url(#${id}-glass)`} /></g>
        <g className="anim-wave [animation-duration:4s]"><path d={wave(34, to)} strokeWidth={2.5} strokeOpacity={0.9} /></g>
      </g>
      <g className="fill-on-brand stroke-on-brand" fill="none">
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={rings[0]} cy={rings[1]} r={90} strokeWidth={2} fill="none" className="anim-signal" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}
        <circle cx={rings[0]} cy={rings[1]} r={7} stroke="none" />
      </g>
    </svg>
  );
}

export function ContactCta({ text }: { text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-6">
      <div className="card p-3" data-no-reveal>
        <div className="brand-band relative overflow-hidden rounded-[1.1rem] px-8 py-12 text-on-brand sm:px-12 sm:py-16">
          {/* Signal waves + broadcast rings: voice traffic on the move */}
          <SignalWaves id="cta" className="absolute inset-y-0 right-0 h-full w-full overflow-visible opacity-40 sm:w-3/5 sm:opacity-100" />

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

/** FCC registrations grid (public records). The middle card is tinted, like a highlighted plan. */
export function Compliance() {
  return (
    <Section
      title="Licensed and FCC registered"
      intro="LinkGlob LLC is a registered U.S. voice service provider. Every number below can be checked in the FCC's public records."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {registrations.map((r, i) => (
          <div key={r.short} className={`card p-7 ${i === 1 ? "bg-none! bg-brand-50" : ""}`}>
            <span className={`flex size-12 items-center justify-center rounded-full text-brand-600 ${i === 1 ? "bg-brand-100" : "bg-brand-50"}`}>
              <Icon name={r.icon} className="size-6" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{r.title}</h3>
            <p className="mt-1 font-mono text-sm font-medium text-brand-600">
              {r.short} {r.value}
            </p>
            <p className="mt-3">{r.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
