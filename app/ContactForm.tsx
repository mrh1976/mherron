"use client";

import { useState } from "react";

const field =
  "w-full rounded-[6px] border border-white/15 bg-[#0a1220] px-4 py-3.5 text-[15px] text-white placeholder:text-white/40 focus:border-[#e8a838] focus:outline-none disabled:opacity-50";
const label = "mb-2 block text-[14px] font-semibold text-white";

export default function ContactForm() {
  const [data, setData] = useState({ name: "", email: "", company: "", website: "", help: "", challenge: "", budget: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData({ ...data, [e.target.name]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company,
          website: data.website,
          challenge: data.challenge,
          budget: data.budget,
          message: `Looking for help with: ${data.help}\n\nMarketing Challenge: ${data.challenge}\n\nBudget: ${data.budget}\n\nCompany: ${data.company}\n\nWebsite: ${data.website || "not provided"}`,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        // GA4 conversion, mark generate_lead as a key event in Google Analytics
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.("event", "generate_lead", { form: "contact", help: data.help || "unspecified", budget: data.budget || "unspecified", page: window.location.pathname });
        setMsg("Thanks for reaching out. I'll review your note and reply within one business day.");
        setData({ name: "", email: "", company: "", website: "", help: "", challenge: "", budget: "" });
      } else {
        setStatus("error");
        setMsg(json.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMsg("Failed to send. Please try again.");
    }
  }

  const busy = status === "loading";
  return (
    <form onSubmit={onSubmit} className="rounded-[10px] border border-white/10 bg-[#0f1a2e] p-6 sm:p-9">
      <h3 className="mb-6 font-[family-name:var(--font-display)] text-[26px] font-bold">Start the conversation</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="n-name" className={label}>Name *</label>
          <input id="n-name" name="name" required disabled={busy} value={data.name} onChange={onChange} placeholder="Your full name" className={field} />
        </div>
        <div>
          <label htmlFor="n-email" className={label}>Email *</label>
          <input id="n-email" name="email" type="email" required disabled={busy} value={data.email} onChange={onChange} placeholder="you@company.com" className={field} />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="n-company" className={label}>Company *</label>
        <input id="n-company" name="company" required disabled={busy} value={data.company} onChange={onChange} placeholder="Your company name" className={field} />
      </div>
      <div className="mt-5">
        <label htmlFor="n-website" className={label}>Website</label>
        <input id="n-website" name="website" type="text" inputMode="url" autoComplete="url" disabled={busy} value={data.website} onChange={onChange} placeholder="yourcompany.com" className={field} />
      </div>
      <div className="mt-5">
        <label htmlFor="n-help" className={label}>What can I help with? *</label>
        <select id="n-help" name="help" required disabled={busy} value={data.help} onChange={onChange} className={field}>
          <option value="">Select one</option>
          <option>Fractional CMO</option>
          <option>A defined project</option>
          <option>Advisory</option>
          <option>AI integration and automation</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="mt-5">
        <label htmlFor="n-challenge" className={label}>Tell me about the challenge *</label>
        <textarea id="n-challenge" name="challenge" rows={4} required disabled={busy} value={data.challenge} onChange={onChange} placeholder="Briefly describe what you're trying to accomplish" className={`${field} resize-none`} />
      </div>
      <div className="mt-5">
        <label htmlFor="n-budget" className={label}>Approximate monthly marketing budget *</label>
        <select id="n-budget" name="budget" required disabled={busy} value={data.budget} onChange={onChange} className={field}>
          <option value="">Select a range</option>
          <option>Under $5K</option>
          <option>$5K - $15K</option>
          <option>$15K - $50K</option>
          <option>$50K+</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={busy}
        className="mt-7 flex w-full items-center justify-center gap-3 rounded-[6px] bg-[#e8a838] px-6 py-4 text-[17px] font-semibold text-[#0a1220] transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {busy ? "Sending..." : "Start the Conversation"}
        {!busy && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        )}
      </button>
      <p role="status" className={`mt-4 text-center text-[14px] ${status === "error" ? "text-red-400" : "text-white/70"}`}>
        {msg || "I'll reply within one business day."}
      </p>
    </form>
  );
}
