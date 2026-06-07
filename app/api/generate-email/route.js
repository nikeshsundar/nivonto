import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing } from "@/lib/server/env";
import { openaiJson } from "@/lib/server/openai";

export async function POST(req) {
  const missing = missingEnv(["OPENAI_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body) {
    return fail("Request body is required");
  }

  const { targetName, targetCompany, userGoal, userAnswers } = body;

  try {
    const result = await openaiJson({
      system: `You are an expert cold email writer. Write a cold email with these details:

Target person: ${targetName || "Unknown"}
Their company: ${targetCompany || "Unknown"}
Sender's goal: ${userGoal || "Unknown"}
What the sender does: based on ${JSON.stringify(userAnswers || [])}

Rules:
- Subject line must be specific and curiosity-driving
- Email body: 3 short paragraphs only
- First paragraph: personalised hook about their company
- Second paragraph: what you do and why relevant to them
- Third paragraph: simple low-friction CTA
- Tone: confident but not pushy
- No fluff, no filler words

Return JSON only:
{
  "subject": "email subject line",
  "body": "full email body with line breaks as \\n"
}`,
      user: "Write a cold email.",
    });
    return ok(result);
  } catch (e) {
    return fail(e.message, 500);
  }
}
