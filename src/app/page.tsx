import Image from "next/image";
import Link from "next/link";
import { ArrowLink, CardGrid, type CardItem, Compliance, ContactCta, Faq, HeroButtons, IconTile, RouteComparison, Section, SignalWaves } from "@/components/blocks";
import { StepsPath } from "@/components/StepsPath";
import { Icon, type IconName } from "@/components/icons";
import { ForwardingMock, PbxMock, ResellerMock, RoutesMock } from "@/components/mockups";
import heroImage from "../../public/home-hero-city.webp";

// Copy supplied by the client (see CONTENT.md). No invented stats, logos or reviews.

const keyBenefits = [
  "Global A-Z voice termination",
  "CLI-enabled routes (subject to destination availability)",
  "24/7 technical support",
  "Flexible prepaid accounts",
  "No minimum traffic commitments (subject to service terms)",
];

const benefits: CardItem[] = [
  { icon: "globe", title: "Global A-Z Coverage", text: "Voice termination across supported international destinations." },
  { icon: "route", title: "CLI Route Options", text: "Access CLI-enabled routes where available and permitted." },
  { icon: "clock", title: "24/7 Dedicated Technical Support", text: "Technical assistance for interconnection and service issues." },
  { icon: "chart", title: "Real-Time Visibility", text: "Monitor call detail records and failed call logs through the customer portal." },
];

const audiences: CardItem[] = [
  { icon: "globe", title: "Carriers & Telecom Operators", text: "Extend your network coverage with wholesale A-Z voice termination and flexible interconnection options." },
  { icon: "route", title: "VoIP Service Providers", text: "Access upstream voice routes and scalable termination services for your customer traffic." },
  { icon: "users", title: "VoIP Resellers", text: "Expand your service portfolio with private-label voice solutions and reseller support." },
  { icon: "phone", title: "Small & Medium Businesses", text: "Improve business communications with flexible calling and hosted voice solutions." },
  { icon: "building", title: "Enterprises", text: "Support multi-location teams with business VoIP, SIP connectivity and unified communications." },
];

type Offer = { icon: IconName; title: string; text: string; cta: string; href: string; visual: React.ReactNode };

const offers: Offer[] = [
  {
    icon: "globe",
    title: "Wholesale A-Z Termination",
    text: "Access international voice termination with flexible Standard and Premium routing options.",
    cta: "Explore Wholesale Services",
    href: "/services/wholesale",
    visual: <RoutesMock />,
  },
  {
    icon: "phoneForward",
    title: "Corporate Business VoIP",
    text: "Connect your teams with flexible business calling, call management and forwarding capabilities.",
    cta: "Explore Business VoIP",
    href: "/solutions/business-voip",
    visual: <ForwardingMock />,
  },
  {
    icon: "store",
    title: "Reseller Programme",
    text: "Build your own branded VoIP business with wholesale voice services and reseller support.",
    cta: "Become a Reseller",
    href: "/services/reseller",
    visual: <ResellerMock />,
  },
  {
    icon: "server",
    title: "Unified Solutions – IP-PBX",
    text: "Manage business calls, extensions and communications through a unified IP-PBX platform.",
    cta: "Explore IP-PBX",
    href: "/solutions/ip-pbx",
    visual: <PbxMock />,
  },
];

const reasons: CardItem[] = [
  { icon: "globe", title: "Flexible Global Connectivity", text: "Access voice termination options across supported destinations through our wholesale voice network." },
  { icon: "route", title: "Quality-Focused Routing", text: "Routing options are designed to support consistent call quality and destination-specific requirements." },
  { icon: "wallet", title: "Transparent Prepaid Billing", text: "Manage your account through a prepaid model with visibility into balances and call activity." },
  { icon: "chart", title: "Operational Visibility", text: "Review call detail records and failed call logs through the customer portal." },
  { icon: "headset", title: "Technical Assistance", text: "Get support with account setup, SIP interconnection and technical troubleshooting." },
  { icon: "users", title: "Flexible Business Models", text: "Choose services that fit your requirements, whether you are a carrier, reseller, service provider or business." },
];

const steps: CardItem[] = [
  { icon: "mail", title: "Share Your Requirements", text: "Tell us about your business, traffic profile, preferred destinations and technical requirements." },
  { icon: "shield", title: "Test Our Services", text: "Our team will coordinate the interconnection process and arrange testing so you can evaluate the available routes." },
  { icon: "chart", title: "Activate Your Account", text: "Complete account setup, arrange your prepaid balance and begin routing traffic through LinkGlob." },
];

