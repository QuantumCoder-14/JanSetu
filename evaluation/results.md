# Param 2 Embedding — retrieval results

This file is written by the benchmark, not by hand:

```bash
cp .env.example .env      # paste PARAM_API_KEY
npm install
npm run eval
```

The script refuses to write anything unless every vector in the run came from the live Param 2
endpoint, so this file can never contain numbers produced by the offline fallback projector.

## What the run does

24 citizen questions (`queries.csv`) — each written in one Indian language and expected to retrieve a
document written in another — are embedded in one batch. Every one of the 100 corpus documents is
embedded once per retrieval strategy. All 100 documents are ranked by cosine similarity for each
query, and we record where the expected document lands. Repeated at 2048, 1024, 512 and 256
dimensions, under both multi-view and single-vector retrieval.

Reported: **Recall@1, Recall@3, MRR, average score margin, bytes per vector, and the keyword-search
comparison** on the same questions.

## Already measured: keyword search

| System | Recall@1 | Recall@3 | MRR |
| --- | --- | --- | --- |
| Keyword search (BM25, no model) | 29.2% | 37.5% | 0.3977 |

Full per-case detail: [`keyword_baseline_results.md`](keyword_baseline_results.md). The keyword
engine misses precisely the cross-lingual questions — the right document lands at rank 22 for a Tamil
query, rank 41 for a Marathi one, rank 54 for a Kannada one — while Param 2 is designed for exactly
that case.

## Same benchmark, live in the product

The **Evaluation** tab runs this in front of you, or:

```
GET /api/evaluate?dimensions=2048&strategy=multi-view
GET /api/evaluate-matryoshka?strategy=multi-view
```
