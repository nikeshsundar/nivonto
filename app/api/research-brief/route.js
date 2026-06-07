import { ok, fail, readJson } from "@/lib/server/http";
import { missingEnv, friendlyMissing, getEnv } from "@/lib/server/env";

export async function POST(req) {
  const missing = missingEnv(["TAVILY_API_KEY"]);
  if (missing.length) {
    return fail(`Missing: ${friendlyMissing(missing)}`, 503);
  }

  const body = await readJson(req);
  if (!body || !body.topic) {
    return fail("topic is required");
  }

  try {
    const tavilyRes = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: getEnv("TAVILY_API_KEY"),
        query: body.topic,
        search_depth: "basic",
        max_results: 3,
        include_answer: false,
      }),
    });

    if (!tavilyRes.ok) {
      const text = await tavilyRes.text();
      throw new Error(`Tavily: ${tavilyRes.status} ${text}`);
    }

    const data = await tavilyRes.json();

    const articles = (data.results || []).map((r) => ({
      headline: r.title,
      snippet: r.content?.slice(0, 200) || "",
      url: r.url,
      time: r.published_date
        ? new Date(r.published_date).toLocaleDateString()
        : "recently",
    }));

    return ok({ articles });
  } catch (e) {
    return fail(e.message, 500);
  }
}
