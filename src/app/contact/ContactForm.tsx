"use client";

import { useState } from "react";

// shortcut: opens the visitor's mail client (no backend, so nothing is lost silently); swap for a server action + email provider when the client picks one.
export function ContactForm({ to }: { to: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input = "mt-1 w-full rounded-lg border border-brand-100 bg-surface px-4 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";

  return (
    <form onSubmit={onSubmit} onReset={() => setSent(false)} className="card space-y-5 p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">Contact form</h2>
      <label className="block text-sm font-medium text-ink">
        Name
        <input name="name" required minLength={2} autoComplete="name" className={input} />
      </label>
      <label className="block text-sm font-medium text-ink">
        Phone
        <input name="phone" type="tel" required pattern="[+0-9 ()\-]{7,20}" title="Enter a valid phone number" autoComplete="tel" className={input} />
      </label>
      <label className="block text-sm font-medium text-ink">
        Email
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className="block text-sm font-medium text-ink">
        Message
        <textarea name="message" required minLength={10} rows={5} className={input} />
      </label>
      <div className="flex gap-3">
        <button type="submit" className="rounded-full bg-brand-600 px-6 py-3 font-medium text-on-brand shadow-lg shadow-brand-600/25 hover:bg-brand-700">Submit</button>
        <button type="reset" className="rounded-full border border-brand-200 bg-surface px-6 py-3 font-medium text-ink hover:bg-brand-50">Reset</button>
      </div>
      {sent && (
        <p role="status" className="rounded-lg bg-brand-50 p-4 text-sm text-brand-700">
          Your email app should now open with your message. Send it there and we will be in touch soon.
        </p>
      )}
    </form>
  );
}
