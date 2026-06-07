const REQUIRED = {
  OPENAI_API_KEY: "OpenAI API key",
  TAVILY_API_KEY: "Tavily API key",
  RESEND_API_KEY: "Resend API key",
};

export function hasEnv(key) {
  return Boolean(process.env[key] && String(process.env[key]).trim());
}

export function getEnv(key) {
  return process.env[key];
}

export function missingEnv(keys) {
  return keys.filter((k) => !hasEnv(k));
}

export function friendlyMissing(keys) {
  return keys.map((k) => REQUIRED[k] || k).join(", ");
}
