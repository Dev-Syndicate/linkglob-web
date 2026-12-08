import type { Metadata } from "next";
import { ContactCta, FeatureList, PageHero, Prose, Section } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Unified Solution – IP-PBX",
  description: "Replace your aging PBX with a modern, software-based IP-PBX that scales to large enterprises and runs in the cloud.",
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Unified Solution – IP-PBX"
        intro="Link Glob is the home of unified communications and collaboration."
      />
      <Section>
        <Prose>
          <p>
            Looking to replace your aging (IP) PBX with an all-software, modern communications solution that scales to
            mid-size and large enterprises and can run in the cloud? Look no further. A fast-growing list of large
            enterprises uses our solution as an alternative to expensive systems from vendors such as Avaya, Cisco and
            Microsoft.
          </p>
          <p>
            If your organization has hundreds or even thousands of geographically distributed branch offices, we can help
            centralize your communications infrastructure in a data center with geographic redundancy, seamless failover
            and a robust, easy-to-manage system that scales to your needs.
          </p>
        </Prose>
      </Section>
      <Section title="Why an IP-PBX" muted>
        <Prose>
          <p>
            An IP-PBX is a private branch exchange (a telephone switching system within an enterprise) that switches calls
            between VoIP users on local lines while letting all users share a number of external phone lines. It can also
            connect VoIP users with traditional telephone users, just like a conventional PBX.
          </p>
          <p>
            A conventional PBX needs separate networks for voice and data. An IP-PBX combines them, so internet access,
            VoIP and traditional telephone communications can all run over a single line per user. That gives you
            flexibility as you grow and can reduce long-term operation and maintenance costs.
          </p>
        </Prose>
        <div className="mt-10">
          <FeatureList
            items={[
              "All-software, cloud-ready platform",
              "Scales to mid-size and large enterprises",
              "Alternative to Avaya, Cisco and Microsoft systems",
              "Centralizes hundreds or thousands of branch offices",
              "Geographic redundancy and seamless failover",
              "One converged voice and data network",
            ]}
          />
        </div>
      </Section>
      <ContactCta text="Find out how Link Glob Unified Communications can help you maximize your budget and improve your results." />
    </>
  );
}
