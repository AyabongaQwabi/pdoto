import { NextResponse } from "next/server";
import { catalogue } from "@/data/catalog";
import { sendEmail } from "@/lib/email";
import { kvGet, kvSet } from "@/lib/kv";
import type { Order } from "@/lib/orders";
import { verifyYocoWebhook, YOCO_APP } from "@/lib/yoco";
import { notifyOwner } from "@/lib/whatsapp";

type YocoEvent = {
  type?: string;
  payload?: { amount?: number; currency?: string; metadata?: { app?: string; checkoutId?: string } };
};

export async function POST(request: Request) {
  const raw = await request.text();
  if (!verifyYocoWebhook(raw, request.headers)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(raw) as YocoEvent;
  const { amount, currency, metadata } = event.payload ?? {};
  const checkoutId = metadata?.checkoutId;
  if (event.type !== "payment.succeeded" || metadata?.app !== YOCO_APP || !checkoutId) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const order = await kvGet<Order>(`order:${checkoutId}`);
  if (!order || order.status === "fulfilled") return NextResponse.json({ ok: true, idempotent: true });
  if (amount !== order.amountZAR * 100 || currency !== "ZAR") {
    console.error("Yoco amount does not match the order", checkoutId);
    return NextResponse.json({ ok: true, ignored: true });
  }

  const release = catalogue.find((item) => item.slug === order.releaseSlug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "http://localhost:3000";
  const purchasedTrack = release?.tracks.find((track) => track.title === order.trackTitle);
  const projectLink = release?.projectBlobKey || null;
  const links = release ? [purchasedTrack?.fullTrackBlobKey || projectLink || release.externalUrl || `/music/${release.slug}`].map((link) => encodeURI(link.startsWith("http") ? link : `${siteUrl}${link}`)) : [];
  const fulfilled: Order = { ...order, status: "fulfilled", downloadLinks: links, fulfilledAt: new Date().toISOString() };
  await kvSet(`order:${checkoutId}`, fulfilled);
  await sendEmail({
    to: order.email,
    subject: "Your PdotO download links",
    html: `<div style="font-family:Arial,sans-serif"><h1 style="font-family:Georgia,serif">PdotO purchase fulfilled</h1><ul>${links.map((link) => `<li><a href="${link}">${link}</a></li>`).join("")}</ul></div>`
  });

  await notifyOwner(
    `PdotO: paid R${order.amountZAR} for ${order.trackTitle || order.releaseSlug}\n${order.email}`,
    `pdoto:${checkoutId}`,
  );

  return NextResponse.json({ ok: true });
}
