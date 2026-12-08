import Link from "next/link";
import { ArrowLink, CardLabel, ContactCta, Section } from "@/components/blocks";
import type { IconName } from "@/components/icons";
import { CallVolumeMock, ForwardingMock, PbxMock, ResellerMock, RoutesMock } from "@/components/mockups";

type Offer = {
  icon: IconName;
  label: string;
  title: string;
  text: string;
  href: string;
  linkText: string;
  visual: React.ReactNode;
  wide?: boolean;
};

const offers: Offer[] = [
  {
    icon: "globe",
    label: "Wholesale",
    title: "Wide coverage, tier-1 quality",
    text: "More than 90% CLI routes for carriers, call centers, resellers and VoIP providers, on pay-as-you-go with no volume commitments.",
    href: "/services/wholesale",
    linkText: "Wholesale",
    visual: <RoutesMock />,
    wide: true,
  },
  {
    icon: "phoneForward",
    label: "Business VoIP",
    title: "Calls go exactly where you need them",
    text: "Business VoIP that is simple to set up and goes live instantly, with call forwarding rules you control.",
    href: "/solutions/business-voip",
    linkText: "Business VoIP",
    visual: <ForwardingMock />,
    wide: true,
  },
  {
    icon: "store",
    label: "Reseller",
    title: "Sell VoIP under your own brand",
    text: "SIP termination, SIP trunking and more, with no large upfront investment.",
    href: "/services/reseller",
    linkText: "Reseller Programme",
    visual: <ResellerMock />,
  },
  {
    icon: "headset",
    label: "Call Center",
    title: "Customer service that scales",
    text: "Flexible, high-quality customer care with a focus on inbound and outbound technical support.",
    href: "/solutions/call-center",
    linkText: "Call Center",
    visual: <CallVolumeMock />,
  },
  {
    icon: "server",
    label: "IP-PBX",
    title: "Replace your aging PBX",
    text: "A modern, all-software unified communications platform that scales to large enterprises.",
    href: "/solutions/ip-pbx",
    linkText: "IP-PBX",
    visual: <PbxMock />,
  },
];

const highlights = ["Consistent service & support", "Dedicated to quality", "Designed for your business", "Incredible rate benefits"];

export default function Home() {
  return (
    <>
      <section className="hero-glow">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-36 sm:pt-44">
          <h1 className=" max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            Wide wholesale VoIP coverage, built to keep growing.
          </h1>
          <p className="mt-6 max-w-2xl text-lg">
            Link Glob is a USA-based, premium-quality VoIP service provider. We combine aggressive pricing, high capacity
            and advanced quality to give our customers the lowest possible rates to call any destination in the world.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/services/wholesale" className="rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">
              Explore wholesale
            </Link>
            <Link href="/contact" className="rounded-full border border-brand-200 bg-surface px-6 py-3 font-medium text-ink hover:bg-brand-50">
              Contact us
            </Link>
          </div>
          <ul className="mt-14 flex flex-wrap gap-3">
            {highlights.map((h) => (
              <li key={h} className="tile px-4 py-2 text-sm font-medium text-ink">{h}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-6">
          {offers.map((o) => (
            <article
              key={o.href}
              className={`card flex flex-col gap-8 p-7 ${o.wide ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <div>
                <CardLabel icon={o.icon} label={o.label} />
                <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{o.title}</h2>
                <p className="mt-3">{o.text}</p>
                <div className="mt-5">
                  <ArrowLink href={o.href}>{o.linkText}</ArrowLink>
                </div>
              </div>
              <div className="mt-auto">{o.visual}</div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="card grid gap-8 p-10 lg:grid-cols-2">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">A pacesetter in VoIP delivery</h2>
          <p className="text-lg leading-relaxed">
            All our direct routes offer the highest level of stability. With our worldwide infrastructure, our network
            provides the scale, efficiency and innovation you need to deliver value to your customers.
          </p>
        </div>
      </Section>

      <ContactCta text="Looking for reliable routes at competitive rates? Let's talk." />
    </>
  );
}
