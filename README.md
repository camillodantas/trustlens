# TrustLens — Authenticity Checker Against Official Sources

**Live:** https://trustlens.camillodantas.com · [日本語](https://trustlens.camillodantas.com/ja/) · [Português](https://trustlens.camillodantas.com/pt/)

TrustLens checks news and public-information claims against **official sources**.
Paste a claim; the deterministic analyzer compares it with a curated registry of
real official-source records and returns one of four states — **Supported**,
**Contradicted / official sources disagree**, **Inconclusive** (abstention, never
a guess), or **Out of scope** — always with the exact official excerpt, source
link, consultation date, record ID and version.

## Why it exists

Disinformation spreads faster than official guidance. Young people share in
seconds, older people may trust fluent AI answers, and foreign residents may
miss official guidance in their language. In disasters this becomes
life-safety infrastructure: Japan's MIC, citing NICT, reports that after the
2024 Noto earthquake, 104 of 1,091 rescue-request posts in the first 24 hours
were estimated disinformation and 254 were contradicted.

TrustLens shows **provenance and evidence — never a promise of absolute truth**.
E-E-A-T is not truth; absence of evidence is not falsity.

## What's inside

- **Trilingual PWA** (English standard, Japanese, Portuguese), installable,
  offline-honest (cached verdicts are never presented as current).
- **25 real official-source records**: Brazil 13 (São Paulo / SP156),
  United States 6 (.gov), Japan 6 (Tokyo / Shinjuku). The official base follows
  the chosen language automatically: PT → Brazil, EN → United States,
  JA → Japan. Public JSON: `/records.json`; one public page per record.
- **Deterministic analyzer** (`analyzer.js`): normalization (accents, NFKC,
  CJK bigrams), numbers/dates, negation/polarity, conditions. Incompatible
  evidence blocks or abstains — the verdict never comes from an LLM.
- **Assistive AI (Groq)**, server-side only: extracts the main claim from long
  text, translates key terms and explains evidence in simple words. It never
  judges truth and never changes the verdict. Without a key, a labeled local
  fallback runs instead.
- **Motion-graphics intro video** in EN/PT/JA on the About screen
  (subtitles in `site/video/*.vtt`; MP4s served from the live site).

## Run / test

```bash
python3 build.py                 # regenerate site pages and records
python3 -m http.server -d site   # serve locally
node test-analyzer.js            # deterministic analyzer cases (BR/US/JP)
node test-ai-assist.js
node test-judge-fixes.js
node test-risk-fixes.js
```

Optional assistive AI: set `GROQ_API_KEY` as a **server-side secret** in your
host (Cloudflare Pages secret / `.env`, see `.env.example`). Never ship a key
in client code.

## Honest limits

Pilot with a curated, limited base — not a general web search and not a
fact-check of arbitrary news. Monitoring/re-checking is manual today.
Pre-revenue; pricing hypotheses are labeled as such wherever they appear.

## Author

[Camillo Dantas](https://camillodantas.com) — SEO-for-AI specialist, CEO of
Success Makers, creator of Citation Share™ and LLM Seeding™, author of
*SEO para Inteligências Artificiais*.
[LinkedIn](https://www.linkedin.com/in/camillodantas)

## License

MIT — see [LICENSE](LICENSE).
