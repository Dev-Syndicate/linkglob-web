import Link from "next/link";
import { ArrowLink, CardLabel, Compliance, ContactCta, IconTile, Section, SignalWaves } from "@/components/blocks";
import { StepsPath } from "@/components/StepsPath";
import { Icon, type IconName } from "@/components/icons";
import { CallVolumeMock, ForwardingMock, PbxMock, PortalMock, ResellerMock, RoutesMock } from "@/components/mockups";

// Every claim on this page comes from the client's own copy (CONTENT.md). No invented stats, logos or reviews.

const proof = ["90%+ CLI routes", "24×7 customer care", "No volume commitments", "Prepaid via PayPal"];

const stats: { value: string; label: string; icon: IconName }[] = [
  { value: "90%+", label: "CLI routes for carriers and businesses", icon: "route" },
  { value: "A-Z", label: "Termination to any destination worldwide", icon: "globe" },
  { value: "24×7", label: "Extreme Customer Care when you need it", icon: "clock" },
  { value: "Real-time", label: "CDRs and failed call logs in your portal", icon: "chart" },
];

const audiences: { name: string; icon: IconName; text: string }[] = [
  { name: "Carriers", icon: "globe", text: "A-Z termination to extend your network's reach." },
  { name: "VoIP service providers", icon: "route", text: "Stable upstream routes for your customers' calls." },
  { name: "Call centers", icon: "headset", text: "High-capacity routes for heavy call volumes." },
  { name: "Call shops", icon: "store", text: "Low rates on the destinations your customers dial." },
  { name: "Calling card & PC-to-phone", icon: "wallet", text: "Prepaid-friendly routes to any destination." },
  { name: "Resellers", icon: "users", text: "Sell VoIP under your own brand." },
  { name: "Small businesses", icon: "phone", text: "Business-grade calling with no volume commitments." },
  { name: "Enterprises", icon: "building", text: "Scalable voice and IP-PBX for large teams." },
];

type Offer = { icon: IconName; label: string; title: string; text: string; href: string; visual: React.ReactNode; wide?: boolean };

const offers: Offer[] = [
  {
    icon: "globe",
    label: "Wholesale",
    title: "Wide coverage, tier-1 quality",
    text: "More than 90% CLI routes for carriers, call centers, resellers and VoIP providers, on pay-as-you-go with no volume commitments.",
    href: "/services/wholesale",
    visual: <RoutesMock />,
    wide: true,
  },
  {
    icon: "phoneForward",
    label: "Business VoIP",
    title: "Calls go exactly where you need them",
    text: "Business VoIP that is simple to set up and goes live instantly, with call forwarding rules you control.",
    href: "/solutions/business-voip",
    visual: <ForwardingMock />,
    wide: true,
  },
  {
    icon: "store",
    label: "Reseller",
    title: "Sell VoIP under your own brand",
    text: "SIP termination, SIP trunking and more, with no large upfront investment.",
    href: "/services/reseller",
    visual: <ResellerMock />,
  },
  {
    icon: "headset",
    label: "Call Center",
    title: "Customer service that scales",
    text: "Flexible, high-quality customer care with a focus on inbound and outbound technical support.",
    href: "/solutions/call-center",
    visual: <CallVolumeMock />,
  },
  {
    icon: "server",
    label: "IP-PBX",
    title: "Replace your aging PBX",
    text: "A modern, all-software unified communications platform that scales to large enterprises.",
    href: "/solutions/ip-pbx",
    visual: <PbxMock />,
  },
];

const reasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "route",
    title: "Best route for every call",
    text: "Real-time IP quality monitoring selects the best-quality route for each call, across our direct IP routes and select partner providers.",
  },
  {
    icon: "shield",
    title: "Stable direct routes",
    text: "Our direct IP routes are known for their stability, rates and voice quality, with expertise in both IP and TDM interconnect.",
  },
  {
    icon: "wallet",
    title: "Simple, honest pricing",
    text: "Pay-as-you-go with no volume commitments, complicated agreements or restrictive credit departments. Choose Standard or Premium routes.",
  },
  {
    icon: "chart",
    title: "Full visibility",
    text: "See your CDRs and failed call logs in real time in the Customer Portal, and top up your balance instantly with PayPal.",
  },
];

const steps = [
  { title: "Tell us what you need", icon: "mail" as const, text: "Email a short introduction with your requirements and contact details." },
  { title: "Test before you commit", icon: "shield" as const, text: "We schedule an interconnection and set up a test account for you." },
  { title: "Go live", icon: "chart" as const, text: "Make a prepayment and start sending traffic through Link Glob." },
];

