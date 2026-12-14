import type { Metadata } from "next";
import { Compliance, ContactCta, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "About Us",
  description: "Link Glob offers IP and TDM interconnect and international voice termination for carriers and service providers.",
};

export default function Page() {
  return (
    <>
      <PageHero
        icon="building"
        title="The carrier you've been looking for"
        intro="Link Glob offers unmatched expertise in IP and TDM interconnect for high-quality worldwide voice service."
      />
      <Section>
        <Prose>
          <p>
            We provide international voice termination to carriers and service providers who need broad coverage and
            minimal variation in quality metrics.
          </p>
          <p>
            Link Glob also has a retail service that offers both residential and business customers wholesale prices. If
            you&apos;re looking to optimize your costs while achieving superior route reliability, Link Glob is the
            carrier you&apos;ve been looking for.
          </p>
          <p>
            We build on the efficiency of our direct IP routes, known for their stability, rates and voice quality, and
            supplement them with select providers to expand code coverage and improve stability.
          </p>
          <p>
            Link Glob uses up-to-date technology to meet customer requirements for high-quality voice termination. Our
            network runs on routing equipment with real-time IP quality monitoring, selecting the best-quality route for
            every call.
          </p>
        </Prose>
      </Section>
      <Compliance />
      <ContactCta text="Want to know how our routes can work for your business?" />
    </>
  );
}
