// Judge-fix tests: contradicted vs sources-diverge, Groq fallback label,
// onboarding single key + hash, PT About synced with EN.
const fs = require("fs"), assert = require("assert");
let pass = 0; const ok = (n, c) => { assert(c, n); console.log("PASS", n); pass++; };
global.window = global;
eval(fs.readFileSync("site/analyzer.js", "utf8"));
const data = JSON.parse(fs.readFileSync("site/records.json", "utf8"));

// negated claim -> contradicted (all bases)
for (const [base, q] of [["br", "O prazo máximo do Leve Leite não é 75 dias"],
                         ["us", "You can apply for a new adult passport online"],
                         ["jp", "新宿区では、燃やすごみの収集は週2回されません"]]) {
  const r = TrustLensAnalyzer.analyze(q, data.bases[base]);
  ok(`${base} negated -> Conflicting/contradicted`, r.state === "Conflicting" && r.kind === "contradicted");
}
// official sources disagree -> sources-diverge
const div = TrustLensAnalyzer.analyze("O 0800-011-0156 funciona de celular fora de São Paulo?", data.bases.br);
ok("SP156 -> Conflicting/sources-diverge", div.state === "Conflicting" && div.kind === "sources-diverge");
const sup = TrustLensAnalyzer.analyze("O prazo máximo do Leve Leite é 75 dias", data.bases.br);
ok("supported kind null", sup.state === "Supported" && !sup.kind);

const app = fs.readFileSync("site/app.js", "utf8");
// titles in 3 languages
for (const t of ["Contradicted by the official source.", "Contradito pela fonte oficial.", "公式情報源と矛盾しています。"])
  ok("title: " + t, app.includes(t));
ok("render uses kind for title", app.includes('res.kind==="contradicted"?T.contradicted'));
ok("history/share use kind label", app.includes('x.kind==="contradicted"') && app.includes('lastResult.kind==="contradicted"'));
// fallback labelled local, no false nothing-leaves claim in fallback note
for (const t of ["Local assistant (on-device fallback)", "Assistente local (fallback no aparelho)", "ローカルアシスタント（端末内フォールバック）"])
  ok("fallback label: " + t, app.includes(t));
ok("fallback written on failure path", app.includes("function fallback()") && app.includes("else fallback();") && app.includes("fallback();});"));
ok("no 'nothing leaves' claim", !/nothing leaves|nada sai|送信されません/.test(app));
// onboarding single key + hash + cookie + legacy migration
ok("single key tlOnboarded", app.includes("localStorage.tlOnboarded=OB_HASH") && !app.includes('tlOnboarded_"+L'));
ok("content hash version", /OB_HASH="ob-v\d/.test(app));
ok("cookie backup", app.includes('document.cookie="tlOnboarded="+OB_HASH'));
ok("legacy per-lang keys migrate", app.includes("tlOnboarded_en") && app.includes("obMarkSeen();return true"));
// About PT synced with EN
const pt = fs.readFileSync("pt/index.html".replace(/^/, "site/"), "utf8");
const en = fs.readFileSync("site/index.html", "utf8");
const ja = fs.readFileSync("site/ja/index.html", "utf8");
for (const [name, h] of [["pt", pt], ["en", en], ["ja", ja]]) {
  ok(name + " about has checker link", h.includes("checker.camillodantas.com"));
  ok(name + " about has records.json", h.includes("records.json"));
  ok(name + " legend selected-base wording", !/outside the current U.S. pilot base|fora da base atual do piloto de São Paulo|現在の日本パイロットの範囲外/.test(h));
}
ok("pt legend both conflicting cases", pt.includes("fontes oficiais divergem") && pt.includes("contradita pela fonte oficial"));
ok("en legend both conflicting cases", en.includes("official sources disagree") && en.includes("contradicted by the official source"));
console.log(`\nALL PASS (${pass})`);
