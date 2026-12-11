"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\nName: ${d.get("name")}\nPhone: ${d.get("phone")}`;
    window.location.href = `mailto:info@premiumcarepng.com?subject=${encodeURIComponent(
      "Enquiry from " + d.get("name")
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "w-full border-0 border-b border-navy/30 bg-transparent py-3 text-ink placeholder:text-navy/50 focus:border-sky focus:outline-none focus:ring-0";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block"><span className="sr-only">Your name</span>
        <input name="name" required placeholder="Your name" className={field} /></label>
      <label className="block"><span className="sr-only">Phone number</span>
        <input name="phone" type="tel" placeholder="Phone number" className={field} /></label>
      <label className="block"><span className="sr-only">Your message</span>
        <textarea name="message" required rows={3} placeholder="How can we help?" className={field} /></label>
      <button className="rounded-full bg-sun px-7 py-3 font-medium text-navy-deep transition hover:brightness-95">
        Send enquiry
      </button>
      {sent && <p role="status" className="text-sm text-navy">Your email app should open with the enquiry ready to send.</p>}
    </form>
  );
}
