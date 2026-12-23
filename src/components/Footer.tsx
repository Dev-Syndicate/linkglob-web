import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { contact, registrations, services, solutions, tel } from "@/lib/site";

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const columns = [
  { title: "Company", links: company },
  { title: "Services", links: services },
  { title: "Solutions", links: solutions },
];

const { sales } = contact;
const emails = [
  { label: "Sales", address: sales },
  { label: "Technical Support", address: contact.support },
  { label: "Billing", address: contact.billing },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-surface text-body">
      <div className="mx-auto max-w-[90rem] px-6 pt-16 pb-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1.1fr_1.5fr]">
          <div>
            <Image src="/linkglob-full.png" alt="LinkGlob: Connect, Communicate, Grow" width={1075} height={603} sizes="200px" className="h-28 w-auto" />
            <p className="mt-4 max-w-72 text-sm leading-relaxed text-pretty">
              Global voice termination and business communication solutions for carriers, resellers and businesses.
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
            <p className="text-lg font-semibold text-ink">Contact Information</p>
            <address className="mt-4 text-sm leading-relaxed not-italic">
              {contact.company}
              <br />
              {contact.address[0]}
              <br />
              {contact.address[1]}, USA
            </address>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Phone: <a href={tel(contact.phone)} className="text-brand-600 hover:underline">{contact.phone}</a></li>
              {emails.map((e) => (
                <li key={e.address}>{e.label}: <a href={`mailto:${e.address}`} className="text-brand-600 hover:underline">{e.address}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-8">
          <Image src="/paypal-verified.webp" alt="PayPal Verified" width={320} height={320} sizes="80px" className="size-20" />
          <Image src="/paypal.webp" alt="PayPal" width={480} height={127} sizes="121px" className="h-8 w-auto" />
          <p className="max-w-md text-sm">
            We accept PayPal for prepaid account funding. Payment instructions are provided during account setup.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-page px-6 py-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>© 2026 {contact.company}. All rights reserved.</p>
            <p className="mt-1 text-xs">
              {registrations.map((r) => `${r.short} ${r.value}`).join(" · ")}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li><Link href="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-brand-600">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
