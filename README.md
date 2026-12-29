# TrustLens — check it against the official source before you share it

Free pilot, no sign-up: https://trustlens.camillodantas.com

TrustLens confronts a claim (a forwarded message, a phone number, a deadline, a benefit rule) with the official source responsible for it and shows the exact excerpt, link and consultation date next to the verdict — or an honest "insufficient evidence". No evidence does not mean false, and TrustLens never promises absolute truth.

- 31 records across 4 official bases: Brazil, United States, Japan and Spain
- Interface in Portuguese, English, Spanish and Japanese
- Deterministic verdict engine; AI only assists, it does not decide
- Early pilot by Success Makers, pre-revenue — feedback from real checks is exactly what we need

Try one real check (no typing needed, sample verdicts are one tap away) and tell us where it failed you.

---

<p align="center"><img src="assets/banner.svg" alt="TrustLens" width="100%"></p>

<h1 align="center">TrustLens</h1>

<p align="center"><strong>Paste a claim. Read the official source beside it.</strong><br><strong>The verdict comes from a deterministic analyzer. No model decides it.</strong></p>

<p align="center"><a href="https://github.com/camillodantas/trustlens/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/trustlens"></a> <a href="https://github.com/camillodantas/trustlens/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/trustlens"></a></p>

<p align="center"><strong>English</strong> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a></p>

Live: https://trustlens.camillodantas.com in Portuguese, English, Spanish and Japanese.

## What it does

| State | Meaning |
|---|---|
| Supported | An official record backs the claim |
| Conflicting | The official record contradicts the claim, or official sources disagree with each other |
| Inconclusive | The base cannot settle it. The tool abstains |
| Out of scope | No record covers the claim |

## Compared with a plain score page

| | Plain score page | This repository |
|---|---|---|
| Number | One blended grade | Separate scores with evidence per test |
| Unknown | Counted as failure | Labeled unknown, never as failure |

## How it works

```mermaid
flowchart LR
  A[Claim] --> B[Deterministic analyzer]
  B --> C[Official registry]
  C --> D[State with excerpt]
  D --> E[Source link and date]
```

## Try it

```bash
python3 build.py
python3 -m http.server -d site
node test-analyzer.js
```
The registry holds 31 official-source records: 13 from Brazil, 6 from the United States, 6 from Japan and 6 from Spain.

## Use it now

Open https://trustlens.camillodantas.com and paste one claim. The page shows the state and the official excerpt behind it.

Offline, from the repository root:

```bash
node examples/check-claim.js "O prazo máximo do Leve Leite é 75 dias"
```

Real output from a local run on 2026-12-21:

```text
State: Supported
Reason: Claim is compatible with the verified proposition (subject/predicate/object, required terms, numbers, polarity).
```

The registry is small and curated. A claim outside it returns an abstention, never a guess.

## Limits

Pilot with a limited curated base. It is not a general web search. Absence of evidence is not falsity.

## Author

[Camillo Dantas](https://camillodantas.com) works on SEO for AI systems. He leads Success Makers. He created Citation Share and LLM Seeding. He wrote *SEO para Inteligências Artificiais*.

## License

Restrictive license. See [LICENSE](LICENSE).