const faqs = [
  {
    q: "Do you require minimum monthly traffic commitments?",
    a: "LinkGlob offers flexible prepaid service options without minimum traffic commitments, subject to the applicable service terms.",
  },
  {
    q: "Can I test your routes before going live?",
    a: "Yes. Contact our sales team with your traffic requirements and preferred destinations. We will coordinate testing and explain the available interconnection options.",
  },
  {
    q: "How does prepaid billing work?",
    a: "Customers fund their accounts in advance. Available payment methods and account top-up instructions are provided during account setup.",
  },
  {
    q: "What is the difference between Standard and Premium routes?",
    a: "Standard and Premium routes are different routing options with destination-dependent characteristics. Contact our team for route availability, pricing and technical specifications.",
  },
  {
    q: "Is technical support available around the clock?",
    a: "Our technical support team is available 24/7 for service-related assistance.",
  },
  {
    q: "Can I resell LinkGlob services under my own brand?",
    a: "Yes. Our reseller programme supports businesses interested in offering VoIP services under their own brand. Contact us to discuss available features and commercial arrangements.",
  },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero: what we do, for whom, and the primary action */}
      <section className="hero-glow">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-14 px-6 pb-20 pt-36 sm:pt-44 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Global VoIP Termination &amp; <span className="text-gradient">Wholesale Voice Solutions</span>
            </h1>
            <p className="mt-6 max-w-xl text-xl font-medium text-ink">
              Connect your business to reliable global voice networks with LinkGlob.
            </p>
            <p className="mt-4 max-w-xl text-lg">
              We provide wholesale A-Z voice termination, SIP trunking, reseller solutions and business communication
              services. Benefit from competitive rates, flexible routing options, transparent prepaid billing and
              dedicated technical support.
            </p>
            <HeroButtons
              primary={{ label: "Request a Test Account", href: "/contact" }}
              secondary={{ label: "Explore Our Services", href: "#services" }}
            />
            <ul className="mt-9 max-w-lg space-y-3 text-sm font-medium text-ink">
              {keyBenefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <Image src={heroImage} alt="" loading="eager" sizes="(min-width: 80rem) 820px, (min-width: 64rem) 560px, (min-width: 40rem) 576px, 90vw" className="anim-float mx-auto h-auto w-full max-w-xl lg:max-w-none xl:w-[calc(100%+4rem)]" />
        </div>
      </section>

      {/* 2. Benefits */}
      <Section
        brand
        art={<SignalWaves id="facts" minimal width={1600} height={440} y={250} tilt={-5} preserve="xMidYMid slice" className="absolute inset-0 h-full w-full" />}
      >
        <CardGrid items={benefits} />
      </Section>

      {/* 3. Who it's for: lets visitors self-identify */}
      <Section
        title="Voice Solutions for Businesses Across the Telecommunications Industry"
        intro="Whether you operate a telecommunications network, manage a VoIP service or need reliable business calling, LinkGlob offers flexible voice solutions to support your requirements."
      >
        {/* five cards: 3 + 2 on desktop, last one full width on tablet, so no row has a gap */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {audiences.map((a, i) => (
            <li key={a.title} className="card group relative p-6 sm:last:col-span-2 lg:col-span-2 lg:nth-[n+4]:col-span-3 transition-[transform,box-shadow] duration-300 hover:[transform:translateY(-4px)] hover:shadow-xl hover:shadow-brand-600/15">
              <span className="relative flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-on-brand">
                {/* ripple rolls across the grid card by card, like a signal moving through a network */}
                <span aria-hidden className="anim-ripple absolute inset-0 rounded-full border-2 border-brand-300 opacity-0" style={{ animationDelay: `${i * 0.45}s` }} />
                <Icon name={a.icon} className="hover-wiggle size-5" />
              </span>
              <h3 className="mt-5 font-semibold text-ink">{a.title}</h3>
              <p className="mt-1.5 text-sm">{a.text}</p>
              {/* accent line draws along the bottom on hover */}
              <span aria-hidden className="absolute inset-x-6 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-linear-to-r from-brand-600 to-brand-300 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Services */}
      <Section
        id="services"
        title="Complete Voice Solutions Under One Roof"
        intro="From wholesale carrier services to business communication platforms, LinkGlob provides voice solutions designed to meet different operational needs."
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {offers.map((o) => (
            <article key={o.href} className="card flex flex-col gap-8 p-7">
              <div>
                <IconTile name={o.icon} />
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{o.title}</h3>
                <p className="mt-3">{o.text}</p>
                <div className="mt-5">
                  <ArrowLink href={o.href}>{o.cta}</ArrowLink>
                </div>
              </div>
              <div className="mt-auto">{o.visual}</div>
            </article>
          ))}
        </div>
      </Section>

      {/* 4b. Route types */}
      <Section
        title="Standard vs Premium Routes"
        intro="Two wholesale routing options. Route quality, CLI availability and pricing vary by destination."
      >
        <RouteComparison />
        <div className="mt-8">
          <ArrowLink href="/services/wholesale">See wholesale termination</ArrowLink>
        </div>
      </Section>

      {/* 5. Why us */}
      <Section title="Why Choose LinkGlob?">
        <CardGrid items={reasons} />
      </Section>

      {/* 5b. FCC identifiers */}
      <Compliance />

      {/* 6. How to start: removes friction before the ask */}
      <Section brand title="Get Started with LinkGlob in Three Simple Steps">
        <StepsPath steps={steps} />
        <Link href="/contact" className="mt-10 inline-block rounded-full bg-surface px-6 py-3 font-medium text-brand-600 shadow-lg shadow-brand-700/30 hover:bg-brand-50">
          Request Your Test Account
        </Link>
      </Section>

      {/* 7. FAQ: answers buying objections */}
      <Faq items={faqs} />

      {/* 8. Final CTA */}
      <ContactCta
        title="Ready to Connect with LinkGlob?"
        text={[
          "Whether you are looking for wholesale voice termination, reseller opportunities or business communication solutions, our team is ready to discuss your requirements.",
          "Contact us to explore available services, request pricing or arrange a test account.",
        ]}
        cta="Contact Our Sales Team"
      />
    </>
  );
}
