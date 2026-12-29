"use client";

import { FormEvent, useState } from "react";
import { db } from "@/lib/data";

export default function RequestDataDeletionPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot field: real visitors leave this blank.
    if (String(data.get("website") || "").trim()) {
      setSuccess(true);
      setMessage("Your request has been received.");
      form.reset();
      return;
    }
    if (!db) {
      setMessage("The request form is temporarily unavailable. Please contact us on WhatsApp.");
      return;
    }

    const full_name = String(data.get("full_name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const details = String(data.get("details") || "").trim();

    if (full_name.length < 2 || full_name.length > 100) {
      setMessage("Please enter your full name.");
      return;
    }
    if (contact.length < 5 || contact.length > 120) {
      setMessage("Please enter the mobile number or email address registered with us.");
      return;
    }
    if (details.length > 1000) {
      setMessage("Additional details must be 1,000 characters or less.");
      return;
    }

    setBusy(true);
    setMessage("");
    let error: { message: string } | null = null;
    try {
      const result = await db.from("data_deletion_requests").insert({
        full_name,
        contact,
        reason: details,
        status: "pending",
      });
      error = result.error;
    } catch (err) {
      console.error("Data deletion request submission failed:", err);
      error = { message: "Network or unexpected submission error" };
    }
    setBusy(false);

    if (error) {
      setMessage("We could not submit your request right now. Please try again or contact us on WhatsApp.");
      return;
    }

    setSuccess(true);
    setMessage("Your data deletion request has been submitted. We will verify your identity using the contact details provided before processing it.");
    form.reset();
  }

  return (
    <main className="wrap rise max-w-3xl py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-gold">meSothing · Privacy</p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-5xl">Request Data Deletion</h1>
      <p className="mt-4 leading-7 text-neutral-300">
        Use this form to request deletion of personal information you have shared with meSothing.
        Please provide the name and mobile number or email address associated with your inquiry.
      </p>

      <form onSubmit={submit} className="mt-8 grid gap-4 border border-gold/30 bg-white/[.03] p-5 sm:p-8">
        <label className="grid gap-2 text-sm">
          Full name
          <input className="input" name="full_name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" />
        </label>
        <label className="grid gap-2 text-sm">
          Registered mobile number or email
          <input className="input" name="contact" autoComplete="email" required minLength={5} maxLength={120} placeholder="Mobile number or email used with meSothing" />
        </label>
        <label className="grid gap-2 text-sm">
          Additional details (optional)
          <textarea className="input min-h-28" name="details" maxLength={1000} placeholder="Any details that can help us identify your inquiry" />
        </label>
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button className="btn w-full sm:w-fit" disabled={busy}>{busy ? "Submitting..." : "Submit deletion request"}</button>
        {message && <p role="status" aria-live="polite" className={success ? "text-sm text-green-400" : "text-sm text-amber-300"}>{message}</p>}
      </form>

      <section className="mt-8 space-y-3 text-sm leading-6 text-neutral-400">
        <h2 className="text-lg font-semibold text-white">What happens next?</h2>
        <p>We will review the request and verify that it comes from the person associated with the information. After verification, we will process eligible deletion requests, subject to applicable legal or record-keeping requirements.</p>
        <p>Submitting this form records a request; it does not instantly delete information. If you need help, contact us on <a className="text-gold underline" href="https://wa.me/919950646443">WhatsApp at +91 9950646443</a>.</p>
        <p><a className="text-gold underline" href="/privacy-policy.html">Read our Privacy Policy</a>.</p>
      </section>
    </main>
  );
}
