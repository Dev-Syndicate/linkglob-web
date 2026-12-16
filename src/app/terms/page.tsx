import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the LinkGlob website and the services provided by LinkGlob LLC.",
};

const link = "text-brand-600 hover:underline";

const sections: LegalSection[] = [
  {
    title: "Services",
    body: [
      "LinkGlob provides telecommunications-related services, which may include:",
      [
        "Wholesale international voice termination.",
        "SIP connectivity and SIP trunking.",
        "VoIP reseller services.",
        "Corporate business VoIP.",
        "IP-PBX and unified communications solutions.",
      ],
      "Service availability, destination coverage, route quality and pricing may vary based on network conditions, carrier availability and commercial arrangements.",
    ],
  },
  {
    title: "Customer Accounts",
    body: [
      "Customers must provide accurate and current company, billing and technical contact information.",
      "Customers are responsible for:",
      [
        "Maintaining account credential security.",
        "Restricting unauthorized access.",
        "Securing their telecommunications equipment.",
        "Monitoring account activity.",
        "Ensuring that traffic transmitted through their accounts is authorized and lawful.",
      ],
      "Customers should promptly notify LinkGlob of suspected unauthorized access or account compromise.",
    ],
  },
  {
    title: "Prepaid Billing",
    body: [
      "Unless otherwise agreed in writing, services operate through a prepaid account model.",
      [
        "Customers must maintain sufficient account balance to use prepaid services.",
        "Charges are calculated according to applicable rates and billing increments.",
        "Rates may vary by destination, route and service type.",
        "Payment methods and funding instructions are provided during account setup.",
        "Customers should review their account balances and call detail records regularly.",
      ],
      "Any changes to applicable rates or commercial terms will be communicated in accordance with the relevant service agreement and applicable law.",
      <>Billing disputes should be submitted to <a href={`mailto:${contact.billing}`} className={link}>{contact.billing}</a> with the relevant account and transaction details.</>,
    ],
  },
  {
    title: "Route Availability and Service Quality",
    body: [
      "LinkGlob works with network and interconnection partners to provide voice termination services.",
      "Customers acknowledge that telecommunications services may be affected by:",
      [
        "Carrier network availability.",
        "Internet connectivity.",
        "Destination network conditions.",
        "Regulatory restrictions.",
        "Network maintenance.",
        "Events beyond reasonable operational control.",
      ],
      "Standard and Premium route classifications describe available service options and do not constitute an unconditional guarantee of call completion, CLI presentation or uninterrupted service.",
      "Customers are encouraged to test routes before production deployment.",
    ],
  },
  {
    title: "Acceptable Use",
    body: [
      "Customers must use LinkGlob services in compliance with applicable laws, regulations and contractual requirements.",
      "Prohibited activities include:",
      [
        "Fraudulent or unlawful calling activity.",
        "Unauthorized traffic generation.",
        "Illegal robocalling or spam calling.",
        "Deceptive caller identification practices.",
        "Unauthorized or misleading CLI presentation.",
        "Traffic intended to damage or disrupt telecommunications networks.",
        "Any activity violating applicable telecommunications regulations.",
      ],
      "LinkGlob may investigate suspicious activity and restrict or suspend affected services where reasonably necessary or legally required.",
    ],
  },
  {
    title: "Regulatory Compliance",
    body: [
      "Customers are responsible for ensuring that their use of telecommunications services complies with applicable laws and regulations.",
      "This includes requirements relating to:",
      [
        "Caller identification.",
        "Robocall mitigation.",
        "STIR/SHAKEN, where applicable.",
        "Customer authorization.",
        "Telecommunications marketing.",
        "Privacy and data protection.",
        "Applicable calling restrictions.",
      ],
      "Customers must not use LinkGlob services to facilitate unlawful communications.",
    ],
  },
  {
    title: "Customer Responsibility",
    body: [
      "Customers are responsible for the traffic originating from their accounts and for ensuring that their users, systems and equipment are appropriately configured.",
      "Customers must take reasonable measures to prevent unauthorized traffic and protect their credentials and network infrastructure.",
    ],
  },
  {
    title: "Suspension and Termination",
    body: [
      "LinkGlob may suspend or terminate services where reasonably necessary, including in cases involving:",
      [
        "Non-payment.",
        "Breach of these terms or an applicable agreement.",
        "Fraudulent or unlawful traffic.",
        "Security incidents.",
        "Regulatory or legal requirements.",
        "Material threats to network integrity.",
      ],
      "Where reasonably practicable and legally permitted, customers will be notified of material service restrictions or termination.",
    ],
  },
  {
    title: "Emergency Calling",
    body: [
      "Unless expressly agreed in writing and supported by the relevant service configuration, LinkGlob's VoIP and wholesale voice services should not be assumed to provide emergency calling capabilities equivalent to traditional telephone services.",
      "Customers must independently verify emergency calling availability and limitations before deploying services for end users.",
    ],
  },
  {
    title: "Service Interruptions",
    body: [
      "LinkGlob will make reasonable operational efforts to maintain service availability and address reported technical issues.",
      "However, uninterrupted or error-free operation cannot be guaranteed.",
      "Maintenance, carrier outages, network incidents and other external events may affect service availability.",
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      "To the maximum extent permitted by applicable law, LinkGlob shall not be liable for indirect, incidental, special, punitive or consequential damages arising from the use or inability to use its services.",
      "Any limitations of liability applicable to a customer relationship will be governed by the relevant signed service agreement and applicable law.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "All website content, branding, logos, graphics and other intellectual property belonging to LinkGlob may not be reproduced, distributed or used without appropriate authorization.",
    ],
  },
  {
    title: "Privacy",
    body: [
      <>Personal information is handled in accordance with our <Link href="/privacy" className={link}>Privacy Policy</Link>.</>,
      "Please review the Privacy Policy for further information regarding data collection, processing, disclosure and retention.",
    ],
  },
  {
    title: "Changes to These Terms",
    body: [
      "LinkGlob may update these Terms & Conditions periodically.",
      "Updated terms will be published on this website with a revised effective date.",
    ],
  },
  {
    title: "Governing Law",
    body: ["These terms are governed by the laws of the State of California, United States, subject to applicable mandatory legal requirements."],
  },
];

export default function Page() {
  return (
    <LegalPage
      icon="document"
      title="Terms & Conditions"
      effective="December 15, 2026"
      intro={[
        "These Terms & Conditions govern access to and use of the LinkGlob website and the services provided by LinkGlob LLC (\"LinkGlob,\" \"we,\" \"our\" or \"us\").",
        "By accessing this website or using our services, you agree to the applicable terms.",
        "Where a separately signed service agreement, reseller agreement or interconnection agreement exists, that agreement will govern the relevant commercial and technical relationship to the extent of any conflict.",
      ]}
      sections={sections}
      contactTitle="Contact Information"
    />
  );
}
