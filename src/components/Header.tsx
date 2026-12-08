import Image from "next/image";
import Link from "next/link";
import { services, solutions } from "@/lib/site";
import { HeaderShell } from "./HeaderShell";

function Dropdown({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <div className="group relative">
      <button type="button" className="flex items-center gap-1 py-2 hover:text-brand-600" aria-haspopup="true">
        {label}
        <span aria-hidden className="text-xs">▾</span>
      </button>
      <div className="invisible absolute left-0 top-full z-20 min-w-60 tile p-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 in-data-menu-closed:invisible! in-data-menu-closed:opacity-0!">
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
    <HeaderShell>
        <Link href="/">
          <Image src="/logo.png" alt="Linkglob" width={303} height={128} loading="eager" className="h-10 w-auto" />
        </Link>

        {/* absolutely centered so the links sit in the true middle regardless of logo/button widths */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium text-body lg:flex">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <Link href="/about" className="hover:text-brand-600">About Us</Link>
          <Dropdown label="Services" items={services} />
          <Dropdown label="Solutions" items={solutions} />
        </nav>

        <Link href="/contact" className="hidden rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-on-brand shadow-md shadow-brand-600/25 hover:bg-brand-700 lg:block">
          Contact Us
        </Link>

        {/* Mobile menu: native <details>, no JS needed */}
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-line-strong bg-surface px-4 py-1.5 text-sm">Menu</summary>
          <div className="absolute right-0 mt-2 tile w-64 p-3 text-sm">
            {[{ href: "/", label: "Home" }, { href: "/about", label: "About Us" }].map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-muted">Services</p>
            {services.map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <p className="mt-2 px-2 text-xs font-semibold uppercase text-muted">Solutions</p>
            {solutions.map((i) => (
              <Link key={i.href} href={i.href} className="block rounded px-2 py-2 hover:bg-brand-50">{i.label}</Link>
            ))}
            <Link href="/contact" className="mt-2 block rounded bg-brand-600 px-2 py-2 text-center text-on-brand">Contact Us</Link>
          </div>
        </details>
    </HeaderShell>
  );
}
