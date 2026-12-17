import type { Metadata } from "next";
import { CardGrid, ContactCta, Faq, PageHero, Section, StepCards } from "@/components/blocks";
import { WholesaleVisual } from "@/components/hero-visuals";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wholesale VoIP Termination",
  description: "International A-Z voice termination for carriers, operators and VoIP providers, with Standard and Premium routes, prepaid accounts and route testing.",
};

export default function Page() {
  return (
    <>
      <PageHero
        icon="globe"
        visual={<WholesaleVisual />}
        title="Wholesale VoIP Termination"
        subtitle="Global A-Z VoIP Termination for Carriers, Operators and Service Providers"
        intro={[
          "Expand your voice network with LinkGlob's wholesale VoIP termination services.",
          "We provide international A-Z voice termination options for telecommunications carriers, VoIP service providers and resellers looking for flexible routing, competitive wholesale pricing and responsive technical support.",
          "With prepaid account options, route testing and access to call detail records, LinkGlob helps simplify the process of managing wholesale voice traffic.",
        ]}
        primary={{ label: "Request a Test Account", href: "/contact" }}
        secondary={{ label: "Contact Wholesale Sales", href: `mailto:${contact.sales}` }}
      />
      <Section title="Our Wholesale Voice Services">
        <CardGrid
          items={[
            { icon: "globe", title: "International A-Z Termination", text: "Connect to supported international destinations through our wholesale voice termination services." },
            { icon: "route", title: "Standard and Premium Routes", text: "Choose from available route options based on destination, pricing, CLI requirements and your traffic profile." },
            { icon: "phone", title: "CLI-Enabled Routing", text: "Access CLI-enabled route options where available and permitted by destination regulations and carrier policies." },
            { icon: "wallet", title: "Flexible Prepaid Billing", text: "Manage your account through prepaid funding and monitor usage through the customer portal." },
            { icon: "document", title: "Call Detail Records", text: "Review call activity, destination details and failed call records to help monitor your traffic." },
          ]}
        />
      </Section>
      <Section title="Why Choose LinkGlob for Wholesale Termination?">
        <CardGrid
          items={[
            { icon: "route", title: "Flexible Route Options", text: "Evaluate available routes based on your destination requirements and commercial priorities." },
            { icon: "wallet", title: "Competitive Wholesale Pricing", text: "Request destination-specific rates based on your traffic profile and required route quality." },
            { icon: "shield", title: "Route Testing Before Activation", text: "Test supported destinations using your own traffic before moving into commercial operations." },
            { icon: "headset", title: "Technical Assistance", text: "Receive support with SIP interconnection, testing and troubleshooting." },
            { icon: "chart", title: "Transparent Account Management", text: "Access your account balance, call records and failed call information through the customer portal." },
          ]}
        />
      </Section>
      <Section
        title="Standard vs Premium Routes"
        intro="Every destination has different routing characteristics. Our team can help you identify the appropriate option based on your requirements."
      >
        <CardGrid
          items={[
            { icon: "globe", title: "Standard Routes", text: "Designed for customers prioritizing competitive pricing and supported destination coverage." },
            { icon: "shield", title: "Premium Routes", text: "Designed for customers seeking enhanced route characteristics, subject to destination availability and testing." },
          ]}
        />
        <p className="mt-8">
          Route quality, CLI availability and pricing vary by destination. We recommend testing before production
          deployment.
        </p>
      </Section>
      <Section brand title="How to Get Started">
        <StepCards
          steps={[
            { title: "Share Your Requirements", text: "Provide your company information, expected traffic volume, destination countries and technical requirements." },
            { title: "Interconnection and Testing", text: "Our team coordinates the technical setup and arranges route testing." },
            { title: "Activate Your Account", text: "Complete your account setup and prepaid funding to begin sending approved traffic." },
          ]}
        />
      </Section>
      <Faq
        items={[
          { q: "Do you require minimum monthly traffic?", a: "Our prepaid service model does not require minimum traffic commitments, subject to applicable service terms." },
          { q: "Can I test routes before activation?", a: "Yes. Contact our team to discuss test-account availability and supported destinations." },
          { q: "Do you provide CLI routes?", a: "CLI-enabled routes are available for supported destinations, subject to applicable regulations and route availability." },
          { q: "How do I access call records?", a: "Customers can access available call detail records and failed call logs through the customer portal." },
          { q: "How are accounts funded?", a: "Accounts operate on a prepaid basis. Available funding methods are explained during account setup." },
        ]}
      />
      <ContactCta
        title="Start Your Wholesale Interconnection with LinkGlob"
        text={["Tell us about your destinations, expected traffic and technical requirements. Our team will help identify the appropriate route options."]}
        cta="Request a Wholesale Test Account"
      />
    </>
  );
}
