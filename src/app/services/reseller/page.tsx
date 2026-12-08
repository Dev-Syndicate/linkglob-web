import type { Metadata } from "next";
import { ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Reseller Programme",
  description: "Sell SIP termination, SIP trunking and other VoIP services under your own brand with the Link Glob Reseller Programme.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Reseller Programme"
        intro="Join the Link Glob reseller programme and take control of your VoIP business."
      />
      <Section>
        <Prose>
          <p>
            Link Glob enables you to sell SIP termination, SIP trunking and other VoIP services. We give you cutting-edge
            tools and quality so you can sell a private-label VoIP service under your own brand name.
          </p>
          <p>
            Take your sales to new heights by connecting with Link Glob LLC. Get started now with no large upfront
            investment.
          </p>
        </Prose>
      </Section>
      <Section title="What you get" muted>
        <FeatureList
          items={[
            "A simple, intuitive online application",
            "A top-notch system and data center",
            "Aggressive discounts",
            "Complete support",
            "Private-label service under your own brand",
            "No large upfront investment",
          ]}
        />
      </Section>
      <ContactCta text="Write to us or call us today to learn how we can bring profitability to your VoIP business." />
    </>
  );
}
