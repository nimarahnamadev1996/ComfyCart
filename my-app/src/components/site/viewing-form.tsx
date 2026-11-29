"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import toast from "react-hot-toast";

export default function ViewingForm({
  propertyName,
  agentName,
}: {
  propertyName: string;
  agentName: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");

  return (
    <form
      id="viewing"
      className="scroll-mt-28 rounded-[24px] border border-navy/10 bg-white p-7"
      onSubmit={(event) => {
        event.preventDefault();
        toast.success(
          `Viewing requested — ${agentName} will confirm ${date || "your visit"} with you shortly.`,
        );
        setName("");
        setPhone("");
        setDate("");
      }}
    >
      <h2 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-navy">
        Schedule a viewing
      </h2>
      <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
        Private appointments for {propertyName}, seven days a week.
      </p>

      <div className="mt-5 space-y-3">
        <div>
          <label htmlFor="viewing-name" className="sr-only">
            Full name
          </label>
          <input
            id="viewing-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Full name"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="viewing-phone" className="sr-only">
            Phone number
          </label>
          <input
            id="viewing-phone"
            required
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Phone number"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="viewing-date" className="sr-only">
            Preferred date
          </label>
          <div className="relative">
            <input
              id="viewing-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="field pr-10"
            />
            <CalendarDays
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/35"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-navy px-6 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-navy-soft"
      >
        Request viewing
      </button>
    </form>
  );
}
