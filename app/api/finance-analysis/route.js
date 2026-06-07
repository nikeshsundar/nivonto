import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing } from "@/lib/server/env";
import { openaiJson } from "@/lib/server/openai";

export async function POST(req) {
  const missing = missingEnv(["OPENAI_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body || !body.answers || !Array.isArray(body.answers)) {
    return fail("answers (array of 3) is required");
  }

  try {
    const result = await openaiJson({
      system: `A user told you this about their finances:
Answer 1: ${body.answers[0] || ""}
Answer 2: ${body.answers[1] || ""}
Answer 3: ${body.answers[2] || ""}

Based on this, return a JSON object only. No extra text.

{
  "chart": {
    "labels": ["Food", "Subscriptions", "Transport", "Other"],
    "percentages": [45, 30, 15, 10]
  },
  "insights": [
    { "title": "short title", "description": "one sentence insight" },
    { "title": "short title", "description": "one sentence insight" },
    { "title": "short title", "description": "one sentence insight" }
  ]
}

Make the insights specific and actionable based on what the user told you.
Percentages must add up to 100.`,
      user: "Analyze these financial answers.",
    });
    return ok(result);
  } catch (e) {
    return fail(e.message, 500);
  }
}
