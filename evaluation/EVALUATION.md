# JanSetu — How we evaluated it

A short, honest account of what we measured, how, and what the numbers do and do not prove.

**Param 2 numbers live in [`results.md`](results.md),** written by `npm run eval` against the live
endpoint. **The keyword-search baseline is in
[`keyword_baseline_results.md`](keyword_baseline_results.md),** measured and committed —
`npm run eval:keyword` regenerates it with no API key at all.

---

## The question we set out to answer

The product makes one promise: *a citizen can ask in their language and get the right official
document back, even when that document is written in another language.* So the evaluation asks
exactly that, and nothing else:

> Given a question in language A, does the document that actually answers it come back first —
> and how often does it fall out of the top three?

We deliberately did **not** measure anything requiring generated text. There is no LLM in the
product, so there is no fluency or helpfulness score to report. Retrieval quality is the whole
product.

## The benchmark

**24 cases** in `EVALUATION_BENCHMARK` (`src/data/civicCorpus.ts`). Each case is:

- a realistic citizen question, written the way a person actually writes it — a crop-loss question
  in Hindi, a hostel-fee question in Tamil, a heart-and-knee surgery question in Marathi, a
  collateral-free shop loan in Bengali, a 4% farm loan in Telugu, a rooftop-solar subsidy in
  Gujarati, free legal aid in Kannada, generic medicines in Malayalam, ₹6,000 direct benefit in
  Punjabi, soil-testing advice in Odia, and so on;
- the single document in the 100-record corpus that should answer it;
- the language that document is written in, which is frequently **not** the language of the question.

Query languages covered: Hindi, Tamil, Marathi, Bengali, Telugu, Gujarati, Kannada, Malayalam,
Punjabi, Odia, Urdu, Assamese, and Hinglish (Roman-script Hindi-English, which is how a large share
of Indian users actually type). The corpus itself spans all 23 languages.

## Metrics

| Metric | What it means here |
| --- | --- |
| **Recall@1** | Share of questions whose expected document is ranked first. This is what a citizen sees at the top of the screen. |
| **Recall@3** | Share whose expected document is in the top three. This is the honest "did we put the answer in front of them" number. |
| **MRR** | Mean of 1/rank. A rank-2 hit scores 0.5, so this separates "usually first" from "usually third". |
| **Score margin** | Expected document's score minus the best wrong document's. Negative means a wrong document outranked the right one. |
| **Bytes per vector** | What the same embedding costs after Matryoshka truncation — the storage/latency side of the trade-off. |

## The baseline we compare against

The submission asks for a comparison with keyword search, so we ran the same 24 questions through
BM25 over the same 100 documents — the retrieval a conventional keyword box would do, with no model
involved. Measured result (`keyword_baseline_results.md`):

| System | Recall@1 | Recall@3 | MRR |
| --- | --- | --- | --- |
| Keyword search (BM25) | 29.2% | 37.5% | 0.3977 |

The failures are exactly the cross-lingual cases. A Tamil question about a college scholarship put
the right document at **rank 22**; a Marathi question about heart and knee surgery put it at **rank
41**; a Kannada question about free legal aid put it at **rank 54**. The one clear keyword win is the
Bengali-to-Bengali case, where the words match outright — which is the point: keyword search works
until the languages differ, and then it stops.

## What we varied

1. **Retrieval strategy** — *multi-view* (each document embedded as three views — anchor, detail and
   intent — and scored as `0.45 × max(anchor, detail, intent) + 0.30 × intent + 0.25 × anchor`) versus
   the *single-vector* baseline (one concatenated view). Both use the same model and the same corpus,
   so the difference is attributable to the strategy.
2. **Dimensions** — 2048, 1024, 512 and 256, by truncating the same embedding and re-normalising.
   This shows what a deployment on a small municipal server could actually afford.

Both are also exposed live in the product's **Evaluation** tab, so a judge can re-run the numbers in
front of us rather than trusting a table.

## How it is computed

`Param2EmbeddingService.runEvaluation()` embeds the 24 queries in one batch, embeds the corpus once
per strategy, ranks all 100 documents by cosine similarity for each query, and records the rank of
the expected document. `runMatryoshkaComparison()` repeats this at every dimension and for both
strategies in the same process, against the same cached corpus vectors — no re-embedding between
runs, so the comparison is like-for-like. `npm run eval` drives the same code path from the command
line and writes the results file.

## What we do not claim

- **The benchmark is small and Hindi-heavy.** 10 of the 24 questions are Hindi; the other 12 Indian
  languages have one or two cases each. The numbers are a sanity check on cross-lingual retrieval,
  not a publication-grade evaluation of Param 2 Embedding. A larger, evenly balanced set is the
  obvious next step.
- **One expected document per question.** Real citizens often have two or three schemes that fit; a
  strict single-answer benchmark understates a system that returns a good top three.
- **The corpus is curated, not scraped.** 100 records written for this product, not the whole of
  myscheme.gov.in. Retrieval over a 100-document corpus is an easier problem than over 3,000, and
  the numbers will not survive the move to a full corpus unchanged.
- **The offline fallback is not measured here.** If no API key is set, the product runs on a
  deterministic hash projector instead of Param 2; its scores say nothing about Param 2 and are
  therefore not reported as product numbers. `npm run eval` refuses to write a results file unless
  every vector came from the live endpoint.
- **Routing and duplicate detection have no labelled test set yet.** The grievance router reports a
  department confidence and a duplicate similarity, and the thresholds (0.42 for a likely duplicate)
  were set from observed behaviour on the seeded tickets, not from a labelled accuracy study. We
  say so rather than present a made-up accuracy figure.

## What we did verify by hand

- The app boots, indexes, searches, routes and evaluates end to end; every route returns 200 with
  the shapes the UI expects.
- A Hindi crop-loss question returns the crop-insurance record first and the horticulture
  crop-insurance record second, with the query marked as cross-lingual against both.
- A Marathi streetlight-and-garbage complaint routes to Roads, Bridges & PWD with the top department
  clearly ahead of the rest, and the duplicate panel surfaces the closest open tickets with their
  similarities.
- `/api/model-calls` shows only `param2-embedding` calls, and `llmCallsCount` is 0.
