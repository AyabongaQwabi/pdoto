import { createHmac, timingSafeEqual } from "crypto";

/** Marks our events on a Yoco account that other sites also use. */
export const YOCO_APP = "pdoto";

/**
 * Yoco signs `id.timestamp.body` with HMAC-SHA256 and sends `v1,<base64>` (space separated).
 * Returns false without a secret: an unsigned event must never release a download.
 */
export function verifyYocoWebhook(raw: string, headers: Headers, secret = process.env.YOCO_WEBHOOK_SECRET) {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const signatures = headers.get("webhook-signature");
  if (!secret || !id || !timestamp || !signatures) return false;
  if (!(Math.abs(Date.now() / 1000 - Number(timestamp)) <= 180)) return false;
  const expected = Buffer.from(
    createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64"))
      .update(`${id}.${timestamp}.${raw}`)
      .digest("base64")
  );
  return signatures.split(" ").some((part) => {
    const [version, value] = part.split(",");
    const given = Buffer.from(value || "");
    return version === "v1" && given.length === expected.length && timingSafeEqual(given, expected);
  });
}
