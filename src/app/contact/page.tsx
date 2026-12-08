import type { Metadata } from "next";
import { PageHero, Section } from "@/components/blocks";
import { contact, tel } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact LinkGlob LLC in Sacramento, CA: sales, technical (NOC) and billing.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title={`${contact.company}`} intro="Write to us or call us today. We will be in touch soon." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Office</h2>
              <address className="mt-2 text-lg not-italic text-ink">{contact.address}</address>
            </div>
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">Telephone</dt>
                <dd className="mt-1 text-lg"><a href={tel(contact.phone)} className="text-brand-600 hover:underline">{contact.phone}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">Fax</dt>
                <dd className="mt-1 text-lg text-ink">{contact.fax}</dd>
              </div>
              {contact.emails.map((e) => (
                <div key={e.address}>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-slate-500">{e.label}</dt>
                  <dd className="mt-1 text-lg"><a href={`mailto:${e.address}`} className="text-brand-600 hover:underline">{e.address}</a></dd>
                </div>
              ))}
            </dl>
          </div>
          <ContactForm to={contact.emails[0].address} />
        </div>
      </Section>
    </>
  );
}
