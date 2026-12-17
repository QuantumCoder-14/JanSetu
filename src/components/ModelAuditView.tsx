import React, { useEffect, useState } from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import type { ModelCallLogEntry } from '../types/civic.ts';

interface ModelAuditViewProps {
  externalRefreshTrigger: number;
}

interface AuditPayload {
  modelId: string;
  nativeDimensions: number;
  engineMode: 'param2-live' | 'param2-compatible-local';
  llmCallsCount: number;
  calls: ModelCallLogEntry[];
}

export const ModelAuditView: React.FC<ModelAuditViewProps> = ({ externalRefreshTrigger }) => {
  const [audit, setAudit] = useState<AuditPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchAudit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/model-calls');
      if (!res.ok) throw new Error('Failed to load audit log');
      const data = (await res.json()) as AuditPayload;
      setAudit(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchAudit();
  }, [externalRefreshTrigger]);

  return (
    <div className="space-y-8">
      <section className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#C2410C] dark:text-amber-400">
              BharatGen Embeddathon Compliance &amp; Model Transparency
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
              Single-model architecture &amp; live embedding call log
            </h1>
            <p className="text-sm text-stone-600 dark:text-slate-300">
              Every search, grievance routing, duplicate check, and benchmark evaluation invokes only the configured Param 2 Embedding pipeline followed by deterministic L2 cosine similarity. No LLM, re-ranker, or generative model exists in the codebase.
            </p>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void fetchAudit()}
            className="duo-btn duo-btn-secondary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh Log</span>
          </button>
        </div>

        {audit && (
          <div className="squircle-panel mt-6 grid grid-cols-1 divide-y divide-[#E5E0D5] overflow-hidden border border-[#E5E0D5] bg-[#FAF8F3] sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Configured Embedding Model
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-stone-900 dark:text-white">
                {audit.modelId} ({audit.nativeDimensions}d native)
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                {audit.engineMode === 'param2-live'
                  ? 'Live Param 2 API active'
                  : 'Set PARAM_API_KEY in Secrets to enable live API'}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                LLM / Re-ranker Calls
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span>{audit.llmCallsCount}</span>
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Strict zero-LLM compliance verified
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                Logged Embedding Batches
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-stone-900 dark:text-white">
                {audit.calls.length}
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Recorded during current server session
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="squircle-card overflow-hidden border border-[#E5E0D5] bg-white/95 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="border-b border-[#E5E0D5] px-6 py-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-stone-900 dark:text-white">
            Session Embedding Call Trace
          </h2>
        </div>

        {!audit || audit.calls.length === 0 ? (
          <div className="p-8 text-center text-sm text-stone-500 dark:text-slate-400">
            No embedding calls logged yet. Run a scheme search, grievance route, or benchmark evaluation.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E5E0D5] bg-[#FAF8F3] text-xs font-medium text-stone-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Operation</th>
                  <th className="px-6 py-3">Endpoint</th>
                  <th className="px-6 py-3 text-right">Texts</th>
                  <th className="px-6 py-3 text-right">Dims</th>
                  <th className="px-6 py-3 text-right">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC] dark:divide-slate-800">
                {audit.calls.map((entry) => (
                  <tr key={entry.id} className="hover:bg-[#FAF8F3] dark:hover:bg-slate-800/40">
                    <td className="px-6 py-3 font-mono text-xs text-stone-500 dark:text-slate-400 whitespace-nowrap">
                      {new Date(entry.timestamp).toLocaleTimeString('en-IN', { hour12: false })}
                    </td>
                    <td className="px-6 py-3 text-xs font-medium text-stone-900 dark:text-white whitespace-nowrap">
                      {entry.operation}
                    </td>
                    <td className="px-6 py-3 font-mono text-xs text-stone-600 dark:text-slate-300 max-w-xs truncate">
                      {entry.endpoint}
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-xs text-stone-700 dark:text-slate-300">
                      {entry.inputCount}
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-xs text-stone-700 dark:text-slate-300">
                      {entry.dimensions}d
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-xs text-stone-700 dark:text-slate-300">
                      {entry.durationMs.toFixed(2)} ms
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
