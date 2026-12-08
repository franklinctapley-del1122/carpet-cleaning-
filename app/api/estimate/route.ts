import { NextResponse } from "next/server";

const allowedServices = new Set([
  "residential-carpet-cleaning", "area-rug-cleaning", "pet-stain-odor-removal",
  "carpet-protection", "tile-grout-cleaning", "natural-stone-cleaning",
  "grout-sealing", "upholstery-cleaning", "hardwood-floor-cleaning",
  "commercial-carpet-cleaning", "leather-cleaning",
]);

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });
    const name = clean(body.name, 100);
    const phone = clean(body.phone, 30);
    const location = clean(body.location, 120);
    const service = clean(body.service, 80);
    const details = clean(body.details, 3000);

    if (name.length < 2 || phone.length < 7 || location.length < 2 || !allowedServices.has(service)) {
      return NextResponse.json({ error: "Please complete all required fields correctly." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
      return NextResponse.json({ error: "The estimate form is temporarily unavailable. Please try again later." }, { status: 503 });
    }

    const serviceName = service.replaceAll("-", " ");
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: ["franklinctapley@gmail.com"],
        subject: `New Idaho Carpet Care estimate request — ${name}`,
        reply_to: undefined,
        text: [
          "New estimate request from idahocarpetcare.com",
          "",
          `Name: ${name}`,
          `Phone: ${phone}`,
          `City / ZIP: ${location}`,
          `Service: ${serviceName}`,
          `Project details: ${details || "Not provided"}`,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      console.error("Estimate email provider error:", await emailResponse.text());
      return NextResponse.json({ error: "We couldn't send your request right now. Please try again shortly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Estimate submission error:", error);
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
