import { getEnv } from "./env";

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

export async function openaiJson({
  system,
  user,
  model = "gpt-4o-mini",
  temperature = 0.7,
}) {
  const key = getEnv("OPENAI_API_KEY");

  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      temperature,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await safeText(res);
    throw new Error(`OpenAI request failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("OpenAI returned empty response content");
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new Error("OpenAI returned non-JSON content");
  }
}

export async function openaiText({
  system,
  user,
  messages: customMessages,
  model = "gpt-4o-mini",
  temperature = 0.7,
}) {
  const key = getEnv("OPENAI_API_KEY");

  const messages = customMessages || [
    { role: "system", content: system },
    { role: "user", content: user },
  ];

  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      temperature,
      messages,
    }),
  });

  if (!res.ok) {
    const text = await safeText(res);
    throw new Error(`OpenAI request failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned empty response content");
  }
  return content;
}

async function safeText(res) {
  try {
    return await res.text();
  } catch {
    return "Unknown error";
  }
}
