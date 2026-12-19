import type { Metadata } from "next";
import { CardGrid, ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";
import { IpPbxVisual } from "@/components/hero-visuals";
import { PbxDiagram, PbxMock } from "@/components/mockups";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Unified Communications – IP-PBX Solutions",
  description: "Manage internal extensions, external calling and supported communication features with LinkGlob's Unified Communications and IP-PBX solutions.",
};

// Don't add claims about redundancy, failover, recording, conferencing, CRM integration, encryption or
// high availability until the client's technical team confirms them (see CONTENT.md).
export default function Page() {
  return (
    <>
      <PageHero
        icon="server"
        visual={<IpPbxVisual />}
        title="Unified Communications – IP-PBX Solutions"
        subtitle="Modern Business Communications Through IP-Based Technology"
        intro={[
          "Simplify your business communications with LinkGlob's Unified Communications and IP-PBX solutions.",
          "An IP-PBX system enables organizations to manage internal extensions, external calling and supported communication features through an IP-based telephone system.",
          "Whether you are modernizing an existing PBX environment or planning a new communications deployment, our team can help you explore an appropriate configuration.",
        ]}
        primary={{ label: "Request an IP-PBX Consultation", href: "/contact" }}
        secondary={{ label: "Contact Our Team", href: `mailto:${contact.sales}` }}
      />
      <Section title="What Is an IP-PBX?">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Prose>
            <p>
              An IP-PBX (Internet Protocol Private Branch Exchange) is a business telephone system that manages calls
              between internal users and external telephone networks using IP-based connectivity.
            </p>
            <p>
              It helps organizations centralize call management, manage extensions and configure business communication
              workflows.
            </p>
          </Prose>
          <PbxDiagram />
        </div>
      </Section>
      <Section title="Key IP-PBX Capabilities">
        <CardGrid
          items={[
            { icon: "users", title: "Centralized Extension Management", text: "Organize internal users and extensions within a centralized telephone system." },
            { icon: "phone", title: "IP-Based Voice Connectivity", text: "Connect supported IP phones, softphones and SIP-based communication equipment." },
            { icon: "route", title: "Call Routing and Management", text: "Configure supported call handling and routing options according to business requirements." },
            { icon: "building", title: "Multi-Location Communications", text: "Explore centralized communication arrangements for organizations with multiple offices." },
            { icon: "chart", title: "Scalable Deployment", text: "Plan an IP-PBX environment that can adapt to changing organizational requirements." },
            { icon: "shield", title: "Business Continuity Options", text: "Discuss available backup, redundancy and failover capabilities as part of your deployment design." },
          ]}
        />
      </Section>
      <Section brand title="Who Can Benefit?">
        <CardGrid
          items={[
            { icon: "store", title: "Medium-Sized Businesses", text: "Modernize existing telephone infrastructure and improve internal communications." },
            { icon: "building", title: "Large Organizations", text: "Explore centralized voice management across departments and locations." },
            { icon: "pin", title: "Multi-Branch Businesses", text: "Manage communication requirements across geographically distributed offices." },
            { icon: "server", title: "Enterprise IT Teams", text: "Integrate supported voice services into existing network and communication environments." },
          ]}
        />
      </Section>
      <Section title="Cloud and Deployment Options">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Prose>
            <p>
              IP-PBX solutions may be deployed in different environments depending on infrastructure, availability,
              security and operational requirements.
            </p>
            <p>
              Our team can discuss suitable deployment options based on your business needs and the platform capabilities
              available.
            </p>
          </Prose>
          <PbxMock />
        </div>
      </Section>
      <FeatureList
        icon="server"
        title="Why Consider an IP-PBX?"
        cta={{ label: "Request an IP-PBX Consultation", href: "/contact" }}
        items={[
          "Centralized call management.",
          "Flexible extension configuration.",
          "IP-based connectivity.",
          "Support for multi-location communication designs.",
          "Potential to simplify traditional telephone infrastructure.",
          "Deployment flexibility.",
        ]}
      />
      <ContactCta
        title="Plan Your IP-PBX Deployment"
        text={[
          "Every organization has different communication requirements.",
          "Tell us about your number of users, office locations, existing telephone infrastructure and integration requirements. Our team will help assess the appropriate solution.",
        ]}
        cta="Discuss Your IP-PBX Requirements"
      />
    </>
  );
}
