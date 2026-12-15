import { NextRequest, NextResponse } from "next/server";

/**
 * Lead intake for both funnels.
 * Forwards to the Google Sheet through a Google Apps Script web app
 * (docs/leads-apps-script.gs). Configure in Vercel:
 *   LEADS_WEBHOOK_URL  Apps Script deployment URL
 *   LEADS_TOKEN        shared secret, same value in the script
 *   ADMIN_PASSWORD     password for /admin
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || (body.type !== "training" && body.type !== "patient")) {
    return NextResponse.json({ ok: false, error: "Invalid lead" }, { status: 400 });
  }
  const lead = {
    ...body,
    date: new Date().toISOString(),
    source: body.source || "website",
    status: "New",
  };
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) {
    // Not connected yet: accept so the visitor flow never breaks,
    // but report clearly in the response for debugging.
    return NextResponse.json({ ok: true, stored: false, reason: "LEADS_WEBHOOK_URL not set" });
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: process.env.LEADS_TOKEN || "", lead }),
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json({ ok: true, stored: Boolean(data.ok), priority: Boolean(data.priority) });
  } catch {
    return NextResponse.json({ ok: true, stored: false, reason: "webhook unreachable" });
  }
}

export async function GET(req: NextRequest) {
  const password = req.headers.get("x-admin-password") || "";
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: true, training: [], patient: [], connected: false });
  try {
    const res = await fetch(`${url}?token=${encodeURIComponent(process.env.LEADS_TOKEN || "")}`);
    const data = await res.json().catch(() => ({}));
    return NextResponse.json({ ok: true, connected: true, training: data.training || [], patient: data.patient || [] });
  } catch {
    return NextResponse.json({ ok: true, connected: false, training: [], patient: [] });
  }
}
