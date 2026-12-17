# JanSetu — Multilingual Citizen Aid, Scheme Finder & Grievance Router

**BharatGen Embeddathon 2026 · Techfest 2026–27, IIT Bombay**

JanSetu is a working product for the citizen who walks into a Common Service Centre (CSC) in
Bihar and asks a question in Bhojpuri-accented Hindi, for the family in Tamil Nadu who needs to
know which welfare scheme pays for a daughter's college hostel, and for the municipal clerk in
Pune who receives the same leaking-pipeline complaint in Marathi, Hindi and English on the same
day.

Every answer it shows is a **real government document or a real prior complaint**, retrieved by
meaning rather than by keyword, across 22 Indian languages and English. The only AI model in the
product is **Param 2 Embedding**. There is no LLM anywhere in the stack: the product finds and
shows content, it never writes new text.

---

## What the product does

Three screens, one shared embedding index.

### 1. Scheme & advisory finder (the core)

A citizen types or dictates their situation in their own language — or in the mixed
Hindi-English most people actually type. JanSetu returns the schemes, advisories and legal-aid
notices that fit, with the official passage quoted verbatim, the eligibility checklist, the
documents to carry, and the helpline. The document itself may be in a different language from the
question: a Tamil question can surface a Hindi scheme record, and the UI marks it as a
cross-lingual match.

- **100 curated welfare records** across **7 categories** — agriculture, healthcare, education,
  livelihood and MSME, housing and urban civic, women and social security, legal aid and rights.
- Every one of the **23 languages** is represented in the corpus (33 English records, 20 Hindi,
  and at least one record in each of the other 21 scheduled languages).
- Confidence is shown honestly (high / moderate / low) from the score and the gap to the runner-up,
  so a citizen is never given a confident wrong answer.
- **Live circular indexing**: a CSC operator can paste a new state circular and it is embedded and
  searchable immediately, without a redeploy.

### 2. Grievance router

A complaint is embedded once and routed to one of **6 municipal/state departments** — water,
electricity, roads, public health and sanitation, agriculture and land revenue, food and ration —
with the officer role and SLA attached. The same single embedding is compared against the ward's
open tickets, so a repeat complaint filed in a different language is flagged as a likely duplicate
before it becomes a fourth ticket for the same pothole.

### 3. Evaluation and model audit

