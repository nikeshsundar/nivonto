import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing, getEnv } from "@/lib/server/env";

export async function POST(req) {
  const missing = missingEnv(["RESEND_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body || !body.toEmail || !body.subject || !body.body) {
    return fail("toEmail, subject, and body are required");
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getEnv("RESEND_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Nivonto Agent <onboarding@resend.dev>",
        to: body.toEmail,
        subject: body.subject,
        text: body.body,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Resend: ${res.status} ${text}`);
    }

    return ok({ success: true, message: "Email sent" });
  } catch (e) {
    return fail(e.message, 500);
  }
}
