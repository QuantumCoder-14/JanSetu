import React, { useEffect, useState } from 'react';
import { CheckCircle2, Play, XCircle } from 'lucide-react';
import type {
  EmbeddingDimensions,
  EvaluationSummary,
  MatryoshkaComparisonResponse,
  RetrievalStrategy
} from '../types/civic.ts';

interface EvaluationViewProps {
  dimensions: EmbeddingDimensions;
  onChangeDimensions: (dim: EmbeddingDimensions) => void;
  strategy: RetrievalStrategy;
  onChangeStrategy: (strategy: RetrievalStrategy) => void;
  externalRunTrigger: number;
}

const DIMS: EmbeddingDimensions[] = [2048, 1024, 512, 256];

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  dimensions,
  onChangeDimensions,
  strategy,
  onChangeStrategy,
  externalRunTrigger
}) => {
  const [summary, setSummary] = useState<EvaluationSummary | null>(null);
  const [matryoshka, setMatryoshka] = useState<MatryoshkaComparisonResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const runEval = async (dim: EmbeddingDimensions, strat: RetrievalStrategy) => {
    setLoading(true);
    try {
      const [evalRes, matRes] = await Promise.all([
        fetch(`/api/evaluate?dimensions=${dim}&strategy=${strat}`),
        fetch(`/api/evaluate-matryoshka?dimensions=${dim}&strategy=${strat}`)
      ]);
      if (!evalRes.ok || !matRes.ok) throw new Error('Evaluation request failed');
      const [evalData, matData] = (await Promise.all([
        evalRes.json(),
        matRes.json()
      ])) as [EvaluationSummary, MatryoshkaComparisonResponse];
      setSummary(evalData);
      setMatryoshka(matData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void runEval(dimensions, strategy);
  }, [dimensions, strategy]);

  useEffect(() => {
    if (externalRunTrigger > 0) {
      void runEval(dimensions, strategy);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalRunTrigger]);

  const availableDims = matryoshka
    ? DIMS.filter((d) => d <= matryoshka.nativeDimensions)
    : DIMS;

  const cmp = matryoshka?.strategyComparison;

  return (
    <div className="space-y-8">
      <section className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#C2410C] dark:text-amber-400">
              {summary?.totalCases ?? 24} Cross-Lingual Test Cases · 15+ Indian Scripts · {matryoshka?.corpusCount ?? 100} Schemes Corpus
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance] dark:text-white">
              Cross-lingual accuracy, retrieval engineering &amp; Matryoshka benchmark
            </h1>
            <p className="text-sm text-stone-600 dark:text-slate-300">
              Measures real Recall@1, Recall@3, Mean Reciprocal Rank (MRR), and cosine margin across prefix-truncated Matryoshka vectors (`2048d` down to `256d`) and compares Single-Vector vs Multi-View Field Fusion without any LLM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeStrategy('multi-view')}
              className={`duo-btn px-3 py-2 text-xs font-semibold whitespace-nowrap ${
                strategy === 'multi-view' ? 'duo-btn-active' : 'duo-btn-secondary'
              }`}
            >
              Multi-View Fusion
            </button>
            <button
              type="button"
              onClick={() => onChangeStrategy('single-vector')}
              className={`duo-btn px-3 py-2 text-xs font-semibold whitespace-nowrap ${
                strategy === 'single-vector' ? 'duo-btn-active' : 'duo-btn-secondary'
              }`}
            >
              Single-Vector
            </button>

            {availableDims.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onChangeDimensions(d)}
                className={`duo-btn px-3 py-2 font-mono text-xs font-semibold whitespace-nowrap ${
                  dimensions === d ? 'duo-btn-active' : 'duo-btn-secondary'
                }`}
              >
                {d}d
              </button>
            ))}

            <button
              type="button"
              disabled={loading}
              onClick={() => void runEval(dimensions, strategy)}
              className="duo-btn duo-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{loading ? 'Evaluating...' : 'Re-run Benchmark'}</span>
            </button>
          </div>
        </div>

        {/* 4-Column Tabular KPI Strip */}
        {summary && (
          <div className="squircle-panel mt-8 grid grid-cols-2 divide-y divide-[#E5E0D5] overflow-hidden border border-[#E5E0D5] bg-[#FAF8F3] sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">Recall@1</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white">
                {summary.recallAt1}%
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">Top-1 exact scheme hit</p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">Recall@3</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white">
                {summary.recallAt3}%
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">Within top 3 results</p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Mean Reciprocal Rank
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white">
                {summary.mrr.toFixed(4)}
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Across {summary.totalCases} queries
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Avg Cosine Margin
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#1B365D] dark:text-amber-300">
                {summary.avgMargin >= 0 ? `+${summary.avgMargin.toFixed(4)}` : summary.avgMargin.toFixed(4)}
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Target vs. hardest negative ({summary.latencyMs} ms)
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Live Accuracy Optimization A/B Comparison + Practical Embedding-Only Levers */}
      {cmp && (
        <section className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-stone-900 dark:text-white">
                Accuracy Engineering Lab: Multi-View Field Fusion vs. Single-Vector ({cmp.dimensions}d)
              </h2>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Measured live on all {matryoshka?.totalCases} cross-lingual queries against {matryoshka?.corpusCount} schemes using only Param 2 Embedding.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="squircle-panel border border-[#E5E0D5] bg-[#FAF8F3] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Baseline · Single-Vector Pool
              </p>
              <p className="mt-2 font-mono text-sm text-stone-800 dark:text-slate-200">
                Recall@1: <span className="font-semibold">{cmp.singleVector.recallAt1}%</span> · Recall@3:{' '}
                <span className="font-semibold">{cmp.singleVector.recallAt3}%</span>
              </p>
              <p className="mt-1 font-mono text-xs text-stone-500 dark:text-slate-400">
                MRR {cmp.singleVector.mrr.toFixed(4)} · Margin{' '}
                {cmp.singleVector.avgMargin >= 0
                  ? `+${cmp.singleVector.avgMargin.toFixed(4)}`
                  : cmp.singleVector.avgMargin.toFixed(4)}
              </p>
            </div>

            <div className="squircle-panel border border-[#1B365D]/30 bg-[#FAF8F3] p-4 dark:border-amber-400/30 dark:bg-slate-950">
              <p className="text-xs font-medium text-[#1B365D] dark:text-amber-300">
                Active · Multi-View Anchor + Detail MaxSim
              </p>
              <p className="mt-2 font-mono text-sm text-stone-900 dark:text-white">
                Recall@1: <span className="font-semibold">{cmp.multiView.recallAt1}%</span> · Recall@3:{' '}
                <span className="font-semibold">{cmp.multiView.recallAt3}%</span>
              </p>
              <p className="mt-1 font-mono text-xs text-stone-500 dark:text-slate-400">
                MRR {cmp.multiView.mrr.toFixed(4)} · Margin{' '}
                {cmp.multiView.avgMargin >= 0
                  ? `+${cmp.multiView.avgMargin.toFixed(4)}`
                  : cmp.multiView.avgMargin.toFixed(4)}
              </p>
            </div>

            <div className="squircle-panel border border-[#E5E0D5] bg-[#FAF8F3] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Measured Gain (Multi-View Delta)
              </p>
              <p
                className={`mt-2 font-mono text-sm font-semibold ${
                  cmp.deltaMrr >= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-[#C2410C] dark:text-amber-400'
                }`}
              >
                Recall@1 {cmp.deltaRecallAt1 >= 0 ? `+${cmp.deltaRecallAt1}%` : `${cmp.deltaRecallAt1}%`} · MRR{' '}
                {cmp.deltaMrr >= 0 ? `+${cmp.deltaMrr.toFixed(4)}` : cmp.deltaMrr.toFixed(4)}
              </p>
              <p className="mt-1 font-mono text-xs text-stone-500 dark:text-slate-400">
                Margin delta {cmp.deltaMargin >= 0 ? `+${cmp.deltaMargin.toFixed(4)}` : cmp.deltaMargin.toFixed(4)}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#ECE7DC] pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold text-stone-900 dark:text-white">
                01. Multi-View Field Vectors
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-400">
                Separate title + regional summary (`anchorVec`) from long eligibility/document rules (`detailVec`) and combine via MaxSim so long passages never dilute short citizen queries.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-stone-900 dark:text-white">
                02. Native Script Title Anchors
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-400">
                Keep bilingual `regionalTitle` terms alongside English official wording in every indexed anchor so Devanagari, Tamil, Bengali, and Perso-Arabic queries bridge cleanly.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-stone-900 dark:text-white">
                03. Matryoshka Sweet Spot (1024d)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-400">
                Use 1024d for 2x RAM compression with near-identical Recall@1/MRR to 2048d, or drop to 512d (4x smaller) on low-memory CSC kiosks.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-stone-900 dark:text-white">
                04. Hard-Negative Margin Auditing
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-slate-400">
                Inspect negative cosine margins below (such as state vs central health overlaps) and add disambiguating eligibility cues directly in scheme passages.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Side-by-Side Live Matryoshka Prefix Truncation Matrix */}
      {matryoshka && (
        <section className="squircle-card overflow-hidden border border-[#E5E0D5] bg-white/95 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-col gap-1 border-b border-[#E5E0D5] px-6 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div>
              <h2 className="font-display text-base font-semibold text-stone-900 dark:text-white">
                Matryoshka Dimension Trade-Off (Measured Live)
              </h2>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                Click any row to inspect per-language retrieval at that prefix dimension.
              </p>
            </div>
            <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
              Native vector: {matryoshka.nativeDimensions}d · {matryoshka.latencyMs} ms
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E0D5] bg-[#FAF8F3] text-xs font-medium text-stone-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-3">Prefix Cutoff</th>
                  <th className="px-6 py-3 text-right">Compression</th>
                  <th className="px-6 py-3 text-right">Float32 / Int8</th>
                  <th className="px-6 py-3 text-right">Recall@1</th>
                  <th className="px-6 py-3 text-right">Recall@3</th>
                  <th className="px-6 py-3 text-right">MRR</th>
                  <th className="px-6 py-3 text-right">Mean Positive</th>
                  <th className="px-6 py-3 text-right">Avg Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC] dark:divide-slate-800">
                {matryoshka.rows.map((row) => {
                  const isActive = dimensions === row.dimensions;
                  return (
                    <tr
                      key={row.dimensions}
                      onClick={() => onChangeDimensions(row.dimensions)}
                      className={`cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-blue-50/70 dark:bg-slate-800/80'
                          : 'hover:bg-[#FAF8F3] dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="px-6 py-3.5 font-mono text-xs font-semibold text-stone-900 dark:text-white whitespace-nowrap">
                        {row.effectiveDimensions}d{isActive ? ' · Selected' : ''}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-stone-700 dark:text-slate-300 whitespace-nowrap">
                        {row.compressionRatio}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-stone-600 dark:text-slate-400 whitespace-nowrap">
                        {(row.bytesPerVectorFloat32 / 1024).toFixed(1)} KB / {row.bytesPerVectorInt8} B
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-stone-900 dark:text-white">
                        {row.recallAt1}%
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-stone-900 dark:text-white">
                        {row.recallAt3}%
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-stone-800 dark:text-slate-200">
                        {row.mrr.toFixed(4)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-stone-700 dark:text-slate-300">
                        {row.meanPositiveScore.toFixed(4)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        +{row.avgMargin.toFixed(4)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Per-Case Benchmark Table */}
      {summary && (
        <section className="squircle-card overflow-hidden border border-[#E5E0D5] bg-white/95 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex items-center justify-between border-b border-[#E5E0D5] px-6 py-4 dark:border-slate-800">
            <h2 className="font-display text-base font-semibold text-stone-900 dark:text-white">
              Per-Language Evaluation Results ({Math.min(dimensions, summary.nativeDimensions)}d · {summary.retrievalStrategy})
            </h2>
            <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
              {summary.modelId} · {summary.engineMode === 'param2-live' ? 'Live API' : 'Local Projector'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E0D5] bg-[#FAF8F3] text-xs font-medium text-stone-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3">Case</th>
                  <th className="px-5 py-3">Query Language</th>
                  <th className="px-5 py-3">Citizen Query</th>
                  <th className="px-5 py-3">Expected Scheme (Doc Lang)</th>
                  <th className="px-5 py-3 text-right">Rank</th>
                  <th className="px-5 py-3 text-right">Target Score</th>
                  <th className="px-5 py-3 text-right">Margin</th>
                  <th className="px-5 py-3 text-right">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC] dark:divide-slate-800">
                {summary.cases.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FAF8F3] dark:hover:bg-slate-800/40">
                    <td className="px-5 py-3.5 font-mono text-xs text-stone-500 dark:text-slate-400 whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-stone-800 dark:text-slate-200 whitespace-nowrap">
                      {c.queryLanguage}
                    </td>
                    <td className="px-5 py-3.5 text-stone-700 dark:text-slate-300 max-w-xs">
                      {c.query}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-700 dark:text-slate-300">
                      <span className="font-medium text-stone-900 dark:text-white">
                        {c.expectedSchemeTitle}
                      </span>
                      <span className="text-stone-400 dark:text-slate-500">
                        {' '}
                        · {c.expectedDocLanguage}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-stone-900 dark:text-white">
                      #{c.expectedRank}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-xs text-stone-700 dark:text-slate-300">
                      {c.expectedScore.toFixed(4)}
                    </td>
                    <td
                      className={`px-5 py-3.5 text-right font-mono text-xs font-medium ${
                        c.margin >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {c.margin >= 0 ? `+${c.margin.toFixed(4)}` : c.margin.toFixed(4)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      {c.hitAt1 ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hit @1</span>
                        </span>
                      ) : c.hitAt3 ? (
                        <span className="text-xs font-semibold text-[#C2410C] dark:text-amber-400">
                          Hit @3
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Miss</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