const faqs = [
  {
    q: "Do I need to commit to a minimum volume?",
    a: "No. Our pay-as-you-go model has no volume commitments, complicated agreements or restrictive credit departments.",
  },
  {
    q: "Can I test the routes before paying?",
    a: "Yes. After you send us your requirements, we schedule an interconnection and set up a test account so you can check quality first.",
  },
  {
    q: "How do I pay?",
    a: "Accounts are prepaid. You can top up your balance instantly using a PayPal account.",
  },
  {
    q: "What route options are available?",
    a: "You can choose between Standard and Premium routes, each with its own unique prefix, for A-Z termination.",
  },
  {
    q: "When is support available?",
    a: "Our Extreme Customer Care team is available 24×7, and our NOC can be reached at noc@linkglob.com.",
  },
  {
    q: "Can I resell your services under my own brand?",
    a: "Yes. Our Reseller Programme lets you sell SIP termination, SIP trunking and other VoIP services as a private-label service, with no large upfront investment.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const primaryBtn =
  "inline-block rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700";

export default function Home() {
  return (
    <>
      {/* 1. Hero: what we do, for whom, and the primary action */}
      <section className="hero-glow">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-36 sm:pt-44 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Premium VoIP termination at <span className="text-gradient">wholesale rates.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg">
              Link Glob is a USA-based VoIP carrier. We combine aggressive pricing, high capacity and advanced quality to
              give carriers and businesses the lowest possible rates to any destination in the world.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className={primaryBtn}>
                Request a test account
              </Link>
              <Link href="/services/wholesale" className="rounded-full bg-surface px-6 py-3 font-medium text-ink shadow-sm hover:bg-brand-50">
                Explore wholesale
              </Link>
            </div>
            <ul className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium text-ink">
              {proof.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-brand-600" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="anim-float">
            <PortalMock />
          </div>
        </div>
      </section>

      {/* 2. Key facts */}
      <Section
        brand
        art={<SignalWaves id="facts" minimal width={1600} height={440} y={250} tilt={-5} preserve="xMidYMid slice" className="absolute inset-0 h-full w-full" />}
      >
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value} className="card flex flex-col p-6 text-body">
              <IconTile name={s.icon} />
              <dt className="order-2 mt-1">{s.label}</dt>
              <dd className="order-1 mt-5 text-3xl font-semibold tracking-tight text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 3. Who it's for: lets visitors self-identify */}
      <Section title="Built for anyone who carries voice traffic" intro="From global carriers to growing businesses, we route calls for:">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a, i) => (
            <li key={a.name} className="card group relative p-6 transition-[transform,box-shadow] duration-300 hover:[transform:translateY(-4px)] hover:shadow-xl hover:shadow-brand-600/15">
              <span className="relative flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-on-brand">
                {/* ripple rolls across the grid card by card, like a signal moving through a network */}
                <span aria-hidden className="anim-ripple absolute inset-0 rounded-full border-2 border-brand-300 opacity-0" style={{ animationDelay: `${i * 0.45}s` }} />
                <Icon name={a.icon} className="hover-wiggle size-5" />
              </span>
              <h3 className="mt-5 font-semibold text-ink">{a.name}</h3>
              <p className="mt-1.5 text-sm">{a.text}</p>
              {/* accent line draws along the bottom on hover */}
              <span aria-hidden className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-linear-to-r from-brand-600 to-brand-300 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Services */}
      <Section title="Everything you need to carry and manage calls" intro="Wholesale termination, reseller tools and business solutions from one provider.">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
          {offers.map((o) => (
            <article key={o.href} className={`card flex flex-col gap-8 p-7 ${o.wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <div>
                <CardLabel icon={o.icon} label={o.label} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{o.title}</h3>
                <p className="mt-3">{o.text}</p>
                <div className="mt-5">
                  <ArrowLink href={o.href}>Learn more</ArrowLink>
                </div>
              </div>
              <div className="mt-auto">{o.visual}</div>
            </article>
          ))}
        </div>
      </Section>

      {/* 5. Why us */}
      <Section
        title="Why carriers choose Link Glob"
        intro="A pacesetter in VoIP delivery: our network gives you the scale, efficiency and innovation to deliver value to your customers."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="card flex gap-5 p-7">
              <IconTile name={r.icon} />
              <div>
                <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
                <p className="mt-2">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 5b. Compliance: FCC registrations build trust */}
      <Compliance />

      {/* 6. How to start: removes friction before the ask */}
      <Section brand title="Start in three simple steps" intro="Test our routes on your own traffic before you commit.">
        <StepsPath steps={steps} />
      </Section>

      {/* 7. FAQ: answers buying objections */}
      <Section title="Frequently asked questions">
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {f.q}
                <span aria-hidden className="text-xl text-brand-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3">{f.a}</p>
            </details>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </Section>

      {/* 8. Final CTA */}
      <ContactCta text="Ready to test our routes on your traffic? Let's set up your account." />
    </>
  );
}
