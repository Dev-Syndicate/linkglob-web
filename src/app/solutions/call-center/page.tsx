import type { Metadata } from "next";
import { ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Call Center Solution",
  description: "Link Glob call center solutions: inbound and outbound technical support, customer care and debt collection.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Call Center Solution"
        intro="Flexible, high-quality customer service with a focus on inbound and outbound technical support."
      />
      <Section>
        <Prose>
          <p>
            We provide services through multiple communication channels and are a leading supplier of exceptional client
            experience. We build reliable customer relationships and create competitive advantages for our clients.
          </p>
          <p>
            Link Glob Call Center Solutions positions clients for success with complete, excellent service and
            exceptional results, so they can focus on their core business while maximizing revenue.
          </p>
          <p>
            We earn our clients&apos; trust by working with them to understand and apply the knowledge, performance and
            principles at the heart of their success.
          </p>
        </Prose>
      </Section>
      <Section title="What we handle" muted>
        <FeatureList
          items={[
            "Inbound support",
            "Outbound support",
            "Technical support",
            "Customer care",
            "Debt collection operations",
            "Multiple communication channels",
          ]}
        />
      </Section>
      <ContactCta text="Find out how Link Glob Call Center Solutions can help you make the best use of your resources." />
    </>
  );
}
