/**
 * Keyword-search baseline for the JanSetu benchmark.
 *
 * The Embeddathon submission asks us to compare the product against plain keyword
 * search. This file is that baseline: BM25 over the same 100-document corpus and the
 * same 24 questions, with no embedding model involved at all. It needs no API key,
 * so it can be run anywhere:
 *
 *   npm run eval:keyword
 *
 * The point of the comparison is the cross-lingual cases: a Tamil question and an
 * English document share no tokens, so a keyword engine cannot bridge them.
 */
import fs from 'node:fs';
import path from 'node:path';
import { CIVIC_DOCUMENTS, EVALUATION_BENCHMARK } from '../src/data/civicCorpus.ts';

const K1 = 1.5;
const B = 0.75;

function tokenize(text: string): string[] {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length > 1);
}

function documentText(doc: (typeof CIVIC_DOCUMENTS)[number]): string {
  return [
    doc.title,
    doc.regionalTitle,
    doc.category,
    doc.benefitSummary,
    doc.passage,
    doc.eligibility.join(' '),
    doc.documentsRequired.join(' ')
  ].join(' ');
}

export interface BaselineCaseResult {
  id: string;
  query: string;
  queryLanguage: string;
  expectedDocId: string;
  expectedDocLanguage: string;
  rank: number;
  hitAt1: boolean;
  hitAt3: boolean;
  topDocId: string;
  topDocTitle: string;
  overlapTokens: string[];
}

export interface BaselineSummary {
  totalCases: number;
  recallAt1: number;
  recallAt3: number;
  mrr: number;
  cases: BaselineCaseResult[];
}

export function runKeywordBaseline(): BaselineSummary {
  const docs = CIVIC_DOCUMENTS;
  const docTokens = docs.map((d) => tokenize(documentText(d)));
  const avgLen = docTokens.reduce((a, t) => a + t.length, 0) / docTokens.length;

  // Document frequency per token
  const df = new Map<string, number>();
  for (const tokens of docTokens) {
    for (const token of new Set(tokens)) {
      df.set(token, (df.get(token) ?? 0) + 1);
    }
  }
  const idf = (token: string) => {
    const n = df.get(token) ?? 0;
    return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
  };

  const cases: BaselineCaseResult[] = EVALUATION_BENCHMARK.map((testCase) => {
    const queryTokens = [...new Set(tokenize(testCase.query))];

    const ranked = docs
      .map((doc, idx) => {
        const tokens = docTokens[idx];
        const tf = new Map<string, number>();
        for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
        let score = 0;
        for (const q of queryTokens) {
          const f = tf.get(q);
          if (!f) continue;
          score += idf(q) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * tokens.length) / avgLen)));
        }
        return { doc, score };
      })
      .sort((a, b) => b.score - a.score);

    const expectedIdx = ranked.findIndex((r) => r.doc.id === testCase.expectedSchemeId);
    const expectedDoc = docs.find((d) => d.id === testCase.expectedSchemeId)!;
    const expectedTokens = new Set(tokenize(documentText(expectedDoc)));
    const overlapTokens = queryTokens.filter((t) => expectedTokens.has(t)).slice(0, 6);

    return {
      id: testCase.id,
      query: testCase.query,
      queryLanguage: testCase.queryLanguage,
      expectedDocId: testCase.expectedSchemeId,
      expectedDocLanguage: expectedDoc.documentLanguage,
      rank: expectedIdx + 1,
      hitAt1: expectedIdx === 0,
      hitAt3: expectedIdx >= 0 && expectedIdx < 3,
      topDocId: ranked[0].doc.id,
      topDocTitle: ranked[0].doc.title,
      overlapTokens
    };
  });

  const total = cases.length;
  return {
    totalCases: total,
    recallAt1: Number(((cases.filter((c) => c.hitAt1).length / total) * 100).toFixed(1)),
    recallAt3: Number(((cases.filter((c) => c.hitAt3).length / total) * 100).toFixed(1)),
    mrr: Number((cases.reduce((a, c) => a + 1 / c.rank, 0) / total).toFixed(4)),
    cases
  };
}

export function renderKeywordMarkdown(summary: BaselineSummary): string {
  const table = [
    '| Case | Query language | Expected document language | Keyword rank | Hit@1 | Top keyword result |',
    '| --- | --- | --- | --- | --- | --- |',
    ...summary.cases.map(
      (c) =>
        `| ${c.id} | ${c.queryLanguage} | ${c.expectedDocLanguage} | ${c.rank} | ${c.hitAt1 ? 'yes' : 'no'} | ${
          c.topDocTitle
        } |`
    )
  ].join('\n');

  return `# Keyword-search baseline (no model)

BM25 over the same ${CIVIC_DOCUMENTS.length}-document corpus and the same ${summary.totalCases} benchmark
questions. No embedding model is involved: this is what a conventional keyword search box would return.

| Metric | Keyword search (BM25) |
| --- | --- |
| Recall@1 | ${summary.recallAt1}% |
| Recall@3 | ${summary.recallAt3}% |
| MRR | ${summary.mrr.toFixed(4)} |

${table}
`;
}

// CLI entry point
const isCli = process.argv[1]?.endsWith('keywordBaseline.ts');
if (isCli) {
  const summary = runKeywordBaseline();
  console.log('Keyword baseline (BM25, no model)');
  console.log(`  Recall@1 ${summary.recallAt1}%  Recall@3 ${summary.recallAt3}%  MRR ${summary.mrr.toFixed(4)}`);
  const out = path.resolve(process.cwd(), 'evaluation/keyword_baseline_results.md');
  fs.writeFileSync(out, renderKeywordMarkdown(summary), 'utf8');
  console.log(`  wrote ${out}`);
  process.exit(0);
}