A live benchmark tab (see [Evaluation](#evaluation)) and a **model audit** tab that lists every
embedding call the process has made — operation, input count, dimensions, endpoint, latency,
engine mode. Nothing about the model usage is hidden; the audit page is the receipt.

The whole interface switches across all **23 languages**, in light and dark themes.

---

## Every model call the product makes

One model, one endpoint, four call sites. All four go through a single function,
`Param2EmbeddingService.embedBatchWithMode()` in [`src/server/param2Service.ts`](src/server/param2Service.ts),
which is the only place in the codebase that opens a network connection to a model.

| # | Call site | Operation tag | Endpoint | Inputs per call | When |
| --- | --- | --- | --- | --- | --- |
| 1 | Corpus indexing | `corpus-index` | `POST https://api-3cf4b59f.bharatgen.com/v1/embeddings` | 20 texts per request, ~300 texts total (100 documents × 3 views) | First search after boot; cached in memory and on disk |
| 2 | Scheme search | `scheme-search` | same | 1 (or 2 when the deterministic normaliser rewrites the query) | Every search the citizen runs |
| 3 | Grievance routing | `grievance-route` | same | 1 | Every complaint submitted |
| 4 | Benchmark | `benchmark-eval` | same | 24 (one batch of the benchmark questions) | When the Evaluation tab is opened or `npm run eval` runs |

Request shape, identical for all four:

```http
POST https://api-3cf4b59f.bharatgen.com/v1/embeddings
Authorization: Bearer $PARAM_API_KEY
Content-Type: application/json

{"model": "param2-embedding", "input": ["text one", "text two"]}
```

**No other model is called, at build time or run time.** No LLM, no second embedding model, no
cross-encoder or re-ranker, no translation API, no hosted classifier. Everything that is not
Param 2 is deterministic arithmetic on the returned vectors: cosine similarity, L2 normalisation,
truncation, sorting, and a rule table of string rewrites.

### Retrieval, in one paragraph

Documents are embedded in three views — an **anchor** view (title, regional title, category, one-line
benefit), a **detail** view (the official passage, eligibility, documents, plus Indic keyword anchors)
and an **intent** view (the everyday problem a citizen would describe that leads to this scheme). A
query scores a document as

$$0.45 \cdot \max(s_{anchor}, s_{detail}, s_{intent}) + 0.30 \cdot s_{intent} + 0.25 \cdot s_{anchor}$$

against a single concatenated view in the single-vector baseline, so the two strategies are compared
on the same corpus with the same model. Vectors are Matryoshka-style: the same 2048-dimension embedding is
truncated to 1024 / 512 / 256 and re-normalised, so storage can be traded for accuracy at query
time.

### Deterministic (non-model) pre-processing — disclosed in full

`src/server/queryNormalizer.ts` applies a hand-written rule table to citizen text before embedding:
rural Hindi/Haryanvi/Bhojpuri grammar forms, common Voice-ASR homophones ("लेट/लैट/लेटरिंग" →
toilet), and domain phrasing hints. When it rewrites a query, both the original and the rewritten
text are embedded and fused (0.35 / 0.65), which is why call 2 sometimes sends two inputs. A matched
domain hint also adds a bounded +0.035 to documents in that domain, purely to break ties between
near-identical scores. These are string rules and arithmetic — no model, no training, no external
service — and the UI shows the normalised query whenever one was applied.

### Voice input

The microphone button uses the browser's own Web Speech API, mapped to the active Indian language
locale, purely as an alternative way to type. No audio leaves the device through JanSetu, no speech
model is bundled, and the dictated text goes through exactly the same Param 2 path as typed text.

---

## Evaluation

[`evaluation/EVALUATION.md`](evaluation/EVALUATION.md) describes the benchmark, the metrics and what
the numbers do and do not show. [`evaluation/queries.csv`](evaluation/queries.csv) is the test set
itself — every query, its language, and the document that should answer it.

```bash
npm run eval           # Param 2 results  → evaluation/results.md   (needs the API key)
npm run eval:keyword   # keyword baseline → evaluation/keyword_baseline_results.md  (no key)
```

The keyword baseline is already measured and committed: **BM25 scores Recall@1 29.2%, Recall@3 37.5%,
MRR 0.3977** on the same 24 questions, and misses the cross-lingual cases badly (a Tamil question
lands the right document at rank 22, a Kannada one at rank 54).

That script runs 24 realistic citizen questions — each written in one Indian language and expected
to retrieve a document written in another — through the live Param 2 endpoint at all four
Matryoshka dimensions under both retrieval strategies, and reports **Recall@1, Recall@3, MRR, score
margin, and bytes per vector**. It refuses to write a results file unless every vector came from
the live API, so the file can never contain fallback numbers.

The same benchmark runs inside the product: **Evaluation** tab, or
`GET /api/evaluate?dimensions=2048&strategy=multi-view` and `GET /api/evaluate-matryoshka`.

---

## Running it

Requires Node.js 20 or newer.

```bash
cp .env.example .env      # paste your PARAM_API_KEY from the Embeddathon mail
npm install
npm run dev               # http://localhost:3000
```

Production:

```bash
npm run build             # bundles the client into dist/
npm start                 # serves the built client + API on $PORT (default 3000)
```

Other commands:

```bash
npm run lint              # tsc --noEmit
npm run eval              # Param 2 benchmark → evaluation/results.md
npm run eval:keyword      # keyword (BM25) baseline → evaluation/keyword_baseline_results.md
```

### API

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/status` | Engine mode, model id, native dimensions, corpus size, LLM call count |
| `GET` | `/api/corpus` | All documents, department exemplars, open tickets |
| `POST` | `/api/search` | `{query, dimensions, category, strategy}` → ranked documents |
| `POST` | `/api/schemes` | `{title, passage, ...}` → embeds and indexes a new circular |
| `POST` | `/api/route-grievance` | `{citizenText, wardOrDistrict, dimensions, saveToQueue}` → department + duplicates |
| `GET` | `/api/evaluate` | Benchmark at one dimension and strategy |
| `GET` | `/api/evaluate-matryoshka` | Benchmark across all dimensions + strategy comparison |
| `GET` | `/api/model-calls` | Every embedding call this process has made |

---

## Compliance with the Embeddathon rules

| Rule | How JanSetu meets it |
| --- | --- |
| Param 2 Embedding is the only AI model | One endpoint, four call sites, listed above and logged live at `/api/model-calls`. |
| No LLM, no other embedding model, no re-ranker | None is present or bundled. `@google/genai` was removed from the dependency list; nothing in `package.json` can call another model. |
| No hidden model call | The audit tab and `/api/model-calls` show every call. There is no fallback to another provider, no background job, no telemetry call. |
| Original work | The application, the corpus, the benchmark and the retrieval logic were written for this event. Open-source libraries (React, Vite, Express, Tailwind, lucide) are used as libraries and credited below. Scheme passages are summarised from public government sources; helpline numbers and portals are the public ones. |

### About the offline fallback

If `PARAM_API_KEY` is absent — or the endpoint is unreachable — JanSetu still starts, and the UI and
API say so loudly: `/api/status` and every response carry `engineMode: "param2-compatible-local"`,
and each call is logged with endpoint `internal://param2-compatible-indic-projector`. That path is a
deterministic hashing function over concept keywords and character trigrams, defined in
`computeLocalIndicEmbedding()`; it is **not** a trained model, it is arithmetic that exists so the
repository can be cloned, reviewed and demonstrated without a credential. For any judged run, set
the key: the product then never executes that path.

---

## Project layout

```
README.md                       This file: what it does, how to run it, every model call, results
.env.example                    Variable names only — the key goes in .env, never in the repo
.gitignore                      Ignores .env, dist, node_modules
package.json / package-lock.json
server.ts                       Express server: API routes + Vite middleware in dev
src/server/param2Service.ts     The only model client: embedding, caching, retrieval, evaluation
src/server/queryNormalizer.ts   Deterministic rule-based query rewriting (no model)
src/data/civicCorpus.ts         100 welfare records, 6 departments, 8 open tickets, 24 benchmark cases
src/data/indianLanguages.ts     23 language definitions, locales, scripts
src/data/schemeTranslations.ts  Indic keyword anchors per document
src/components/                 Scheme finder, grievance router, evaluation lab, model audit, nav
src/types/civic.ts              Shared types
evaluation/queries.csv          The 24 test queries, their languages, and the expected document
evaluation/EVALUATION.md        Method, metrics, limitations
evaluation/results.md           Param 2 numbers (written by npm run eval)
evaluation/keywordBaseline.ts   BM25 baseline, no model
evaluation/keyword_baseline_results.md  Measured keyword results
scripts/evaluate.ts             Benchmark CLI
scripts/export-queries.ts       Regenerates evaluation/queries.csv from the corpus
extra/                          Screenshots and the form answers, for the submission
.cache/                         Live Param 2 vectors for the 100 documents (safe to delete; rebuilt on first search)
```

## Credits

Built with React 19, Vite, Express, Tailwind CSS and lucide-react. Param 2 Embedding is
BharatGen's model, used here through the API provided for the Embeddathon. Scheme details are
summarised from public Government of India and state portal material (myscheme.gov.in,
india.gov.in, and individual ministry pages); every record links to its official portal.

---

## Submission details

| Item | |
| --- | --- |
| Team ID | _(fill in from your Techfest registration)_ |
| Code | this repository |
| README | this file |
| Evaluation | [`evaluation/EVALUATION.md`](evaluation/EVALUATION.md) · [`evaluation/results.md`](evaluation/results.md) · [`evaluation/keyword_baseline_results.md`](evaluation/keyword_baseline_results.md) |
| Live demo | _(fill in the deployed URL, if hosted)_ |
| Model calls | every one is listed under [Every model call the product makes](#every-model-call-the-product-makes) and logged live at `/api/model-calls` |
