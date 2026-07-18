import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/email";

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

  return NextResponse.redirect(new URL("/contact?sent=1", request.url), 303);
}
