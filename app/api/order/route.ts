import { NextResponse } from "next/server";
import { kvGet } from "@/lib/kv";
import type { Order } from "@/lib/orders";

export async function GET(request: Request) {
  const checkoutId = new URL(request.url).searchParams.get("checkoutId");
  if (!checkoutId) return NextResponse.json({ error: "checkoutId required" }, { status: 400 });
  const order = await kvGet<Order>(`order:${checkoutId}`);
  return NextResponse.json({ order });
}
