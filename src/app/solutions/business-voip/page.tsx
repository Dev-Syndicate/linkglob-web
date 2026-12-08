import type { Metadata } from "next";
import { ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Corporate Business VoIP",
  description: "Corporate business VoIP that is simple to set up, goes live instantly and puts you in control of your phone system.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Corporate Business VoIP Solutions for Your Company"
        intro="Business VoIP that is simple to set up and goes live instantly."
      />
      <Section>
        <Prose>
          <p>
            Adjust your call forwarding rules with the help of our expert customer support team. The visual interface of
            your online Link Glob account is simple, so you can change your phone system quickly, whenever you need to.
            The system can be tailored to the exact needs of your business, improving communication within your company
            and with your customers and clients.
          </p>
          <p>
            What your business wants from a phone system provider is a partner: one that goes above and beyond to make
            sure your business runs as efficiently as you want it to. Link Glob takes the time to make sure your VoIP
            communication gives you exactly what you need to make an impact on your clients and manage efficiently, with
            high-quality assistance on top of high-quality service.
          </p>
        </Prose>
      </Section>
      <Section title="You can count on us to" muted>
        <FeatureList
          items={[
            "Never drop your calls",
            "Accurately record all your voicemail",
            "Forward your calls exactly the way you need",
            "Let you make changes yourself when necessary",
            "Tailor the system to your business",
            "Give you complete control over how your phone system works",
          ]}
        />
      </Section>
      <ContactCta text="Call our sales and support team about Link Glob packages and features for your business." />
    </>
  );
}
