"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="rounded-[26px] border border-navy/10 bg-white p-7 sm:p-9"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        toast.success("Thank you — an advisor will be in touch within one working day.");
        form.reset();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            placeholder="Jane Whitfield"
            className="field mt-2"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            className="field mt-2"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="(555) 000-0000"
            className="field mt-2"
          />
        </div>
        <div>
          <label
            htmlFor="contact-interest"
            className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
          >
            I'm interested in
          </label>
          <select
            id="contact-interest"
            name="interest"
            defaultValue="buying"
            className="field mt-2"
          >
            <option value="buying">Buying a home</option>
            <option value="selling">Selling a property</option>
            <option value="investing">Investment advisory</option>
            <option value="valuation">A valuation</option>
            <option value="other">Something else</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-ink/45"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us a little about what you're looking for."
          className="field mt-2 resize-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-8 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-navy-soft"
        >
          Send message
        </button>
        <p className="text-[12px] text-ink/45">
          {sent
            ? "Message sent — we'll reply within one working day."
            : "We reply to every enquiry within one working day."}
        </p>
      </div>
    </form>
  );
}
