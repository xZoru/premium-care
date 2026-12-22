"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Enquiry could not be sent");

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full border-0 border-b border-navy/30 bg-transparent py-3 text-ink placeholder:text-navy/50 focus:border-sky focus:outline-none focus:ring-0";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="hidden" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="block"><span className="sr-only">Your name</span>
        <input name="name" required placeholder="Your name" className={field} /></label>
      <label className="block"><span className="sr-only">Email address</span>
        <input name="email" type="email" required placeholder="Email address" className={field} /></label>
      <label className="block"><span className="sr-only">Phone number</span>
        <input name="phone" type="tel" placeholder="Phone number" className={field} /></label>
      <label className="block"><span className="sr-only">Your message</span>
        <textarea name="message" required rows={3} placeholder="How can we help?" className={field} /></label>
      <button disabled={status === "sending"} className="rounded-full bg-sun px-7 py-3 font-medium text-navy-deep transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "sent" && <p role="status" className="text-sm text-navy">Thanks. Your enquiry has been sent, and we’ll be in touch soon.</p>}
      {status === "error" && <p role="alert" className="text-sm text-red-700">Sorry, we couldn’t send your enquiry. Please try again or email info@premiumcarepng.com.</p>}
    </form>
  );
}
