"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icons";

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

const button = "rounded-full px-6 py-3 font-medium";

/** Two looks for the same form. The glass-* utilities are in globals.css. */
const looks = {
  plain: {
    stage: "contents",
    form: "glass p-6 sm:p-8",
    title: "text-2xl",
    grid: "gap-5",
    link: "text-brand-700",
    label: "",
    input: "mt-1 w-full rounded-xl border border-brand-300/70 bg-surface/70 px-4 py-2.5 transition-colors hover:border-brand-500 focus:border-brand-500 focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-300/60",
    submit: `${button} bg-brand-600 text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700`,
    reset: `${button} border border-brand-300/70 bg-surface/70 text-ink hover:bg-surface`,
    sent: "rounded-xl bg-surface/90",
  },
  frosted: {
    stage: "glass-stage",
    form: "glass-panel p-5 text-ink sm:px-7",
    title: "text-2xl sm:text-3xl",
    grid: "gap-4",
    link: "font-medium text-ink",
    label: "",
    input: "glass-chip glass-field mt-1 w-full px-4 py-2.5 font-normal text-ink",
    submit: `${button} glass-submit group inline-flex items-center justify-center gap-2 text-on-brand focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-600 max-sm:w-full`,
    reset: `${button} glass-chip glass-reset text-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-600 max-sm:w-full`,
    sent: "glass-chip rounded-2xl font-medium",
  },
};

function Control({ label, type = "text", options, required, autoComplete, className: input }: Field & { className: string }) {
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
export function EnquiryForm({ to, title, intro, subject, submit, fields, look = "plain" }: {
  to: string;
  title: string;
  intro?: string;
  /** email subject line */
  subject: string;
  submit: string;
  fields: Field[];
  look?: keyof typeof looks;
}) {
  const c = looks[look];
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = fields.map(({ label }) => `${label}: ${f.get(label) ?? ""}`).join("\r\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className={c.stage}>
      <form onSubmit={onSubmit} onReset={() => setSent(false)} className={c.form}>
        <h2 className={`${c.title} flex items-center gap-3 font-semibold tracking-tight text-ink`}>
          {look === "frosted" && (
            <span className="glass-chip flex size-10 shrink-0 items-center justify-center rounded-full text-brand-700 max-sm:hidden">
              <Icon name="mail" className="size-5" />
            </span>
          )}
          {title}
        </h2>
        {intro && <p className="mt-3">{intro}</p>}
        <div className={`mt-6 grid ${c.grid} sm:grid-cols-2`}>
          {fields.map((f) => (
            <label key={f.label} className={`block text-sm font-medium text-ink ${c.label} ${f.type === "textarea" || f.options || f.wide ? "sm:col-span-2" : ""}`}>
              {f.label}
              {!f.required && <span className="font-normal text-body"> (optional)</span>}
              <Control {...f} className={c.input} />
            </label>
          ))}
        </div>
        <p className="mt-6 text-sm">
          We use the details you send to respond to your enquiry, as described in our{" "}
          <Link href="/privacy" className={`${c.link} underline`}>Privacy Policy</Link>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className={c.submit}>
            {submit}
            {look === "frosted" && <Icon name="arrowRight" className="size-4 transition-transform duration-250 motion-safe:group-hover:translate-x-1" />}
          </button>
          <button type="reset" className={c.reset}>Reset</button>
        </div>
        <p className="mt-4 text-sm">
          Submitting opens your email app with the message filled in. You can also write to{" "}
          <a href={`mailto:${to}`} className={`${c.link} underline`}>{to}</a>.
        </p>
        {sent && (
          <p role="status" className={`mt-5 p-4 text-sm text-brand-700 ${c.sent}`}>
            Your email app should now open with your message. Send it there and we will be in touch soon.
          </p>
        )}
      </form>
    </div>
  );
}
