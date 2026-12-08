import type { Metadata } from "next";
import { ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Wholesale VoIP Termination",
  description: "A-Z wholesale VoIP termination with 90%+ CLI routes, pay-as-you-go pricing and 24×7 support.",
};

const steps = [
  "Email us a short introduction with your requirements and contact details.",
  "We schedule an interconnection and set up a test account.",
  "Make a prepayment and start benefiting from Link Glob.",
];

const features = [
  "Access all of the best VoIP carriers for A-Z termination with a single Link Glob VoIP account.",
  "Benefit from our large volume and purchasing power with low wholesale rates.",
  "Get issues resolved fast with 24×7 Extreme Customer Care.",
  "Access your CDRs and failed call logs in real time through our Customer Portal.",
  "Top up your prepaid balance instantly with a PayPal account.",
  "Choose between Standard and Premium routes, each with a unique prefix.",
  "Work with a company that values honesty and fair dealing.",
];

export default function Page() {
  return (
    <>
      <PageHero
        icon="globe"
        title="Wholesale VoIP Termination"
        intro="Looking for a consistent VoIP provider with high-quality service, aggressive rates, innovative services and flexibility? You've come to the right place at the right time."
      />
      <Section>
        <Prose>
          <p>Link Glob is a fast-growing telecommunications service provider in the US.</p>
          <p>
            We offer more than 90% CLI routes to carriers, small businesses, call centers, call shops, PC-to-phone and
            calling card providers, resellers and other VoIP service providers.
          </p>
          <p>
            Our pay-as-you-go model gives you tier-1 quality with no volume commitments, complicated agreements or
            restrictive credit departments.
          </p>
        </Prose>
      </Section>
      <Section brand title="Getting started is fast and simple">
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="card p-6 text-body">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-600 font-semibold text-on-brand shadow-lg shadow-brand-600/25">{i + 1}</span>
              <p className="mt-4">{s}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Why Link Glob">
        <FeatureList items={features} />
      </Section>
      <ContactCta text="Ready for an interconnection and test account?" />
    </>
  );
}
