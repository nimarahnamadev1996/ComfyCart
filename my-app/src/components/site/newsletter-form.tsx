"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");

  return (
    <form
      className="relative mt-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (!email.trim()) {
          toast.error("Please enter your email address");
          return;
        }
        toast.success("Thank you — you're subscribed to the Horizon letter");
        setEmail("");
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Your email address"
        className="h-14 w-full rounded-full border border-white/15 bg-white/[0.06] pl-6 pr-16 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe to the newsletter"
        className="absolute right-1.5 top-1.5 inline-flex size-11 items-center justify-center rounded-full bg-gold text-navy transition-colors duration-300 hover:bg-gold-soft"
      >
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
