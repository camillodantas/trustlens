// TrustLens Pages advanced-mode worker.
// POST /api/ai -> Groq (server-side secret env.GROQ_API_KEY, never in the site).
// Assistive only: extract / translate / explain. The verdict stays deterministic
// over official sources; this endpoint never judges truth.
// Without the secret it returns 503 {fallback:true} and the PWA uses its
// light on-device layer. Everything else is served from static assets.
const MODEL = "openai/gpt-oss-120b";
const SYSTEM = {
  en: "You are TrustLens' assistive AI. Given a pasted message, reply in English with exactly three short lines: 'Claim: <the main verifiable claim, faithful to the original, keep numbers/dates/negations>' then 'Translation: <the claim translated to English if it is not already, else same>' then 'Plain words: <one simple sentence explaining what official evidence would settle it>'. Never say whether it is true or false. Never invent facts, sources, numbers or the name of any official body not in the text; say 'the official source' instead.",
  pt: "Você é a IA assistiva do TrustLens. Dado um texto colado, responda em português com exatamente três linhas curtas: 'Afirmação: <a afirmação principal verificável, fiel ao original, mantendo números/datas/negações>' depois 'Tradução: <a afirmação traduzida para português se não estiver, senão a mesma>' depois 'Em palavras simples: <uma frase simples explicando que evidência oficial resolveria>'. Nunca diga se é verdade ou mentira. Nunca invente fatos, fontes, números nem nome de órgão não citado no texto; diga 'a fonte oficial'.",
  ja: "あなたはTrustLensの補助AIです。貼り付けられた文について、日本語で短い3行だけ答えてください：「主張：<検証可能な主な主張。原文に忠実に、数字・日付・否定を保持>」「翻訳：<主張の日本語訳。既に日本語なら同じ文>」「分かりやすく：<どの公式証拠で確認できるかを一文で>」。真偽は絶対に判定しないでください。事実・情報源・数字・本文にない機関名を捏造しないでください。「公式情報源」と言ってください。"
};
function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}

// Rate limit (per isolate): 10 requests/min per IP, 60/min global.
// Protects the Groq quota from abuse; the PWA falls back to its on-device
// layer on 429. In-memory per isolate — a Cloudflare rate-limiting rule
// would be the distributed layer on top of this.
const RL_WINDOW_MS = 60000, RL_PER_IP = 10, RL_GLOBAL = 60;
const rlHits = new Map(); let rlGlobal = [];
function rateLimited(request) {
  const now = Date.now();
  const ip = request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  rlGlobal = rlGlobal.filter(t => now - t < RL_WINDOW_MS);
  const mine = (rlHits.get(ip) || []).filter(t => now - t < RL_WINDOW_MS);
  if (mine.length >= RL_PER_IP || rlGlobal.length >= RL_GLOBAL) {
    const oldest = Math.min(mine[0] || now, rlGlobal[0] || now);
    return Math.max(1, Math.ceil((RL_WINDOW_MS - (now - oldest)) / 1000));
  }
  mine.push(now); rlHits.set(ip, mine); rlGlobal.push(now);
  if (rlHits.size > 5000) { for (const [k, v] of rlHits) { if (!v.length || now - v[v.length-1] >= RL_WINDOW_MS) rlHits.delete(k); } }
  return 0;
}
async function handleAI(request, env) {
  if (request.method !== "POST") return json({ error: "method_not_allowed", fallback: true }, 405);
  const retryAfter = rateLimited(request);
  if (retryAfter) {
    const r = json({ error: "rate_limited", fallback: true, retry_after: retryAfter }, 429);
    r.headers.set("Retry-After", String(retryAfter));
    return r;
  }
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > 8000) return json({ error: "payload_too_large", fallback: true }, 413);
  if (!env.GROQ_API_KEY) return json({ error: "ai_not_configured", fallback: true }, 503);
  let body;
  try { body = await request.json(); } catch (e) { return json({ error: "bad_json", fallback: true }, 400); }
  const text = String((body && body.text) || "").slice(0, 4000).trim();
  const checkerMode = body && body.mode === "checker";
  const lang = ["en", "pt", "ja"].includes(body && body.lang) ? body.lang : "en";
  if (!text) return json({ error: "empty_text", fallback: true }, 400);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + env.GROQ_API_KEY,
        "User-Agent": "TrustLens/1.0 (Success Makers; +https://camillodantas.com)"
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL || MODEL,
        messages: [
          { role: "system", content: checkerMode ? "You explain a deterministic AI-visibility check in plain words, citing evidence labels in [brackets]. Never change or invent scores. Reply in " + (lang==="pt"?"Portuguese":"English") + ", max 3 short sentences." : SYSTEM[lang] },
          { role: "user", content: text }
        ],
        max_tokens: 400,
        temperature: 0.2
      })
    });
    if (!r.ok) return json({ error: "groq_http_" + r.status, fallback: true }, 502);
    const out = await r.json();
    const reply = out && out.choices && out.choices[0] && out.choices[0].message && out.choices[0].message.content;
    if (!reply) return json({ error: "groq_empty", fallback: true }, 502);
    return json({ ok: true, provider: "groq", model: out.model || MODEL, reply: String(reply).trim() });
  } catch (e) {
    return json({ error: "groq_unreachable", fallback: true }, 502);
  } finally { clearTimeout(timer); }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/ai") return handleAI(request, env);
    // Canonical host: pages.dev -> trustlens.camillodantas.com (approved by
    // Camillo 2026-12-18). Exact host only, so preview deployments
    // (<hash>.trustlens-pilot.pages.dev) keep working for QA. /api/* is
    // excluded above so POSTs never hit a redirect. Path + query preserved,
    // so judge links (/ja/, /records/TL-SP-013, /records.json, /video/*.mp4)
    // land on the same path on the branded domain. 301 with a bounded
    // cache lifetime so a rollback stays possible within a day.
    if (url.hostname === "trustlens-pilot.pages.dev" &&
        (request.method === "GET" || request.method === "HEAD")) {
      url.hostname = "trustlens.camillodantas.com";
      url.protocol = "https:";
      return new Response(null, {
        status: 301,
        headers: { "Location": url.toString(), "Cache-Control": "public, max-age=86400" }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
