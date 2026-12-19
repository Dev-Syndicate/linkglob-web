import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LinkGlob LLC collects, uses, discloses and protects personal information.",
};

const item = (name: string, text: string) => <><strong className="text-ink">{name}:</strong> {text}</>;

const sections: LegalSection[] = [
  {
    title: "Information We Collect",
    body: [
      "We may collect the following categories of information:",
      [
        item("Contact Information", "Information you send us by email, including messages prepared with our website enquiry forms, or give us by telephone, including your name, company name, business email address, phone number and enquiry details."),
        item("Business and Account Information", "Information required to establish and manage customer accounts, including company details, billing contacts, technical contacts and account configuration information."),
        item("Technical Information", "Information required to provide and maintain our services, which may include IP addresses, SIP configuration information, network information and technical logs."),
        item("Telecommunications Records", "Information generated through service usage, including call detail records (CDRs), call routing information, account activity and service usage records."),
        item("Payment Information", "Information relating to account funding and payment transactions. Where payments are processed by third-party payment providers, their own privacy policies also apply."),
      ],
    ],
  },
  {
    title: "Website Enquiry Forms",
    body: [
      "The enquiry forms on this website do not send your details to our web server. When you submit a form, your own email application opens with a message containing the details you entered. We receive those details only if you send that email.",
      "Emails you send us are processed by your email provider and ours.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "We use collected information to:",
      [
        "Respond to customer enquiries.",
        "Provide quotations and service information.",
        "Create and manage customer accounts.",
        "Configure and support telecommunications services.",
        "Monitor network performance and service activity.",
        "Process payments and maintain account balances.",
        "Investigate technical issues.",
        "Prevent fraud and unauthorized activity.",
        "Meet applicable legal and regulatory requirements.",
        "Protect our business, customers and network infrastructure.",
      ],
    ],
  },
  {
    title: "Sharing of Information",
    body: [
      "We do not sell personal information.",
      "We may share information with service providers and other parties when reasonably necessary to operate our business and provide services.",
      "These parties may include:",
      [
        "Telecommunications carriers and interconnection partners.",
        "Payment processing providers.",
        "Website hosting and infrastructure providers.",
        "Technical service providers.",
        "Professional advisers.",
        "Government authorities where disclosure is legally required.",
      ],
      "Information shared with telecommunications partners may be necessary to route and complete customer calls.",
    ],
  },
  {
    title: "Website Cookies and Tracking",
    body: [
      // The client's draft asks for this section to say accurately what the site uses. Update it if analytics or ads are ever added.
      "This website does not currently use analytics, advertising or other tracking technologies, and it does not set cookies.",
      "Like most websites, our hosting provider may automatically process technical data in server logs, such as IP address, browser type, pages requested and time of access, to deliver and secure the website.",
      "Please contact us if you have questions about website data collection.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "We retain information for as long as reasonably necessary to:",
      [
        "Provide contracted services.",
        "Maintain customer accounts.",
        "Complete billing and financial records.",
        "Meet applicable legal and regulatory obligations.",
        "Resolve disputes.",
        "Protect our business and network operations.",
      ],
      "Specific retention periods may differ depending on the category of information and applicable legal requirements.",
    ],
  },
  {
    title: "Information Security",
    body: [
      "We use reasonable administrative, technical and organizational measures designed to protect information against unauthorized access, loss, misuse or disclosure.",
      "However, no electronic transmission or storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "Your Privacy Rights",
    body: [
      "Depending on your location and applicable law, you may have rights to:",
      [
        "Request access to personal information.",
        "Request correction of inaccurate information.",
        "Request deletion of eligible personal information.",
        "Object to certain processing activities.",
        "Request information about how personal information is used or shared.",
      ],
      "Certain information may need to be retained to satisfy legal, regulatory, accounting or contractual obligations.",
    ],
  },
  {
    title: "California Privacy Rights",
    body: [
      "California residents may have additional rights under applicable California privacy laws, including the California Consumer Privacy Act, as amended.",
      "Where applicable, eligible individuals may submit requests to exercise their privacy rights.",
    ],
  },
  {
    title: "Third-Party Websites and Services",
    body: [
      "Our website or services may reference or use third-party platforms.",
      "We are not responsible for the independent privacy practices of third-party websites or services. Users should review the relevant third-party privacy policies.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy periodically to reflect changes in our business, website technologies or legal requirements.",
      "The effective date at the top of this page indicates when the policy was last updated.",
    ],
  },
];

export default function Page() {
  return (
    <LegalPage
      icon="shield"
      title="Privacy Policy"
      effective="December 19, 2026"
      intro={[
        "LinkGlob LLC (\"LinkGlob,\" \"we,\" \"our\" or \"us\") respects your privacy and is committed to protecting the personal information you share with us.",
        "This Privacy Policy explains how we collect, use, disclose and protect information when you visit our website or use our telecommunications services.",
      ]}
      sections={sections}
      contactTitle="Contact Us"
      contactIntro="For privacy-related enquiries or requests, contact:"
    />
  );
}
