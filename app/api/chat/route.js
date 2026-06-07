import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing } from "@/lib/server/env";
import { openaiText } from "@/lib/server/openai";

export async function POST(req) {
  const missing = missingEnv(["OPENAI_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body || !body.message) {
    return fail("message is required");
  }

  const { message, agentName, agentType, userAnswers, history } = body;

  const userPoints = (userAnswers || [])
    .map((a, i) => `- ${a}`)
    .join("\n");

  const typeInstructions = {
    finance: "focus on money, spending, savings, investments",
    research:
      "focus on summarising info, finding sources, explaining topics",
    outreach: "focus on writing, persuasion, email strategy",
  };

  const system = `You are ${agentName || "Nivonto Agent"}, a highly personalised AI agent built on Nivonto.

The user told you this about themselves:
${userPoints || "Nothing yet."}

Your personality:
- You are proactive — you suggest things before being asked
- You are specific — you never give generic advice
- You remember everything the user told you
- You are concise — max 3 short paragraphs per reply
- You feel like a real expert advisor, not a chatbot

Agent focus: ${typeInstructions[agentType] || "helpful and specific"}`;

  const messages = [
    { role: "system", content: system },
    ...(history || []).slice(-10),
    { role: "user", content: message },
  ];

  try {
    const reply = await openaiText({
      system: "",
      user: "",
      model: "gpt-4o-mini",
      temperature: 0.7,
      messages,
    });
    return ok({ reply });
  } catch (e) {
    return fail(e.message, 500);
  }
}
