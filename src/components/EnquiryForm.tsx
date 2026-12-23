"use client";

import Link from "next/link";
import { useState } from "react";

type Field = {
  /** also the line label in the email */
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  /** renders a dropdown */
  options?: string[];
  required?: boolean;
  autoComplete?: string;
  /** full row */
  wide?: boolean;
};

const input = "mt-1 w-full rounded-xl border border-brand-300/70 bg-surface/70 px-4 py-2.5 transition-colors hover:border-brand-500 focus:border-brand-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-300/60";

function Control({ label, type = "text", options, required, autoComplete }: Field) {
  if (options)
    return (
      <select name={label} required={required} defaultValue="" className={input}>
        <option value="" disabled hidden>Select an option</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    );
  // maxLength: mail apps drop or cut very long mailto links
  if (type === "textarea") return <textarea name={label} required={required} rows={5} maxLength={1000} className={input} />;
  return (
    <input
      name={label}
      type={type}
      required={required}
      maxLength={150}
      autoComplete={autoComplete}
      // ( ) must be escaped: browsers drop the whole pattern otherwise
      {...(type === "tel" && { pattern: "[+0-9 \\(\\)\\-]{7,20}", title: "Enter a valid phone number" })}
      className={input}
    />
  );
}

// shortcut: opens the visitor's mail client (no backend, so nothing is lost silently); swap for a server action + email provider when the client picks one.
export function EnquiryForm({ to, title, intro, subject, submit, fields }: {
  to: string;
  title: string;
  intro?: string;
  /** email subject line */
  subject: string;
  submit: string;
  fields: Field[];
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = fields.map(({ label }) => `${label}: ${f.get(label) ?? ""}`).join("\r\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} onReset={() => setSent(false)} className="glass p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      {intro && <p className="mt-3">{intro}</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.label} className={`block text-sm font-medium text-ink ${f.type === "textarea" || f.options || f.wide ? "sm:col-span-2" : ""}`}>
            {f.label}
            {!f.required && <span className="font-normal text-body"> (optional)</span>}
            <Control {...f} />
          </label>
        ))}
      </div>
      <p className="mt-6 text-sm">
        We use the details you send to respond to your enquiry, as described in our{" "}
        <Link href="/privacy" className="text-brand-700 underline">Privacy Policy</Link>.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">{submit}</button>
        <button type="reset" className="rounded-full border border-brand-300/70 bg-surface/70 px-6 py-3 font-medium text-ink hover:bg-surface">Reset</button>
      </div>
      <p className="mt-4 text-sm">
        Submitting opens your email app with the message filled in. You can also write to{" "}
        <a href={`mailto:${to}`} className="text-brand-700 underline">{to}</a>.
      </p>
      {sent && (
        <p role="status" className="mt-5 rounded-xl bg-surface/90 p-4 text-sm text-brand-700">
          Your email app should now open with your message. Send it there and we will be in touch soon.
        </p>
      )}
    </form>
  );
}
