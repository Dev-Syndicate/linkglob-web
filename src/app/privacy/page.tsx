import type { Metadata } from "next";
import { PageHero, Prose, Section } from "@/components/blocks";
import { contact, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LinkGlob LLC collects, uses and protects personal information.",
};

const h2 = "pt-6 text-2xl font-semibold tracking-tight text-ink";
const list = "list-disc space-y-2 pl-6";

// Template copy based on how this site and service work today; have it reviewed by the client's legal counsel before launch.
export default function Page() {
  return (
    <>
      <PageHero icon="shield" title="Privacy Policy" intro="Effective December 8, 2026. How LinkGlob LLC handles your information." />
      <Section>
        <Prose>
          <p>
            {contact.company} (&quot;Link Glob&quot;, &quot;we&quot;, &quot;us&quot;) provides wholesale VoIP termination,
            reseller services and business communication solutions. This policy explains what personal information we
            collect, why we collect it and the choices you have.
          </p>

          <h2 className={h2}>Information we collect</h2>
          <ul className={list}>
            <li><strong className="text-ink">Contact details</strong> you send us by email, phone or our contact form, such as your name, company, phone number, email address and message.</li>
            <li><strong className="text-ink">Account information</strong> needed to set up an interconnection or test account, such as company details, technical contacts and IP addresses.</li>
            <li><strong className="text-ink">Service records</strong> created when you use our network, such as call detail records (CDRs), routing data and balance history.</li>
            <li><strong className="text-ink">Payment information</strong> for prepaid top-ups. Payments are processed by PayPal; we do not receive or store your full card or bank details.</li>
          </ul>

          <h2 className={h2}>How we use it</h2>
          <ul className={list}>
            <li>To answer enquiries and provide quotes.</li>
            <li>To set up, operate, monitor and support your services.</li>
            <li>To bill your account and manage your prepaid balance.</li>
            <li>To prevent fraud, protect our network and meet legal and regulatory obligations.</li>
          </ul>
          <p>We do not sell your personal information.</p>

          <h2 className={h2}>Our website</h2>
          <p>
            This website does not use advertising or analytics cookies. The contact form opens your own email app with
            your message filled in; nothing is stored by the website itself. Our hosting provider may keep standard
            server logs (such as IP address and browser type) for security and reliability.
          </p>

          <h2 className={h2}>Sharing</h2>
          <p>We share information only when needed to run our services:</p>
          <ul className={list}>
            <li>With carriers and interconnect partners, to route and complete your calls.</li>
            <li>With service providers such as PayPal and our hosting provider, under their own privacy terms.</li>
            <li>With authorities when required by law or to protect our rights and users.</li>
          </ul>

          <h2 className={h2}>Retention and security</h2>
          <p>
            We keep information for as long as your account is active and as long as needed afterwards for billing,
            legal and regulatory purposes. We use reasonable technical and organisational measures to protect it, but
            no system is completely secure.
          </p>

          <h2 className={h2}>Your choices and rights</h2>
          <p>
            You can ask us to access, correct or delete your personal information, subject to legal record-keeping
            requirements. California residents may have additional rights under the California Consumer Privacy Act
            (CCPA). We will not discriminate against you for using these rights.
          </p>

          <h2 className={h2}>Changes to this policy</h2>
          <p>We may update this policy from time to time. The effective date at the top shows when it last changed.</p>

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
