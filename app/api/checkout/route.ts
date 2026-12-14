import { NextResponse } from "next/server";
import { z } from "zod";
import { kvSet } from "@/lib/kv";
import { resolvePurchase, type Order } from "@/lib/orders";
import { YOCO_APP } from "@/lib/yoco";

const schema = z.object({
  email: z.string().email(),
  releaseSlug: z.string().min(1),
  trackTitle: z.string().optional()
});

export async function POST(request: Request) {
  const form = Object.fromEntries(await request.formData());
  const parsed = schema.safeParse(form);
  if (!parsed.success) return NextResponse.json({ error: "Invalid checkout request" }, { status: 400 });

  const purchase = resolvePurchase(parsed.data.releaseSlug, parsed.data.trackTitle);
  if (!purchase) return NextResponse.json({ error: "Item is not available for purchase" }, { status: 400 });

  // Never take money in production that we could not record or confirm.
  const { YOCO_SECRET_KEY, YOCO_WEBHOOK_SECRET, KV_REST_API_URL, KV_REST_API_TOKEN, NODE_ENV } = process.env;
  if (NODE_ENV === "production" && !(YOCO_SECRET_KEY && YOCO_WEBHOOK_SECRET && KV_REST_API_URL && KV_REST_API_TOKEN)) {
    return NextResponse.json({ error: "Purchases are not available right now" }, { status: 503 });
  }

  const checkoutId = `local_${crypto.randomUUID()}`;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || new URL(request.url).origin;
  const order: Order = {
    checkoutId,
    email: parsed.data.email,
    releaseSlug: parsed.data.releaseSlug,
    trackTitle: parsed.data.trackTitle,
    amountZAR: purchase.amount,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  await kvSet(`order:${checkoutId}`, order);

  if (!process.env.YOCO_SECRET_KEY) {
    return NextResponse.redirect(`${siteUrl}/music/thank-you?checkoutId=${checkoutId}&demo=1`, 303);
  }

  const response = await fetch("https://payments.yoco.com/api/checkouts", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.YOCO_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: purchase.amount * 100,
      currency: "ZAR",
      successUrl: `${siteUrl}/music/thank-you?checkoutId=${checkoutId}`,
      cancelUrl: `${siteUrl}/music/${parsed.data.releaseSlug}`,
      metadata: { app: YOCO_APP, checkoutId, email: parsed.data.email, item: purchase.label }
    })
  });
  if (!response.ok) return NextResponse.json({ error: "Yoco checkout failed" }, { status: 502 });
  const data = await response.json() as { redirectUrl?: string; id?: string };
  return NextResponse.redirect(data.redirectUrl || `${siteUrl}/music/thank-you?checkoutId=${data.id || checkoutId}`, 303);
}
