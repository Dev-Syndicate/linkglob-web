import type { Metadata } from "next";
import { CardGrid, ContactCta, Faq, FeatureList, IconTile, PageHero, Prose, Section, StepCards } from "@/components/blocks";
import { ResellerVisual } from "@/components/hero-visuals";
import { EnquiryForm } from "@/components/EnquiryForm";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "VoIP Reseller Programme",
  description: "Offer SIP termination, SIP trunking and other supported VoIP solutions under your own brand with the LinkGlob reseller programme.",
};

const scope = [
  {
    icon: "check",
    title: "Part of the Programme",
    items: [
      "Wholesale voice connectivity to supported destinations.",
      "Help with service setup, connectivity and troubleshooting, within the agreed support scope.",
      "A sales contact to discuss pricing and commercial terms.",
    ],
  },
  {
    icon: "document",
    title: "Subject to Availability and Approval",
    items: [
      "Private-label branding and what it covers.",
      "SIP termination and SIP trunking for your package.",
      "Portal, rate management, customer account and billing tools.",
      "Pricing, setup costs and support scope.",
    ],
  },
] as const;

export default function Page() {
  return (
    <>
      <PageHero
        icon="store"
        visual={<ResellerVisual />}
        title="VoIP Reseller Programme"
        subtitle="Build Your Own VoIP Business with LinkGlob"
        intro={[
          "Launch or expand your telecommunications business with LinkGlob's VoIP reseller programme.",
          "We provide wholesale voice connectivity and reseller-oriented services to businesses looking to offer SIP termination, SIP trunking and other supported VoIP solutions under their own brand.",
          "Focus on developing your customer base while working with LinkGlob for the underlying voice services and agreed technical support.",
        ]}
        primary={{ label: "Become a LinkGlob Reseller", href: "#enquiry" }}
        secondary={{ label: "Discuss Partnership Opportunities", href: `mailto:${contact.sales}` }}
      />
      <Section title="What Our Reseller Programme Offers">
        <CardGrid
          items={[
            { icon: "store", title: "Private-Label Opportunities", text: "Offer supported VoIP services under your own business identity, subject to the agreed branding and platform capabilities." },
            { icon: "globe", title: "Wholesale Voice Connectivity", text: "Access supported voice termination and SIP services for your customer requirements." },
            { icon: "wallet", title: "Flexible Commercial Arrangements", text: "Discuss pricing and commercial terms based on your business model and expected traffic." },
            { icon: "headset", title: "Technical Assistance", text: "Get assistance with service setup, connectivity and technical troubleshooting within the agreed support scope." },
            { icon: "users", title: "Account Management", text: "Manage your service relationship and account through the available customer management tools." },
            { icon: "chart", title: "Scalable Business Opportunities", text: "Develop your reseller business as your customer base and service requirements grow." },
          ]}
        />
      </Section>
      <Section title="Services You Can Offer" intro="Subject to availability and approval as part of your agreed reseller package.">
        <CardGrid
          items={[
            { icon: "globe", title: "SIP Termination", text: "Carry your customers' outbound calls over SIP to supported destinations through LinkGlob's wholesale voice routes." },
            { icon: "server", title: "SIP Trunking", text: "Connect your customers' phone systems to external telephone networks over an IP connection instead of traditional phone lines." },
          ]}
        />
      </Section>
      <Section title="What to Confirm Before You Launch" intro="Some parts of the programme depend on your agreed package. Please confirm them with our team before offering them to your customers.">
        <div className="grid gap-6 md:grid-cols-2">
          {scope.map((s) => (
            <div key={s.title} className="card p-6">
              <IconTile name={s.icon} />
              <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Example: How a Reseller Business Can Work" intro="A simple illustration. Your own arrangement depends on your agreed package.">
        <StepCards
          steps={[
            { title: "You Win the Customer", text: "A local company needs voice services. You agree the service and price with them under your own brand." },
            { title: "You Set Up the Service", text: "You arrange the agreed service with LinkGlob, and our team assists with setup and connectivity." },
            { title: "LinkGlob Carries the Calls", text: "Your customer's calls run over LinkGlob's wholesale voice routes, charged to your account." },
            { title: "You Look After the Customer", text: "You bill and support your customer. LinkGlob supports you on the services it supplies, within the agreed scope." },
          ]}
        />
      </Section>
      <FeatureList
        icon="users"
        title="Who Can Join?"
        intro="Our reseller programme may suit:"
        cta={{ label: "Become a LinkGlob Reseller", href: "#enquiry" }}
        items={[
          "Telecommunications entrepreneurs.",
          "Existing VoIP service providers.",
          "IT and communications companies.",
          "SIP trunking resellers.",
          "Regional telecommunications operators.",
          "Businesses expanding into voice services.",
        ]}
      />
      <Section brand title="How the Reseller Programme Works">
        <StepCards
          steps={[
            { title: "Submit Your Business Enquiry", text: "Tell us about your company, target markets and planned VoIP services." },
            { title: "Discuss Commercial and Technical Requirements", text: "Our team will explain available services, platform capabilities, pricing and onboarding requirements." },
            { title: "Complete Account Setup", text: "Once approved, complete the required account and technical configuration." },
            { title: "Launch Your VoIP Services", text: "Begin offering the agreed services to your customers under your business brand." },
          ]}
        />
      </Section>
      <Section title="Why Partner with LinkGlob?">
        <Prose>
          <p>
            We aim to provide a practical wholesale relationship supported by flexible commercial arrangements, voice
            connectivity and responsive technical assistance.
          </p>
          <p>
            Our team works with you to understand your business requirements and identify the appropriate service options.
          </p>
        </Prose>
      </Section>
      <Faq
        items={[
          { q: "Can I use my own company brand?", a: "Private-label options are available subject to the agreed service configuration and branding capabilities." },
          { q: "Do I need to make a large upfront investment?", a: "Our programme is designed to support flexible entry arrangements. Specific commercial and setup costs will be discussed during onboarding." },
          { q: "Can I offer SIP termination and SIP trunking?", a: "These services can be discussed as part of your proposed reseller package, subject to availability and approval." },
          { q: "Will LinkGlob provide technical support?", a: "Technical support is available for the services supplied by LinkGlob, within the agreed support scope." },
          { q: "How do I become a reseller?", a: "Contact our sales team with your company details and proposed business model to begin the discussion." },
        ]}
      />
      <Section id="enquiry">
        <EnquiryForm
          to={contact.sales}
          title="Reseller Enquiry"
          subject="Reseller enquiry"
          submit="Submit Your Enquiry"
          fields={[
            { label: "Company name", autoComplete: "organization", required: true },
            { label: "Website", autoComplete: "url" },
            { label: "Country", autoComplete: "country-name", required: true },
            { label: "Contact person", autoComplete: "name", required: true },
            { label: "Business email", type: "email", autoComplete: "email", required: true },
            { label: "Current customer base" },
            { label: "Expected monthly traffic" },
            { label: "Services required", required: true },
            { label: "Additional requirements", type: "textarea" },
          ]}
        />
      </Section>
      <ContactCta
        title="Start Your VoIP Reseller Partnership"
        text={["Build your voice services business with LinkGlob."]}
        cta="Apply for the Reseller Programme"
        href="#enquiry"
      />
    </>
  );
}
