import Link from "next/link";
import { ContactCta, Section } from "@/components/blocks";

const offers = [
  {
    title: "Wholesale VoIP Termination",
    text: "More than 90% CLI routes for carriers, call centers, resellers and VoIP providers, on a pay-as-you-go model with no volume commitments.",
    href: "/services/wholesale",
  },
  {
    title: "Reseller Programme",
    text: "Sell SIP termination, SIP trunking and other VoIP services under your own brand, with no large upfront investment.",
    href: "/services/reseller",
  },
  {
    title: "Corporate Business VoIP",
    text: "Business VoIP that is simple to set up and goes live instantly, with call forwarding and settings you control.",
    href: "/solutions/business-voip",
  },
  {
    title: "Call Center Solution",
    text: "Flexible, high-quality customer service with a focus on inbound and outbound technical support.",
    href: "/solutions/call-center",
  },
  {
    title: "Unified Solutions – IP-PBX",
    text: "The home of unified communications and collaboration: a modern, software-based replacement for your aging PBX.",
    href: "/solutions/ip-pbx",
  },
];

const highlights = [
  "Consistent service, support and solutions",
  "Dedicated to quality",
  "Designed for your business",
  "Incredible rate benefits",
];

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-ink via-ink to-brand-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">Welcome to Linkglob</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Wide wholesale VoIP coverage, built to keep growing.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-brand-100">
            Link Glob is a USA-based, premium-quality VoIP service provider. We combine aggressive pricing, high capacity
            and advanced quality to give our customers the lowest possible rates to call any destination in the world
            through our network.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/services/wholesale" className="rounded-full bg-white px-6 py-3 font-medium text-ink hover:bg-brand-50">
              Explore wholesale
            </Link>
            <Link href="/contact" className="rounded-full border border-white/40 px-6 py-3 font-medium hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="text-3xl font-bold tracking-tight text-ink">A pacesetter in VoIP delivery</h2>
          <p className="text-lg leading-relaxed">
            All our direct routes offer the highest level of stability. With our worldwide infrastructure, our network
            provides the scale, efficiency and innovation you need to deliver value to your customers.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <li key={h} className="rounded-xl border border-slate-200 p-5 font-medium text-ink">{h}</li>
          ))}
        </ul>
      </Section>

      <Section title="What we offer" muted>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <Link
              key={o.href}
              href={o.href}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-500 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-ink">{o.title}</h3>
              <p className="mt-3 flex-1">{o.text}</p>
              <span className="mt-5 font-medium text-brand-600 group-hover:underline">Read more →</span>
            </Link>
          ))}
        </div>
      </Section>

      <ContactCta text="Looking for reliable routes at competitive rates? Let's talk." />
    </>
  );
}
