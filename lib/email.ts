export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (!process.env.RESEND_API_KEY) {
    console.log("Resend not configured", { to, subject });
    return { id: "local-email" };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: "PdotO <no-reply@pdoto.official>",
      to,
      subject,
      html
    })
  });

  if (!response.ok) throw new Error(`Resend failed: ${await response.text()}`);
  return response.json();
}
