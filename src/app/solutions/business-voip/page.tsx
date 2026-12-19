import type { Metadata } from "next";
import { CardGrid, ContactCta, Faq, FeatureList, PageHero, Prose, Section, StepCards } from "@/components/blocks";
import { BusinessVoipVisual } from "@/components/hero-visuals";
import { ForwardingMock } from "@/components/mockups";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corporate Business VoIP Solutions",
  description: "A flexible business phone system from LinkGlob: manage incoming and outgoing calls, configure call forwarding and adapt the setup to your team.",
};

export default function Page() {
  return (
    <>
      <PageHero
        icon="phoneForward"
        visual={<BusinessVoipVisual />}
        title="Corporate Business VoIP Solutions"
        subtitle="Smarter Business Calling. Flexible Communication. Better Control."
        intro={[
          "Give your business a flexible phone system with LinkGlob's Corporate Business VoIP solutions.",
          "Manage incoming and outgoing business calls, configure call forwarding and adapt your communication setup to your team's requirements.",
          "Whether you operate a single office or manage multiple departments, our business VoIP solutions are designed to make business communication easier to manage.",
        ]}
        primary={{ label: "Request a Business VoIP Consultation", href: "/contact" }}
        secondary={{ label: "Contact Sales", href: `mailto:${contact.sales}` }}
      />
      <Section title="Business Communication Features">
        <CardGrid
          items={[
            { icon: "phoneForward", title: "Flexible Call Forwarding", text: "Configure incoming call forwarding according to your business needs and availability." },
            { icon: "phone", title: "Centralized Call Management", text: "Manage your business calling arrangements through the available online account interface." },
            { icon: "mail", title: "Voicemail Management", text: "Use supported voicemail features to help manage calls when your team is unavailable." },
            { icon: "server", title: "Business-Focused Configuration", text: "Adapt supported phone system settings to your organization's communication requirements." },
            { icon: "headset", title: "Technical Support", text: "Get assistance with service configuration and troubleshooting." },
            { icon: "building", title: "Flexible Business Setup", text: "Discuss the appropriate configuration for your office, team size and calling requirements." },
          ]}
        />
      </Section>
      <Section brand title="Designed for Different Business Needs">
        <CardGrid
          items={[
            { icon: "store", title: "Small Businesses", text: "Establish a professional business calling setup without maintaining complex traditional telephone infrastructure." },
            { icon: "chart", title: "Growing Companies", text: "Adapt your communication arrangements as your team and customer base expand." },
            { icon: "users", title: "Multi-Department Organizations", text: "Configure supported call handling arrangements for sales, support, reception and other teams." },
          ]}
        />
      </Section>
      <Section title="How Business VoIP Works">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Prose>
            <p>
              Business VoIP uses internet protocol networks to transmit voice calls rather than relying exclusively on
              traditional telephone infrastructure.
            </p>
            <p>
              With the appropriate SIP connectivity, network configuration and supported equipment, businesses can manage
              voice communications through a flexible IP-based system.
            </p>
          </Prose>
          <ForwardingMock />
        </div>
      </Section>
      <Section title="Example: A Small Office Using Business VoIP" intro="A simple illustration of call forwarding and voicemail working together.">
        <StepCards
          steps={[
            { title: "A Customer Calls", text: "The call comes in to the company's business number and rings at the office." },
            { title: "The Call Is Forwarded", text: "The team is out visiting clients, so the forwarding rule sends the call to a colleague who is available." },
            { title: "Voicemail Takes Over", text: "If nobody can answer, the caller leaves a voicemail and the team calls back later." },
          ]}
        />
      </Section>
      <FeatureList
        icon="phoneForward"
        title="Why Choose LinkGlob?"
        cta={{ label: "Request a Business VoIP Consultation", href: "/contact" }}
        items={[
          "Flexible call management.",
          "Configurable call forwarding.",
          "Business-oriented communication solutions.",
          "Technical assistance.",
          "Scalable service options.",
        ]}
      />
      <Faq
        items={[
          { q: "Can I configure call forwarding?", a: "Yes. Supported call forwarding options can be configured according to your business requirements." },
          { q: "Can different departments receive calls?", a: "Department-based call handling can be discussed based on the available platform capabilities." },
          { q: "Can I manage settings online?", a: "The available online account interface provides access to supported service settings." },
          { q: "Can the service support multiple offices?", a: "Contact our team to discuss your network configuration and multi-location requirements." },
          { q: "Is technical support available?", a: "Our technical support team is available 24/7 for service-related assistance." },
        ]}
      />
      <ContactCta
        title="Improve Your Business Communications with LinkGlob"
        text={["Tell us about your business and the calling features you require. Our team will help you explore the appropriate solution."]}
        cta="Get a Business VoIP Consultation"
      />
    </>
  );
}
