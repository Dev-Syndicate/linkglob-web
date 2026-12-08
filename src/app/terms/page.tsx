import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Prose, Section } from "@/components/blocks";
import { contact, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the LinkGlob LLC website and VoIP services.",
};

const h2 = "pt-6 text-2xl font-semibold tracking-tight text-ink";
const list = "list-disc space-y-2 pl-6";

// Template copy based on how the service works today; have it reviewed by the client's legal counsel before launch.
export default function Page() {
  return (
    <>
      <PageHero icon="check" title="Terms & Conditions" intro="Effective December 8, 2026. The terms for using our website and services." />
      <Section>
        <Prose>
          <p>
            These terms apply to the website and to the VoIP services provided by {contact.company} (&quot;Link
            Glob&quot;, &quot;we&quot;, &quot;us&quot;). By using our website or services you agree to them. A signed
            service agreement or interconnection agreement takes priority over these terms where they differ.
          </p>

          <h2 className={h2}>Our services</h2>
          <p>
            We provide wholesale voice termination, a reseller programme and business communication solutions. Route
            availability, coverage and quality tiers (such as Standard and Premium) can change as carrier networks
            change. Test accounts are offered so you can check routes on your own traffic before you commit.
          </p>

          <h2 className={h2}>Accounts</h2>
          <ul className={list}>
            <li>You must give accurate company and contact information and keep it up to date.</li>
            <li>You are responsible for the security of your account, credentials and equipment, and for all traffic sent through your account.</li>
          </ul>

          <h2 className={h2}>Prepaid billing</h2>
          <ul className={list}>
            <li>Services are prepaid. Calls are charged against your balance at the rates in effect when the call is made.</li>
            <li>Top-ups are made through PayPal or another method we agree with you.</li>
            <li>There are no minimum volume commitments.</li>
            <li>Rates may change; we will tell you about changes in advance through your account or by email.</li>
            <li>Billing questions must be raised with <a href={`mailto:${contact.emails[2].address}`} className="text-brand-600 hover:underline">{contact.emails[2].address}</a> within 30 days of the charge.</li>
          </ul>

          <h2 className={h2}>Acceptable use</h2>
          <p>You must not use our services for:</p>
          <ul className={list}>
            <li>Unlawful, fraudulent or abusive traffic, including robocalls or spam calls that break applicable law.</li>
            <li>Caller ID spoofing intended to deceive, or traffic that breaks STIR/SHAKEN or similar rules.</li>
            <li>Anything that harms our network, our partners or other customers.</li>
          </ul>
          <p>We may suspend or block traffic that breaks these rules, with or without notice.</p>

          <h2 className={h2}>Service quality and liability</h2>
          <p>
            We work to provide reliable, high-quality routes and 24×7 support, but services are provided &quot;as
            is&quot; and we do not guarantee uninterrupted or error-free service. To the extent allowed by law, our
            total liability is limited to the amount you paid us for the affected service in the 30 days before the
            claim, and we are not liable for indirect or consequential losses.
          </p>
          <p>
            Our services are not a replacement for traditional telephone service for emergency (911) calls unless
            agreed in writing.
          </p>

          <h2 className={h2}>Ending service</h2>
          <p>
            You can stop using our services at any time. We may suspend or end service for non-payment, breach of these
            terms or where required by law.
          </p>

          <h2 className={h2}>Website content</h2>
          <p>
            Content on this website is for general information and may change without notice. Our{" "}
            <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link> explains how we
            handle personal information.
          </p>

          <h2 className={h2}>Governing law</h2>
          <p>These terms are governed by the laws of the State of California, USA.</p>

          <h2 className={h2}>Contact us</h2>
          <p>
            {contact.company}, {contact.address}
            <br />
            Phone: <a href={tel(contact.phone)} className="text-brand-600 hover:underline">{contact.phone}</a>
            <br />
            Email: <a href={`mailto:${contact.emails[0].address}`} className="text-brand-600 hover:underline">{contact.emails[0].address}</a>
          </p>
        </Prose>
      </Section>
    </>
  );
}
