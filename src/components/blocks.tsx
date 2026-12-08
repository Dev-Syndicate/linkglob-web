import Link from "next/link";

export function PageHero({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro: string }) {
  return (
    <section className="bg-gradient-to-br from-ink to-brand-700 text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-brand-100">{intro}</p>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-lg leading-relaxed">{children}</div>;
}

export function Section({ title, children, muted }: { title?: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <section className={muted ? "bg-slate-50" : undefined}>
      <div className="mx-auto max-w-6xl px-6 py-16">
        {title && <h2 className="mb-8 text-3xl font-bold tracking-tight text-ink">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
          <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm text-brand-700">✓</span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContactCta({ text }: { text: string }) {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-xl font-semibold text-ink">{text}</p>
        <Link href="/contact" className="shrink-0 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700">
          Contact us
        </Link>
      </div>
    </section>
  );
}
