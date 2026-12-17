/**
 * JanSetu — cross-lingual evaluation harness.
 *
 * Runs the 24-case benchmark through Param 2 Embedding at every Matryoshka
 * truncation (2048 / 1024 / 512 / 256) under both retrieval strategies and
 * writes the measured numbers to evaluation/results.md.
 *
 *   npm run eval
 *
 * Requires PARAM_API_KEY in .env. Refuses to write results unless every
 * embedding came from the live Param 2 endpoint, so the file can never
 * contain numbers produced by the offline fallback.
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';

const DIMENSIONS = [2048, 1024, 512, 256] as const;
const STRATEGIES = ['multi-view', 'single-vector'] as const;

function fail(message: string): never {
  console.error(`\n  ${message}\n`);
  process.exit(1);
}

if (!process.env.PARAM_API_KEY?.trim() && !process.env.PARAM2_API_KEY?.trim()) {
  fail('PARAM_API_KEY is not set. Copy .env.example to .env and paste your key, then run npm run eval.');
}

const { param2Service } = await import('../src/server/param2Service.ts');
const { EVALUATION_BENCHMARK } = await import('../src/data/civicCorpus.ts');
const { runKeywordBaseline } = await import('../evaluation/keywordBaseline.ts');

console.log('JanSetu evaluation');
console.log(`  model        ${param2Service.activeModelId}`);
console.log(`  corpus       ${param2Service.getDocuments().length} documents`);
console.log(`  benchmark    ${EVALUATION_BENCHMARK.length} cross-lingual cases`);

type Row = {
  strategy: string;
  dimensions: number;
  recallAt1: number;
  recallAt3: number;
  mrr: number;
  avgMargin: number;
  meanPositiveScore: number;
  bytesPerVectorFloat32: number;
  latencyMs: number;
};

const rows: Row[] = [];
const modes = new Set<string>();

for (const strategy of STRATEGIES) {
  for (const dimensions of DIMENSIONS) {
    const summary = await param2Service.runEvaluation(dimensions, strategy);
    modes.add(summary.engineMode);
    rows.push({
      strategy,
      dimensions,
      recallAt1: summary.recallAt1,
      recallAt3: summary.recallAt3,
      mrr: summary.mrr,
      avgMargin: summary.avgMargin,
      meanPositiveScore: summary.cases.reduce((a, c) => a + c.expectedScore, 0) / summary.cases.length,
      bytesPerVectorFloat32: dimensions * 4,
      latencyMs: summary.latencyMs
    });
    console.log(
      `  ${strategy.padEnd(13)} ${String(dimensions).padStart(5)}d  R@1 ${String(summary.recallAt1).padStart(5)}%  ` +
        `R@3 ${String(summary.recallAt3).padStart(5)}%  MRR ${summary.mrr.toFixed(4)}  (${summary.latencyMs} ms)`
    );
  }
}

if (modes.size !== 1 || !modes.has('param2-live')) {
  fail(
    `Evaluation did not run against the live Param 2 endpoint (engine mode: ${[...modes].join(', ')}).\n` +
      '  No results file written — fix the API key or network access and run again.'
  );
}

const best = [...rows].sort((a, b) => b.recallAt1 - a.recallAt1 || b.mrr - a.mrr)[0];
const defaultSummary = await param2Service.runEvaluation(2048, 'multi-view');
const keyword = runKeywordBaseline();

const pct = (n: number) => `${n.toFixed(1)}%`;
const table = [
  '| Strategy | Dimensions | Bytes / vector | Recall@1 | Recall@3 | MRR | Avg margin | Run latency |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...rows.map(
    (r) =>
      `| ${r.strategy} | ${r.dimensions} | ${r.bytesPerVectorFloat32} | ${pct(r.recallAt1)} | ${pct(
        r.recallAt3
      )} | ${r.mrr.toFixed(4)} | ${r.avgMargin.toFixed(4)} | ${r.latencyMs.toFixed(0)} ms |`
  )
].join('\n');

const caseTable = [
  '| Case | Query language | Expected document | Expected document language | Rank | Hit@1 |',
  '| --- | --- | --- | --- | --- | --- |',
  ...defaultSummary.cases.map(
    (c) =>
      `| ${c.id} | ${c.queryLanguage} | ${c.expectedSchemeTitle} | ${c.expectedDocLanguage} | ${c.expectedRank} | ${
        c.hitAt1 ? 'yes' : 'no'
      } |`
  )
].join('\n');

const markdown = `# JanSetu — Evaluation results

Measured on ${new Date().toISOString()} against the live Param 2 Embedding endpoint.

- **Model:** \`${defaultSummary.modelId}\` (native dimensions: ${defaultSummary.nativeDimensions})
- **Engine mode:** \`${defaultSummary.engineMode}\` (every vector below came from the Param 2 API)
- **Corpus:** ${param2Service.getDocuments().length} welfare records across 22 Indian languages and English
- **Benchmark:** ${defaultSummary.totalCases} citizen questions, each written in one Indian language and expected to retrieve a document written in another

## Method

Each benchmark case is a realistic citizen question (Hindi, Tamil, Marathi, Bengali, Telugu, Gujarati,
Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, and others) paired with the single document that
should answer it. The product embeds every corpus document once, embeds the query, ranks all
${param2Service.getDocuments().length} documents by cosine similarity, and we record where the expected
document lands.

- **Recall@1 / Recall@3** — share of queries whose expected document is ranked first / in the top three.
- **MRR** — mean of 1/rank of the expected document, so a rank-2 hit counts as 0.5.
- **Avg margin** — mean gap between the expected document's score and the best-scoring wrong document;
  a negative margin means a wrong document outscored the right one.
- **Matryoshka rows** — the same vectors truncated to 1024 / 512 / 256 dimensions and re-normalised, to
  show what storage you can give up for how much accuracy.

## Results — Param 2 Embedding

${table}

## Comparison against keyword search

The same 24 questions run through BM25 keyword search over the same corpus, with no model involved
(\`npm run eval:keyword\`). Cross-lingual questions are where the two diverge: a Tamil question and an
English document share no tokens.

| System | Recall@1 | Recall@3 | MRR |
| --- | --- | --- | --- |
| Keyword search (BM25, no model) | ${pct(keyword.recallAt1)} | ${pct(keyword.recallAt3)} | ${keyword.mrr.toFixed(4)} |
| Param 2 Embedding (${best.strategy}, ${best.dimensions}d) | ${pct(best.recallAt1)} | ${pct(best.recallAt3)} | ${best.mrr.toFixed(4)} |
| Param 2 Embedding (multi-view, 2048d) | ${pct(defaultSummary.recallAt1)} | ${pct(defaultSummary.recallAt3)} | ${defaultSummary.mrr.toFixed(4)} |

Best configuration: **${best.strategy} at ${best.dimensions} dimensions** — Recall@1 ${pct(best.recallAt1)},
Recall@3 ${pct(best.recallAt3)}, MRR ${best.mrr.toFixed(4)}.

## Per-case detail (2048d, multi-view)

${caseTable}

## How to reproduce

\`\`\`bash
cp .env.example .env      # paste PARAM_API_KEY
npm install
npm run eval              # rewrites this file with fresh numbers
\`\`\`

The same benchmark is available in the running product under the **Evaluation** tab
(\`GET /api/evaluate\` and \`GET /api/evaluate-matryoshka\`), which is what the numbers above call.
`;

const outPath = path.resolve(process.cwd(), 'evaluation/results.md');
fs.writeFileSync(outPath, markdown, 'utf8');
console.log(`\n  wrote ${outPath}`);
console.log(`  best: ${best.strategy} @ ${best.dimensions}d — Recall@1 ${pct(best.recallAt1)}, MRR ${best.mrr.toFixed(4)}`);
process.exit(0);
