import { db } from "../../../../db";
import { leads } from "../../../../db/schema";

const SOURCES = new Set(["callback-form", "service-order", "ai-chat", "ai-voice"]);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields, people don't.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const service = clean(body.service, 160);
  const message = clean(body.message, 1000) || null;
  const source = SOURCES.has(String(body.source)) ? String(body.source) : "callback-form";
  const language = body.language === "ur" ? "ur" : "en";

  const digits = phone.replace(/\D/g, "");
  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (digits.length < 10 || digits.length > 14) {
    return Response.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (service.length < 2) {
    return Response.json({ ok: false, error: "Please choose a service." }, { status: 400 });
  }

  try {
    const [row] = await db
      .insert(leads)
      .values({ name, phone, service, message, source, language })
      .returning({ id: leads.id });
    return Response.json({ ok: true, id: row.id });
  } catch (err) {
    console.error("Failed to save lead", err);
    return Response.json({ ok: false, error: "Could not save your request." }, { status: 500 });
  }
}
