<p align="center"><img src="assets/banner.svg" alt="TrustLens" width="100%"></p>

<h1 align="center">TrustLens</h1>

<p align="center"><strong>Paste a claim. Read the official source beside it.</strong><br><strong>The verdict comes from a deterministic analyzer. No model decides it.</strong></p>

<p align="center"><a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/camillodantas/trustlens"></a> <a href="https://github.com/camillodantas/trustlens/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/trustlens"></a> <a href="https://github.com/camillodantas/trustlens/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/trustlens"></a></p>

<p align="center"><strong>English</strong> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a></p>

Live: https://trustlens.camillodantas.com in English, Japanese and Portuguese.

## What it does

| State | Meaning |
|---|---|
| Supported | An official record backs the claim |
| Contradicted | Official sources disagree with the claim |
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
The registry holds 25 official-source records: 13 from Brazil, 6 from the United States and 6 from Japan, as stated in the current README.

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

MIT. See [LICENSE](LICENSE).
