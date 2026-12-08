import Link from "next/link";
import { Icon, type IconName } from "./icons";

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

export function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-6 py-14">
        {title && <h2 className="mb-8 text-3xl font-semibold tracking-tight text-ink">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i} className="card flex gap-3 p-5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
            <Icon name="check" className="size-4" />
          </span>
          <span className="text-ink/80">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContactCta({ text }: { text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-6">
      <div className="card flex flex-col items-start gap-6 p-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-2xl font-semibold tracking-tight text-ink">{text}</p>
        <Link href="/contact" className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">
          Contact us
        </Link>
      </div>
    </section>
  );
}
