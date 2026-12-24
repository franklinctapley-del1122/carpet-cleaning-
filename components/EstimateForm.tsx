"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

const services = [
  ["residential-carpet-cleaning", "Residential Carpet Cleaning"],
  ["area-rug-cleaning", "Area Rug Cleaning"],
  ["pet-stain-odor-removal", "Pet Stain & Odor Removal"],
  ["carpet-protection", "Carpet & Fiber Protector"],
  ["tile-grout-cleaning", "Tile & Grout Cleaning"],
  ["natural-stone-cleaning", "Natural Stone Cleaning"],
  ["grout-sealing", "Grout Sealing"],
  ["upholstery-cleaning", "Upholstery Cleaning"],
  ["hardwood-floor-cleaning", "Hardwood Floor Cleaning"],
  ["commercial-carpet-cleaning", "Commercial Carpet Cleaning"],
  ["leather-cleaning", "Leather Cleaning"],
];

type EstimateFormProps = { compact?: boolean; defaultLocation?: string; defaultService?: string };

export default function EstimateForm({ compact = false, defaultLocation = "", defaultService = "" }: EstimateFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your request.");
      setState("success");
      setMessage("Thanks! Your estimate request has been sent. Our team will follow up.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-[24px] ${compact ? "border-0 bg-white p-0" : "border border-slate-200 bg-sand p-6 sm:p-9"}`}>
      <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        <label className="text-sm font-bold text-ink">Your name<input required minLength={2} maxLength={100} name="name" autoComplete="name" placeholder="Full name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label>
        <label className="text-sm font-bold text-ink">Phone number<input required minLength={7} maxLength={30} name="phone" type="tel" autoComplete="tel" placeholder="Phone number" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label>
        <label className="text-sm font-bold text-ink">{compact ? "ZIP code" : "City / ZIP code"}<input required minLength={2} maxLength={120} name="location" autoComplete="postal-code" defaultValue={defaultLocation} placeholder={compact ? "ZIP code (e.g. 83642)" : "City and ZIP code"} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label>
        {defaultService ? <input type="hidden" name="service" value={defaultService}/> : <label className="text-sm font-bold text-ink">Service needed<select name="service" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"><option value="" disabled>Select a service</option>{services.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>}
      </div>
      {!compact && <label className="mt-5 block text-sm font-bold text-ink">Project details<textarea name="details" maxLength={3000} rows={4} placeholder="Rooms, surfaces, stains, approximate size and preferred timing" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 font-normal"/></label>}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <button type="submit" disabled={state === "sending"} className="mt-6 w-full rounded-full bg-forest px-6 py-4 font-extrabold text-white disabled:cursor-wait disabled:opacity-60">{state === "sending" ? "Sending request..." : compact ? "Get My Free Estimate" : "Send Estimate Request"}</button>
      {message && <p role="status" aria-live="polite" className={`mt-4 text-center text-sm font-semibold ${state === "success" ? "text-forest" : "text-red-700"}`}>{message}</p>}
      <p className="mt-3 text-center text-xs text-slate-500">Your details are used only to respond to your estimate request.</p>
    </form>
  );
}
