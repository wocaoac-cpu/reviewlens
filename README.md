# ReviewLens

**Paste your product reviews and instantly see the #1 complaint that's killing your conversions — 100% in your browser, nothing uploaded.**

🔗 **Live: https://rl-an6.pages.dev**

Thousands of customer reviews hide one expensive truth: *which* complaint is actually costing you sales. ReviewLens finds it. Drop in a CSV (or paste raw reviews) and get a clear, prioritized read on what to fix first — the top conversion-killing complaint, the features customers keep asking for, sentiment over time, and a ranked fix list.

Unlike the paid review-analytics SaaS that make you connect your store and upload your customer data, **ReviewLens runs entirely client-side**. Your reviews never leave the page. No upload, no account, no tracking.

## Features

- **#1 conversion killer** — the aspect (shipping, build quality, performance, price…) with the most negative weight, with real example quotes.
- **Rating distribution & sentiment** — stars breakdown, positive/negative/neutral split.
- **Top complaints, ranked by impact** — click any to read the actual negative reviews behind it.
- **Most-wanted features** — extracted and clustered from "I wish…", "should have…", "needs…" phrasing.
- **Sentiment over time** — average rating by month (when your data has dates).
- **Export** — CSV, JSON, or a copy-paste report.
- **Optional AI deep-dive** — bring your own OpenAI-compatible API key for an action plan. Only the *aggregated summary* is sent (never raw reviews); your key stays in your browser.
- **Trilingual UI** — English / 中文 / Українська.

## Privacy

Everything happens in your browser. There is no backend. The site is static files; open DevTools and watch the network tab — nothing is sent (until you explicitly opt into the AI deep-dive with your own key).

## Input formats

- **CSV** with a header — columns are auto-detected (`rating`/`stars`/`score`, `review`/`comment`/`text`/`body`, `date`, `title`).
- **CSV without a header** — the rating and text columns are guessed.
- **Plain text** — one review per line.

Ratings are normalized from many formats: `5`, `4.5`, `5/5`, `8/10`, `90` (100-pt), `★★★★★`.

## Project structure

```
index.html     UI, styling, trilingual scaffold
engine.js      Deterministic analysis engine (no dependencies, runs in browser & Node)
app.js         i18n, rendering, charts, export, optional AI
test.mjs       88 assertions
test_codex.mjs 15 adversarial edge-case assertions
```

## Run the tests

```bash
node test.mjs
node test_codex.mjs
```

The engine is pure, dependency-free JavaScript — `parseReviews`, sentiment with negation handling, aspect mining with word-boundary matching, complaint ranking, feature-request extraction, sentiment trend, and CSV/JSON export are all covered by deterministic tests.

## Run locally

It's static. Any static server works:

```bash
python -m http.server 8027
# open http://localhost:8027
```

## License

MIT — see [LICENSE](LICENSE).
