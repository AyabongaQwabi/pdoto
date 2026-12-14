import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { notifyOwner } from "@/lib/whatsapp";

const schema = z.object({
  type: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1)
}).passthrough();

export async function POST(request: Request) {
  const form = Object.fromEntries(await request.formData());
  const parsed = schema.safeParse(form);
  if (!parsed.success) return NextResponse.json({ error: "Required enquiry fields missing" }, { status: 400 });

  const inbox = process.env.ENQUIRY_INBOX_EMAIL || "booking@pdoto.official";
  await sendEmail({
    to: inbox,
    subject: `PdotO enquiry: ${parsed.data.type}`,
    html: `<pre style="font-family:Arial,sans-serif">${JSON.stringify(parsed.data, null, 2)}</pre>`
  });

  const phone = typeof form.phone === "string" ? form.phone : "";
  await notifyOwner(
    `PdotO enquiry (${parsed.data.type})\n${parsed.data.name}\n${parsed.data.email}\n${phone}\n\n${parsed.data.message.slice(0, 600)}`,
  );

  return NextResponse.redirect(new URL("/contact?sent=1", request.url), 303);
}
