import Image from "next/image";
import Link from "next/link";
import { contact, services, solutions, tel } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-100 bg-gradient-to-b from-surface to-brand-50/70 text-body">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo.png" alt="Linkglob" width={303} height={128} className="h-12 w-auto" />
          <p className="mt-3 text-sm">USA-based premium-quality VoIP service provider.</p>
        </div>
        <div>
          <p className="font-semibold text-ink">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-brand-600">{i.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink">Solutions</p>
          <ul className="mt-3 space-y-2 text-sm">
            {solutions.map((i) => <li key={i.href}><Link href={i.href} className="hover:text-brand-600">{i.label}</Link></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-ink">Contact</p>
          <address className="mt-3 not-italic">{contact.address}</address>
          <p className="mt-2"><a href={tel(contact.phone)} className="hover:text-brand-600">{contact.phone}</a></p>
          <p><a href={`mailto:${contact.emails[0].address}`} className="hover:text-brand-600">{contact.emails[0].address}</a></p>
          <p className="mt-3">
            Payments accepted via{" "}
            <a href="https://www.paypal.com/us/verified/pal=billing%40linkglob%2ecom" className="underline hover:text-brand-600" rel="noopener" target="_blank">
              PayPal (verified)
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-brand-100 py-5 text-center text-xs">
        Copyright © 2026 {contact.company}. All rights reserved.
      </div>
    </footer>
  );
}
