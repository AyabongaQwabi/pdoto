import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { catalogue } from "@/data/catalog";
import { sendEmail } from "@/lib/email";
import { kvGet, kvSet } from "@/lib/kv";
import type { Order } from "@/lib/orders";

function verifySignature(raw: string, signature: string | null) {
  const secret = process.env.YOCO_WEBHOOK_SECRET;
  if (!secret) return true;
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const given = signature.replace("sha256=", "");
  return timingSafeEqual(Buffer.from(expected), Buffer.from(given));
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (!verifySignature(raw, request.headers.get("webhook-signature") || request.headers.get("yoco-signature"))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(raw) as { payload?: { metadata?: { checkoutId?: string } }; checkoutId?: string };
  const checkoutId = event.payload?.metadata?.checkoutId || event.checkoutId;
  if (!checkoutId) return NextResponse.json({ ok: true });

  const order = await kvGet<Order>(`order:${checkoutId}`);
  if (!order || order.status === "fulfilled") return NextResponse.json({ ok: true, idempotent: true });

  const release = catalogue.find((item) => item.slug === order.releaseSlug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "http://localhost:3000";
  const purchasedTrack = release?.tracks.find((track) => track.title === order.trackTitle);
  const projectLink = release?.projectBlobKey || null;
  const links = release ? [purchasedTrack?.fullTrackBlobKey || projectLink || release.externalUrl || `/music/${release.slug}`].map((link) => link.startsWith("http") ? link : `${siteUrl}${link}`) : [];
  const fulfilled: Order = { ...order, status: "fulfilled", downloadLinks: links, fulfilledAt: new Date().toISOString() };
  await kvSet(`order:${checkoutId}`, fulfilled);
  await sendEmail({
    to: order.email,
    subject: "Your PdotO download links",
    html: `<div style="font-family:Arial,sans-serif"><h1 style="font-family:Georgia,serif">PdotO purchase fulfilled</h1><p>Your download links expire after 7 days.</p><ul>${links.map((link) => `<li><a href="${link}">${link}</a></li>`).join("")}</ul></div>`
  });

  return NextResponse.json({ ok: true });
}
