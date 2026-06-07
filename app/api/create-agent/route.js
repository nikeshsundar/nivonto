import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing } from "@/lib/server/env";
import { openaiJson } from "@/lib/server/openai";

const SYSTEM = `You are Nivonto, a platform that builds personalised AI agents.
A user described what they want. Your job is to return a JSON object only.
No extra text. No markdown. Pure JSON.

Return exactly this structure:
{
  "agent_name": "short catchy name for this agent",
  "agent_type": "finance" or "research" or "outreach",
  "agent_tagline": "one sentence of what this agent does",
  "questions": [
    "first personalisation question",
    "second personalisation question",
    "third personalisation question"
  ],
  "first_message": "the agent's first message to the user, warm and specific"
}

Rules:
- agent_type must be exactly one of: finance, research, outreach
- Pick whichever fits best based on the description
- questions must be specific to the agent type
- first_message must feel personal and proactive, not generic`;

export async function POST(req) {
  const missing = missingEnv(["OPENAI_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body || !body.description) {
    return fail("description is required");
  }

  try {
    const result = await openaiJson({
      system: SYSTEM,
      user: body.description,
    });
    return ok(result);
  } catch (e) {
    return fail(e.message, 500);
  }
}
