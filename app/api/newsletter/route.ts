import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { kvSet } from "@/lib/kv";

const schema = z.object({ email: z.string().email() });

export async function POST(request: Request) {
  const form = Object.fromEntries(await request.formData());
  const parsed = schema.safeParse(form);
  if (!parsed.success) return NextResponse.json({ error: "Valid email required" }, { status: 400 });

  await kvSet(`subscriber:${parsed.data.email.toLowerCase()}`, { email: parsed.data.email.toLowerCase(), createdAt: new Date().toISOString() });
  await sendEmail({
    to: parsed.data.email,
    subject: "PdotO transmission confirmed",
    html: "<div style=\"font-family:Arial,sans-serif;color:#0A0A0A\"><h1 style=\"font-family:Georgia,serif\">Receive the Next Transmission.</h1><p>You are subscribed to the official PdotO archive.</p></div>"
  });

  return NextResponse.redirect(new URL("/?subscribed=1#newsletter", request.url), 303);
}
