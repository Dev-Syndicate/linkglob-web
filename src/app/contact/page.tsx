import type { Metadata } from "next";
import Image from "next/image";
import { IconTile, PageHero, Section, StepCards } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import heroImage from "../../../public/contact-hero.webp";
import officeImage from "../../../public/office.webp";
import { contact, services, solutions, tel } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact LinkGlob LLC in Folsom, CA for wholesale voice termination, reseller partnerships, business VoIP, technical support and billing.",
};

const departments = [
  { icon: "users", title: "Sales Enquiries", email: contact.sales, text: "For wholesale rates, route testing, reseller partnerships and new service enquiries." },
  { icon: "headset", title: "Technical Support", email: contact.support, text: "For SIP interconnection, routing issues and technical assistance." },
  { icon: "wallet", title: "Billing Support", email: contact.billing, text: "For prepaid balances, account funding and billing enquiries." },
] as const;

const link = "text-brand-600 hover:underline";

export default function Page() {
  return (
    <>
      <PageHero
        wideVisual
        visual={<Image src={heroImage} alt="" loading="eager" sizes="(min-width: 96rem) 736px, (min-width: 80rem) 608px, (min-width: 64rem) 480px, 576px" className="anim-float h-auto w-full" />}
        title="Contact LinkGlob"
        subtitle="Let's Discuss Your Voice Communication Requirements"
        intro={[
          "Looking for wholesale voice termination, SIP connectivity, reseller opportunities or business VoIP solutions?",
          "Our team is ready to understand your requirements and help you explore the available options.",
          "Contact the appropriate department below or submit an enquiry using our contact form.",
        ]}
      />
      <Section wide>
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <EnquiryForm
            to={contact.sales}
            title="Send Us an Enquiry"
            intro="Tell us a little about your business and the service you are interested in. Our team will review your request and respond using your preferred contact method."
            subject="Website enquiry"
            submit="Submit Your Enquiry"
            fields={[
              { label: "Name", autoComplete: "name", required: true },
              { label: "Company name", autoComplete: "organization", required: true },
              { label: "Email", type: "email", autoComplete: "email", required: true },
              { label: "Phone", type: "tel", autoComplete: "tel", required: true },
              { label: "Country", autoComplete: "country-name", required: true, wide: true },
              { label: "Service of interest", options: ["Wholesale test account", ...[...services, ...solutions].map((s) => s.label)], required: true },
              { label: "Preferred contact method", options: ["Email", "Phone"], required: true },
              { label: "Message", type: "textarea", required: true },
            ]}
          />
          <div className="flex flex-col gap-6">
            {/* grows so this column ends level with the form */}
            <div className="card relative min-h-64 grow overflow-hidden">
              <Image src={officeImage} alt="Brick office building at 80 Blue Ravine Rd, Folsom, California" fill sizes="(min-width: 64rem) 40vw, 95vw" className="object-cover object-[50%_20%]" />
            </div>
            <div className="card p-6">
              <h2 className="text-xl font-semibold tracking-tight text-ink">Our Contact Information</h2>
              <address className="mt-4 not-italic">
                <span className="font-semibold text-ink">{contact.company}</span>
                {[...contact.address, "United States"].map((l) => <span key={l} className="block">{l}</span>)}
                <span className="mt-3 block">Telephone: <a href={tel(contact.phone)} className={link}>{contact.phone}</a></span>
                <span className="block">Fax: {contact.fax}</span>
              </address>
            </div>
            <ul className="card space-y-5 p-6">
              {departments.map((d) => (
                <li key={d.email} className="flex gap-4">
                  <IconTile name={d.icon} />
                  <div>
                    <h3 className="font-semibold text-ink">{d.title}</h3>
                    <a href={`mailto:${d.email}`} className={link}>{d.email}</a>
                    <p className="mt-1 text-sm">{d.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section brand title="What Happens After You Submit an Enquiry">
        <StepCards
          steps={[
            { title: "Send the Email", text: "The form opens your email app with your details filled in. Send that email to reach our sales team." },
            { title: "We Review Your Requirements", text: "Our team reviews your request and responds using your preferred contact method." },
            { title: "Test or Discuss", text: "For wholesale test accounts, we coordinate the interconnection and route testing. For other services, we go through the available options with you." },
          ]}
        />
      </Section>
    </>
  );
}
