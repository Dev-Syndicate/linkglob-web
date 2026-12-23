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

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 font-medium text-brand-600 hover:text-brand-700">
      {children}
      <Icon name="arrowRight" className="size-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

type Cta = { label: string; href: string };

export function HeroButtons({ primary, secondary }: { primary: Cta; secondary: Cta }) {
  return (
    <div className="mt-9 flex flex-wrap gap-4">
      <Link href={primary.href} className="rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">
        {primary.label}
      </Link>
      <Link href={secondary.href} className="rounded-full bg-surface px-6 py-3 font-medium text-ink shadow-sm hover:bg-brand-50">
        {secondary.label}
      </Link>
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  intro,
  primary,
  secondary,
  visual,
  wideVisual,
}: {
  title: string;
  subtitle?: string;
  /** one string per paragraph */
  intro: string[];
  primary?: Cta;
  secondary?: Cta;
  /** decorative artwork: beside the text on desktop, below it on smaller screens */
  visual: React.ReactNode;
  /** larger artwork slot that takes up more of the space beside the text */
  wideVisual?: boolean;
}) {
  return (
    <section className="hero-glow border-b border-brand-100/60">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-12 px-6 pb-20 pt-36 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-3xl text-xl font-medium text-brand-600 sm:text-2xl">{subtitle}</p>}
          <div className="mt-5 max-w-2xl space-y-4 text-lg">
            {intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          {primary && secondary && <HeroButtons primary={primary} secondary={secondary} />}
        </div>
        <div className={`mx-auto w-full shrink-0 lg:mx-0 ${wideVisual ? "max-w-xl lg:w-[30rem] xl:w-[38rem] 2xl:w-[46rem]" : "max-w-md lg:w-[27rem] xl:w-[30rem]"}`}>{visual}</div>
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
  wide,
  art,
}: {
  title?: string;
  intro?: string;
  children: React.ReactNode;
  id?: string;
  /** full-width band in the primary color, to break up the white */
  brand?: boolean;
  /** use the side space on large screens */
  wide?: boolean;
  /** decorative background layer (e.g. <SignalWaves>), drawn behind the content */
  art?: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${brand ? "brand-band my-10 text-on-brand" : ""} ${art ? "relative overflow-hidden" : ""}`}>
      {art}
      <div className={`relative mx-auto px-6 ${wide ? "max-w-[110rem] xl:px-12" : "max-w-[90rem]"} ${brand ? "py-20" : "py-14"}`}>
        {title && <h2 className={`text-3xl font-semibold tracking-tight ${brand ? "text-on-brand" : "text-ink"}`}>{title}</h2>}
        {intro && <p className={`mt-3 max-w-2xl text-lg ${brand ? "text-on-brand" : ""}`}>{intro}</p>}
        {(title || intro) && <div className="mb-10" />}
        {children}
      </div>
    </section>
  );
}

/** Grid and item classes by item count, so no row ends in a gap (five = 3 + 2 on desktop, last one full width on tablet). */
const gridCols: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-6",
  6: "sm:grid-cols-2 lg:grid-cols-3",
};
const cell = (count: number) => (count === 5 ? "sm:last:col-span-2 lg:col-span-2 lg:nth-[n+4]:col-span-3" : "");

export type CardItem = { icon: IconName; title: string; text: string };

/** Grid of icon · heading · text cards, for 2 to 6 items */
export function CardGrid({ items }: { items: CardItem[] }) {
  return (
    <ul className={`grid gap-6 ${gridCols[items.length]}`}>
      {items.map((i) => (
        <li key={i.title} className={`card p-6 text-body ${cell(items.length)}`}>
          <IconTile name={i.icon} />
          <h3 className="mt-5 text-lg font-semibold text-ink">{i.title}</h3>
          <p className="mt-2">{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Standard vs Premium (home and wholesale): two contrasting panels for the difference, one row for what both share. */
export function RouteComparison() {
  const shared = [
    { icon: "phone", title: "CLI options", text: "CLI-enabled routes where available and permitted." },
    { icon: "wallet", title: "Pricing per destination", text: "Quoted on your destinations and traffic profile." },
    { icon: "check", title: "Test before you launch", text: "Testing is recommended before production deployment." },
  ] as const;
  return (
    <div className="card p-3">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-[1.1rem] bg-brand-50 p-7 sm:p-9">
          <IconTile name="globe" />
          <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">Standard Routes</h3>
          <p className="mt-3 text-lg">Designed for customers prioritizing competitive pricing and supported destination coverage.</p>
        </div>
        <div className="brand-band rounded-[1.1rem] p-7 text-on-brand sm:p-9">
          <IconTile name="shield" />
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">Premium Routes</h3>
          <p className="mt-3 text-lg">Designed for customers seeking enhanced route characteristics, subject to destination availability and testing.</p>
        </div>
      </div>
      <div className="p-5 pt-8 sm:p-8">
        <h3 className="font-semibold text-ink">With both route types</h3>
        <ul className="mt-5 grid gap-6 md:grid-cols-3">
          {shared.map((s) => (
            <li key={s.title} className="flex gap-4">
              <IconTile name={s.icon} />
              <div>
                <p className="font-medium text-ink">{s.title}</p>
                <p className="mt-1 text-sm">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Numbered step cards, for 3 or 4 steps */
export function StepCards({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className={`grid gap-6 ${gridCols[steps.length]}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="card p-6 text-body">
          <span className="flex size-10 items-center justify-center rounded-full bg-brand-600 font-semibold text-on-brand shadow-lg shadow-brand-600/25">{i + 1}</span>
          <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
          <p className="mt-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** FAQ section with matching structured data for search engines */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <Section title="Frequently Asked Questions">
      <div className="grid items-start gap-4 lg:grid-cols-2">
        {items.map((f) => (
          <details key={f.q} className="card group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
              {f.q}
              <span aria-hidden className="text-xl text-brand-600 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Section>
  );
}

/** Checklist section: heading panel beside one list, so any number of items fits without gaps */
export function FeatureList({ icon, title, intro, cta, items }: { icon: IconName; title: string; intro?: string; cta: Cta; items: string[] }) {
  return (
    <Section>
      <div className="card grid gap-3 p-3 lg:grid-cols-[2fr_3fr]">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[1.1rem] bg-brand-50 p-7 sm:p-9">
          {/* oversized line drawing of the panel's icon, cut off by the corner */}
          <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 text-brand-200/60">
            <Icon name={icon} className="size-44 stroke-[0.75] lg:size-60" />
          </span>
          <IconTile name={icon} />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">{title}</h2>
            {intro && <p className="mt-3 text-lg">{intro}</p>}
            <Link href={cta.href} className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">
              {cta.label}
            </Link>
          </div>
        </div>
        <ul className="divide-y divide-line px-5 py-2 sm:px-8">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-4 py-4 text-lg text-ink">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-on-brand">
                <Icon name="check" className="size-4" />
              </span>
              {i}
            </li>
          ))}
        </ul>
      </div>
    </Section>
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

export function ContactCta({ title, text, cta, href = "/contact" }: { title: string; text: string[]; cta: string; href?: string }) {
  return (
    <section className="mx-auto max-w-[90rem] px-6 pb-20 pt-6">
      <div className="card p-3" data-no-reveal>
        <div className="brand-band relative overflow-hidden rounded-[1.1rem] px-8 py-12 text-on-brand sm:px-12 sm:py-16">
          {/* Signal waves + broadcast rings: voice traffic on the move */}
          <SignalWaves id="cta" className="absolute inset-y-0 right-0 h-full w-full overflow-visible opacity-40 sm:w-3/5 sm:opacity-100" />

          <div className="relative max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
            <div className="mt-4 space-y-3 text-on-brand">
              {text.map((p) => <p key={p}>{p}</p>)}
              <p>
                Call: <a href={tel(contact.phone)} className="font-medium text-on-brand underline-offset-4 hover:underline">{contact.phone}</a>
                <br />
                Email: <a href={`mailto:${contact.sales}`} className="font-medium text-on-brand underline-offset-4 hover:underline">{contact.sales}</a>
              </p>
            </div>
            <Link href={href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 font-medium text-brand-600 shadow-lg shadow-brand-700/30 hover:bg-brand-50">
              {cta} <Icon name="arrowRight" className="size-4" />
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
      title="FCC Registrations & Regulatory Information"
      intro="LinkGlob LLC maintains regulatory registrations and filings relevant to its telecommunications operations in the United States. The following identifiers are provided for reference and verification through official FCC records."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {registrations.map((r, i) => (
          <div key={r.short} className={`card p-7 ${i === 1 ? "bg-none! bg-brand-50" : ""}`}>
            <span className={`flex size-12 items-center justify-center rounded-full text-brand-600 ${i === 1 ? "bg-brand-100" : "bg-brand-50"}`}>
              <Icon name={r.icon} className="size-6" />
            </span>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{r.title}</h3>
            <p className="mt-2 font-mono text-lg font-medium text-brand-600">{r.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-8">
        For regulatory or compliance enquiries, please{" "}
        <Link href="/contact" className="text-brand-600 hover:underline">contact our team</Link>.
      </p>
    </Section>
  );
}

/** Company name, office address, phone and sales email (legal pages) */
export function OfficeDetails() {
  return (
    <address className="not-italic">
      <span className="font-medium text-ink">{contact.company}</span>
      {[...contact.address, "United States"].map((l) => <span key={l} className="block">{l}</span>)}
      <span className="mt-3 block">
        Telephone: <a href={tel(contact.phone)} className="text-brand-600 hover:underline">{contact.phone}</a>
      </span>
      <span className="block">
        Email: <a href={`mailto:${contact.sales}`} className="text-brand-600 hover:underline">{contact.sales}</a>
      </span>
    </address>
  );
}
