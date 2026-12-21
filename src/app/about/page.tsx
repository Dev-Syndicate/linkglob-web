import type { Metadata } from "next";
import Image from "next/image";
import { CardGrid, Compliance, ContactCta, OfficeDetails, PageHero, Prose, Section } from "@/components/blocks";
import { AboutVisual } from "@/components/hero-visuals";
import officeImage from "../../../public/office.webp";

export const metadata: Metadata = {
  title: "About Us",
  description: "LinkGlob LLC is a US-based telecommunications company providing wholesale voice termination, SIP connectivity, reseller and business communication services.",
};

export default function Page() {
  return (
    <>
      <PageHero
        icon="building"
        visual={<AboutVisual />}
        title="About LinkGlob"
        subtitle="Connecting Businesses Through Reliable Voice Solutions"
        intro={[
          "LinkGlob LLC is a US-based telecommunications company providing wholesale voice termination, SIP connectivity, reseller solutions and business communication services.",
          "We work with carriers, telecommunications operators, VoIP service providers, resellers and businesses seeking flexible voice connectivity and dependable technical support.",
        ]}
      />
      <Section title="What We Do" intro="Our services are designed to support different stages of the voice communications ecosystem.">
        <CardGrid
          items={[
            { icon: "globe", title: "Wholesale Voice Termination", text: "We provide international A-Z voice termination options for carriers and service providers looking to extend their network reach." },
            { icon: "route", title: "SIP Connectivity", text: "Our SIP-based solutions help businesses and service providers connect voice infrastructure through IP networks." },
            { icon: "store", title: "Reseller Solutions", text: "We support businesses interested in offering VoIP services under their own brand." },
            { icon: "phone", title: "Business Communications", text: "Our business VoIP and IP-PBX solutions help organizations manage their calling requirements and internal communications." },
          ]}
        />
      </Section>
      <Section brand title="Our Approach">
        <CardGrid
          items={[
            { icon: "shield", title: "Quality-Focused Operations", text: "We focus on route availability, call quality monitoring and practical technical support." },
            { icon: "wallet", title: "Flexible Commercial Models", text: "Our prepaid service model provides flexibility without traditional minimum traffic commitments, subject to applicable service terms." },
            { icon: "headset", title: "Technical Support", text: "Our team assists customers with account setup, SIP interconnection, route testing and technical troubleshooting." },
            { icon: "chart", title: "Customer Visibility", text: "Our customer portal provides access to account information, call detail records and failed call logs." },
          ]}
        />
      </Section>
      <Section title="Our Commitment">
        <Prose>
          <p>
            We aim to build long-term business relationships through transparent communication, responsive technical
            support and voice solutions that adapt to changing customer requirements.
          </p>
          <p>
            Whether you are expanding a telecommunications network, building a VoIP reseller business or improving your
            company&apos;s communications, LinkGlob is ready to discuss your requirements.
          </p>
        </Prose>
      </Section>
      <Section>
        <div className="card grid gap-3 p-3 lg:grid-cols-[3fr_2fr]">
          <Image src={officeImage} alt="Brick office building at 80 Blue Ravine Rd, Folsom, California" sizes="(min-width: 64rem) 640px, 95vw" className="h-auto w-full rounded-[1.1rem]" />
          <div className="self-center p-5 text-lg sm:p-8">
            <h2 className="mb-5 text-3xl font-semibold tracking-tight text-ink">Our Office</h2>
            <OfficeDetails />
          </div>
        </div>
      </Section>
      <Compliance />
      <ContactCta
        title="Let's Connect"
        text={["Tell us about your business and voice connectivity requirements."]}
        cta="Contact LinkGlob"
      />
    </>
  );
}
