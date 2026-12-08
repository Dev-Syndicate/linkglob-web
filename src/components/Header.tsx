import Image from "next/image";
import Link from "next/link";
import { services, solutions } from "@/lib/site";

function Dropdown({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <div className="group relative">
      <button type="button" className="flex items-center gap-1 py-2 hover:text-brand-600" aria-haspopup="true">
        {label}
        <span aria-hidden className="text-xs">▾</span>
      </button>
      <div className="invisible absolute left-0 top-full z-20 min-w-60 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="block rounded-md px-3 py-2 hover:bg-brand-50 hover:text-brand-700">
            {i.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/">
          <Image src="/logo.png" alt="Linkglob" width={303} height={128} loading="eager" className="h-12 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <Link href="/about" className="hover:text-brand-600">About Us</Link>
          <Dropdown label="Services" items={services} />
          <Dropdown label="Solutions" items={solutions} />
          <Link href="/contact" className="rounded-full bg-brand-600 px-5 py-2 text-white hover:bg-brand-700">
            Contact Us
          </Link>
        </nav>

        {/* Mobile menu: native <details>, no JS needed */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-slate-300 px-3 py-1.5 text-sm">Menu</summary>
          <div className="absolute right-0 mt-2 w-64 rounded-lg border border-slate-200 bg-white p-3 text-sm shadow-lg">
            {[{ href: "/", label: "Home" }, { href: "/about", label: "About Us" }].map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-slate-400">Services</p>
            {services.map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-slate-400">Solutions</p>
            {solutions.map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <Link href="/contact" className="mt-2 block rounded bg-brand-600 px-2 py-2 text-center text-white">Contact Us</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
