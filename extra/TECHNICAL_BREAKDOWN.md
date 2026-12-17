# JanSetu — Technical Breakdown

BharatGen Embeddathon 2026 · Techfest 2026–27, IIT Bombay
Model: `param2-embedding` via `https://api-3cf4b59f.bharatgen.com/v1/embeddings`
Repository: https://github.com/QuantumCoder-14/JanSetu

---

## 1. Core architecture and compliance

- **One model, four call sites.** Every vector in the product comes from `param2-embedding`. There are
  zero LLM calls, zero chatbots and zero `/v1/rerank` requests. The process reports
  `llmCallsCount: 0` at `/api/status` and lists every call it has made at `/api/model-calls`.
- **Single network boundary.** All embedding traffic passes through one function,
  `Param2EmbeddingService.embedBatchWithMode()` (`src/server/param2Service.ts`). Nothing else in the
  codebase opens a connection to a model.
- **Engine modes.**
  - `param2-live` — Bearer-token auth against the BharatGen endpoint using `PARAM_API_KEY`, batches of
    20 inputs with retry and backoff on 429/5xx.
  - `param2-compatible-local` — offline projector used only when no key is set or the endpoint is
    unreachable. It is a deterministic hash over concept keywords and character trigrams, not a
    trained model, and it is labelled as such in the UI, in every API response and in the call log.
- **Persistent vector cache** (`.cache/param2-corpus-v3.json`). Anchor, detail and intent vectors for
  the 100 documents are cached on disk and invalidated automatically when the document-id hash or the
  model id changes. Delete the file and the index rebuilds on the first search.
- **Transparency surface.** A Model Audit tab in the product shows operation, input count, dimensions,
  endpoint, latency and engine mode for every embedding call, in order.

---

## 2. Three-view multi-vector fusion

A document is embedded three times, not once:

1. **Anchor view** — title, regional title, category, one-line benefit summary.
2. **Detail view** — the verbatim official passage, eligibility rules, required documents, plus
   multi-script Indic keyword anchors.
3. **Intent view** — the everyday citizen problem that leads to this scheme ("what would someone say
   when they need this?").

Scoring (`src/server/param2Service.ts:1026`):

$$score = 0.45 \cdot \max(s_{anchor}, s_{detail}, s_{intent}) + 0.30 \cdot s_{intent} + 0.25 \cdot s_{anchor}$$

The single-vector baseline concatenates the same text into one embedding, so the two strategies are
compared on the same corpus with the same model — the difference is attributable to the strategy, not
to the data.

**Matryoshka truncation.** The same 2048-dimension embedding is truncated to 1024 / 512 / 256 and
re-normalised at query time, so storage and latency can be traded for accuracy without re-embedding.

---

## 3. Voice-ASR and dialect normalizer (`src/server/queryNormalizer.ts`)

Deterministic, rule-based, no model. Built for noisy mobile dictation and rural speech:

- **Slang and homophone repair** — "लेट / लैट / लेटरिंग / संडास" → toilet / Swachh Bharat household
  latrine; "ना होवे / कोनी होवे / नइखे" → "नहीं है नहीं मिल रहा"; "लगता देव / दिला देव" → "लगवाना है
  दिला दो सहायता चाहिए"; "म्हारे / हमारो" → "हमारे".
- **Hybrid batch embedding** — when a query is rewritten, both `[rawQuery, normalizedQuery]` are
  embedded in one call and L2-fused at 0.35 / 0.65, so the original wording is never lost.
- **Bounded domain alignment** — a matched domain hint adds at most +0.035 to same-domain documents,
  purely as a tie-breaker between near-identical scores.
- The UI shows the normalised query whenever one was applied, so the rewrite is never silent.

---

## 4. Benchmarking and measured performance

**Benchmark:** 24 labelled citizen questions (`evaluation/queries.csv`), each written in one Indian
language and paired with the single document that should answer it. Query languages: Hindi, Tamil,
Marathi, Bengali, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu, Assamese, Hinglish.

**Metrics:** Recall@1, Recall@3, MRR, average score margin, bytes per vector.

### Keyword baseline — measured

| System | Recall@1 | Recall@3 | MRR |
| --- | --- | --- | --- |
| BM25 keyword search (no model) | 29.2% | 37.5% | 0.3977 |

Cross-lingual cases are where keyword search collapses: the correct document lands at rank 22 for a
Tamil query, rank 41 for Marathi, rank 54 for Kannada. On the Hindi crop-loss question, keyword search
returns Pradhan Mantri Awas Yojana first and the right record fourth. Full per-case table in
`evaluation/keyword_baseline_results.md`.

### Param 2 Embedding — measured

> Run `npm run eval` with the event key. It writes `evaluation/results.md` with Recall@1, Recall@3,
> MRR and margin for both strategies at 2048 / 1024 / 512 / 256 dimensions, and refuses to write the
> file unless every vector came from the live endpoint. Numbers are intentionally not restated here
> until that file exists.

| Dimensions | Recall@1 | Recall@3 | MRR | Bytes/vector (float32) |
| --- | --- | --- | --- | --- |
| 2048 (native) | — | — | — | 8,192 |
| 1024 | — | — | — | 4,096 |
| 512 | — | — | — | 2,048 |
| 256 | — | — | — | 1,024 |

The same benchmark runs live inside the product: Evaluation tab, `GET /api/evaluate` and
`GET /api/evaluate-matryoshka`.

---

## 5. Corpus and routing

- **100 welfare records**, hand-written for this product across 7 categories — agriculture,
  healthcare, education, livelihood and MSME, housing and urban civic, women and social security,
  legal aid and rights.
- **23 languages** — every scheduled Indian language plus English is represented in the corpus;
  the interface switches across all 23.
- **6 departments** for grievance routing (water, electricity, roads, public health and sanitation,
  agriculture and land revenue, food and ration) with officer role and SLA attached.
- **8 seeded open tickets** for cross-lingual duplicate detection at a 0.42 similarity threshold.
- **Live circular indexing** — a new state circular can be pasted in and becomes searchable
  immediately, without a redeploy.

---

## 6. Accessibility and interface

- **Voice dictation** via the browser's own Web Speech API across all 23 language locales. Audio
  never leaves the device through JanSetu; the dictated text goes through exactly the same embedding
  path as typed text. Where the browser blocks the API (embedded frames, some browsers), the product
  says so and falls back to OS keyboard dictation.
- **Verbatim passages** — the official text is shown untouched; nothing is paraphrased, because
  nothing is generated.
- **Confidence shown honestly** — high / moderate / low from the score and its gap to the runner-up,
  so a low-confidence answer never looks like a certain one.
- **23-language interface**, light and dark themes, tactile styling with an Indic script wallpaper
  (`src/components/IndicDoodleWallpaper.tsx`).

---

## 7. What we do not claim

- The corpus is 100 curated records, not the full myscheme.gov.in set. Retrieval over 100 documents
  is an easier problem, and the numbers will not survive the move to a few thousand unchanged.
- The benchmark is small and Hindi-heavy: 10 of 24 questions are Hindi.
- Routing and duplicate detection have no labelled accuracy set; the 0.42 duplicate threshold comes
  from observed behaviour on the seeded tickets, not from a study.
- The offline projector exists so the repository runs without a credential. Its scores say nothing
  about Param 2 and are never reported as product numbers.
