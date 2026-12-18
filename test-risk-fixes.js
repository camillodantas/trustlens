// TrustLens risk-fix tests: base selector independence, /api/ai rate limit,
// share text with record/source links. Run: node test-risk-fixes.js
const fs = require("fs");
const assert = require("assert");
let pass = 0;
function ok(name, cond) { assert(cond, name); console.log("PASS", name); pass++; }

(async () => {
  // --- worker rate limit (real module, stubbed Groq fetch) ---
  let groqCalls = 0;
  global.fetch = async () => { groqCalls++; return { ok: true, json: async () => ({ model: "stub", choices: [{ message: { content: "Claim: x\nTranslation: x\nPlain words: y" } }] }) }; };
  const worker = (await import("./site/_worker.js")).default;
  const env = { GROQ_API_KEY: "test-only-not-real", ASSETS: { fetch: async () => new Response("asset") } };
  const post = (ip, body, headers) => worker.fetch(new Request("https://trustlens-pilot.pages.dev/api/ai", {
    method: "POST", headers: Object.assign({ "Content-Type": "application/json", "cf-connecting-ip": ip }, headers || {}),
    body: JSON.stringify(body || { text: "hello claim", lang: "en" })
  }), env);

  let statuses = [];
  for (let i = 0; i < 11; i++) statuses.push((await post("203.0.113.1")).status);
  ok("10 ok then 429 per IP", statuses.slice(0, 10).every(s => s === 200) && statuses[10] === 429);
  ok("groq called only 10x (429 never reaches Groq)", groqCalls === 10);
  const r429 = await post("203.0.113.1");
  const b429 = await r429.json();
  ok("429 body fallback + retry_after + header", b429.fallback === true && b429.retry_after >= 1 && Number(r429.headers.get("Retry-After")) >= 1);
  ok("different IP still served", (await post("203.0.113.2")).status === 200);
  ok("oversize payload 413", (await post("203.0.113.3", { text: "x" }, { "content-length": "9001" })).status === 413);
  ok("GET 405", (await worker.fetch(new Request("https://x/api/ai"), env)).status === 405);
  const noKey = await worker.fetch(new Request("https://x/api/ai", { method: "POST", headers: { "cf-connecting-ip": "203.0.113.9" }, body: JSON.stringify({ text: "hi" }) }), { ASSETS: env.ASSETS });
  ok("no secret still 503 fallback", noKey.status === 503);

  // --- official base AUTOMATIC by language: PT->BR, EN->US, JA->JP ---
  for (const f of ["site/index.html", "site/pt/index.html", "site/ja/index.html"]) {
    const h = fs.readFileSync(f, "utf8");
    ok(f + " has NO manual base selector", !h.includes("bchip") && !h.includes("base-picker"));
    ok(f + " examples container id", h.includes('id="examples"'));
  }
  const app = fs.readFileSync("site/app.js", "utf8");
  ok("base fixed by language PT->br JA->jp EN->us", app.includes('var BASEKEY=L==="pt"?"br":(L==="ja"?"jp":"us");'));
  ok("legacy ?base/tlBase ignored+cleaned", app.includes('localStorage.removeItem("tlBase")') && app.includes('searchParams.delete("base")'));
  ok("load uses language base", app.includes("DATA=ALL[BASEKEY]"));
  ok("setBase renders scope+examples+records for language base", app.includes("SCOPE_TEXT[BASEKEY]") && app.includes("renderExamples()") && app.includes("renderRecords()"));
  ok("history stores base, click does not switch base", app.includes("base:BASEKEY") && !app.includes("setBase(item.base)"));
  ok("onboarding LANG bug fixed", !app.includes('tlOnboarded_"+LANG'));

  // --- share carries record + official source links ---
  ok("shareText includes record link", app.includes('"/records/"+lastResult.recordId'));
  ok("shareText includes official source url", app.includes("lastResult.sourceUrl") && app.includes("T.shareSource"));
  ok("shareText app link is language path, no ?base", app.includes("return location.origin+path;") && !app.includes('"?base="'));
  ok("navigator.share url = record", app.includes("url:recordUrl()||appUrl()"));
  ok("detail share sets record/source", app.includes("recordId:r.id,sourceUrl:r.source.url"));

  // --- examples of each language base verify against that base ---
  global.window = global;
  eval(fs.readFileSync("site/analyzer.js", "utf8"));
  const data = JSON.parse(fs.readFileSync("site/records.json", "utf8"));
  const expected = { br: ["Conflicting", "Supported", "Inconclusive"], us: ["Supported", "Supported", "Conflicting"], jp: ["Supported", "Supported", "Conflicting"] };
  const examples = {
    br: ["O 0800-011-0156 funciona de celular fora de São Paulo?", "O prazo máximo do Leve Leite é 75 dias", "Idosos têm 50% de desconto no IPTU municipal"],
    us: ["Just six inches of moving flood water can knock you down", "For people born in 1960 or later, the full Social Security retirement age is 67", "You can apply for a new adult passport online"],
    jp: ["新宿区では、燃やすごみの収集は週2回です", "新宿区では、一辺の長さがおおむね30cmを超える家具などは粗大ごみです", "新宿区では、燃やすごみの収集は週2回されません"]
  };
  for (const k of ["br", "us", "jp"]) examples[k].forEach((q, i) => {
    const r = TrustLensAnalyzer.analyze(q, data.bases[k]);
    ok(`example ${k}#${i + 1} -> ${expected[k][i]}`, r.state === expected[k][i]);
    if (r.matches[0]) ok(`example ${k}#${i + 1} match has source url for share`, /^https:\/\//.test(r.matches[0].source.url));
  });

  console.log(`\nALL PASS (${pass})`);
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
