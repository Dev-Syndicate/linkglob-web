import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { contact, registrations, services, solutions, tel } from "@/lib/site";

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

const columns = [
  { title: "Company", links: company },
  { title: "Services", links: services },
  { title: "Solutions", links: solutions },
];

const sales = contact.emails[0].address;

export function Footer() {
  return (
    <footer className="mt-auto bg-surface text-body">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1.1fr_1.5fr]">
          <div>
            <Image src="/linkglob-full.png" alt="LinkGlob: Connect, Communicate, Grow" width={1075} height={603} sizes="200px" className="h-28 w-auto" />
            <p className="mt-4 max-w-72 text-sm leading-relaxed text-pretty">
              Premium voice routes and VoIP solutions for carriers, resellers and businesses worldwide.
            </p>
            <div className="mt-5 flex gap-2">
              <a href={tel(contact.phone)} aria-label={`Call ${contact.phone}`} className="tile flex size-9 items-center justify-center rounded-full! text-brand-600 hover:text-brand-700">
                <Icon name="phone" className="size-4" />
              </a>
              <a href={`mailto:${sales}`} aria-label={`Email ${sales}`} className="tile flex size-9 items-center justify-center rounded-full! text-brand-600 hover:text-brand-700">
                <Icon name="mail" className="size-4" />
              </a>
              <Link href="/contact" aria-label="Office address" className="tile flex size-9 items-center justify-center rounded-full! text-brand-600 hover:text-brand-700">
                <Icon name="pin" className="size-4" />
              </Link>
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-lg font-semibold text-ink">{c.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="hover:text-brand-600">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-lg font-semibold text-ink">Talk to sales</p>
            <p className="mt-4 text-sm">
              {contact.address}. Call <a href={tel(contact.phone)} className="text-brand-600 hover:underline">{contact.phone}</a>.
            </p>
            <p className="mt-2 text-sm">
              <a href={`mailto:${sales}`} className="text-brand-600 hover:underline">{sales}</a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 rounded-2xl bg-page px-6 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>© 2026 {contact.company}. All rights reserved.</p>
            <p className="mt-1 text-xs">
              {registrations.map((r) => `${r.short} ${r.value}`).join(" · ")}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {contact.emails.map((e) => (
              <li key={e.address}>
                <a href={`mailto:${e.address}`} className="hover:text-brand-600">{e.label}</a>
              </li>
            ))}
            <li><Link href="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-brand-600">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
