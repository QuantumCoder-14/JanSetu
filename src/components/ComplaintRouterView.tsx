import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Building2, CheckCircle2, Clock, Mic, MicOff, Send } from 'lucide-react';
import { HISTORICAL_COMPLAINTS } from '../data/civicCorpus.ts';
import type { IndianLanguageLocale } from '../data/indianLanguages.ts';
import { useVoiceDictation } from '../hooks/useVoiceDictation.ts';
import type {
  EmbeddingDimensions,
  GrievanceRouteResponse,
  GrievanceTicket
} from '../types/civic.ts';

interface ComplaintRouterViewProps {
  dimensions: EmbeddingDimensions;
  locale: IndianLanguageLocale;
  externalSampleTrigger: number;
}

const SAMPLE_GRIEVANCES = [
  {
    label: 'Broken Handpump (English → matches Hindi)',
    ward: 'Ward 4, Sitapur',
    text: 'The main handpump at Ward 4 square has been broken for 5 days and dirty foul-smelling water is coming from the tap.'
  },
  {
    label: 'Burnt Transformer (Hinglish)',
    ward: 'Sector 2, Rewari',
    text: 'Kal raat se mohalle ka transformer jal gaya hai, 18 ghante se bijli nahi aa rahi hai.'
  },
  {
    label: 'Garbage & Dengue (Hindi → matches Tamil)',
    ward: 'Ward 18, Madurai',
    text: 'हमारी गली में एक हफ्ते से कचरा नहीं उठा है, नाली जाम है और मच्छरों से डेंगू फैल रहा है।'
  },
  {
    label: 'Pothole Road (English → matches Marathi)',
    ward: 'Taluka Shirur, Pune',
    text: 'Huge potholes on our village main road are flooded with rainwater causing daily bike accidents.'
  },
  {
    label: 'Ration Dealer Weight Fraud (Hindi → matches Bengali)',
    ward: 'Block Barasat',
    text: 'राशन कोटा डीलर पिछले दो महीने से कम गेहूं चावल दे रहा है और ई-पॉस मशीन खराब बताकर लौटा देता है।'
  }
];

export const ComplaintRouterView: React.FC<ComplaintRouterViewProps> = ({
  dimensions,
  locale,
  externalSampleTrigger
}) => {
  const [citizenText, setCitizenText] = useState<string>(SAMPLE_GRIEVANCES[0].text);
  const [ward, setWard] = useState<string>(SAMPLE_GRIEVANCES[0].ward);
  const [routeResult, setRouteResult] = useState<GrievanceRouteResponse | null>(null);
  const [tickets, setTickets] = useState<GrievanceTicket[]>(HISTORICAL_COMPLAINTS);
  const [loading, setLoading] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [sampleIdx, setSampleIdx] = useState<number>(0);
  const grievanceInputRef = useRef<HTMLTextAreaElement | null>(null);

  const {
    isListening,
    voiceNotice,
    toggleListening,
    activeBcp47
  } = useVoiceDictation({
    langCode: locale.code,
    onTranscript: (spokenText, isFinal) => {
      setCitizenText(spokenText);
      if (isFinal) {
        void analyzeGrievance(spokenText, ward, false);
      }
    },
    onFallbackFocus: () => grievanceInputRef.current?.focus()
  });

  const analyzeGrievance = async (text: string, location: string, saveToQueue = false) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLoading(true);
    setSavedNotice(null);
    try {
      const res = await fetch('/api/route-grievance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          citizenText: trimmed,
          wardOrDistrict: location,
          dimensions,
          saveToQueue
        })
      });
      if (!res.ok) throw new Error('Routing failed');
      const data = (await res.json()) as GrievanceRouteResponse & { tickets: GrievanceTicket[] };
      setRouteResult(data);
      if (Array.isArray(data.tickets)) {
        setTickets(data.tickets);
      }
      if (saveToQueue) {
        setSavedNotice(`Logged ticket ${data.ticketId} to ${data.routedDepartment.name}`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void analyzeGrievance(citizenText, ward, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dimensions]);

  useEffect(() => {
    if (externalSampleTrigger > 0) {
      const next = (sampleIdx + 1) % SAMPLE_GRIEVANCES.length;
      setSampleIdx(next);
      setCitizenText(SAMPLE_GRIEVANCES[next].text);
      setWard(SAMPLE_GRIEVANCES[next].ward);
      void analyzeGrievance(SAMPLE_GRIEVANCES[next].text, SAMPLE_GRIEVANCES[next].ward, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSampleTrigger]);

  const topDeptScore = routeResult?.departmentScores[0]?.score ?? 1;

  return (
    <div className="space-y-8">
      <section className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-medium text-[#C2410C] dark:text-amber-400">
            Zero-Shot Cross-Lingual Classification &amp; Duplicate Detection · {dimensions}d Cosine Space
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance] dark:text-white">
            Route citizen grievances across languages and flag duplicate complaints
          </h1>
          <p className="text-sm text-stone-600 dark:text-slate-300">
            Incoming grievances in any Indian script are embedded once and compared against department exemplars and active ward tickets—no translation API or LLM classifier used.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Input Column */}
          <div className="space-y-4 lg:col-span-6">
            <div className="space-y-1.5">
              <label
                htmlFor="grievance-text"
                className="block text-xs font-semibold text-stone-700 dark:text-slate-200"
              >
                Citizen Complaint ({locale.nativeName} / Any Language)
              </label>
              <textarea
                ref={grievanceInputRef}
                id="grievance-text"
                rows={4}
                dir={locale.rtl ? 'rtl' : 'ltr'}
                value={citizenText}
                onChange={(e) => setCitizenText(e.target.value)}
                placeholder="Paste or enter citizen grievance in Hindi, Tamil, Marathi, Bengali, Telugu, or English..."
                className="squircle-sm w-full border-2 border-[#D8D0C2] bg-white p-3.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1 space-y-1.5">
                <label
                  htmlFor="ward-input"
                  className="block text-xs font-semibold text-stone-700 dark:text-slate-200"
                >
                  Ward / Gram Panchayat / District
                </label>
                <input
                  id="ward-input"
                  type="text"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="squircle-sm w-full border-2 border-[#D8D0C2] bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleListening}
                  aria-label={`Accessibility voice grievance input in ${locale.englishName} (${activeBcp47})`}
                  aria-pressed={isListening}
                  title={`Accessibility voice input in ${locale.nativeName} (${activeBcp47}) via browser Web Speech API`}
                  className={`duo-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap ${
                    isListening ? 'duo-btn-saffron' : 'duo-btn-secondary'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                      <span>Listening</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5 text-[#EA580C] dark:text-amber-400" aria-hidden="true" />
                      <span>Voice</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  disabled={loading || !citizenText.trim()}
                  onClick={() => void analyzeGrievance(citizenText, ward, false)}
                  className="duo-btn duo-btn-secondary px-4 py-2.5 text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                >
                  {loading ? 'Routing...' : 'Analyze Routing'}
                </button>
                <button
                  type="button"
                  disabled={loading || !citizenText.trim()}
                  onClick={() => void analyzeGrievance(citizenText, ward, true)}
                  className="duo-btn duo-btn-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold disabled:opacity-50 whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Log to Queue</span>
                </button>
              </div>
            </div>

            {voiceNotice && (
              <p className="text-xs font-medium text-[#C2410C] dark:text-amber-300">
                {voiceNotice}
              </p>
            )}

            {savedNotice && (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{savedNotice}</span>
              </div>
            )}

            <div className="border-t border-[#ECE7DC] pt-4 dark:border-slate-800">
              <p className="mb-2 text-xs font-medium text-stone-500 dark:text-slate-400">
                Cross-lingual test scenarios
              </p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_GRIEVANCES.map((sample, idx) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => {
                      setSampleIdx(idx);
                      setCitizenText(sample.text);
                      setWard(sample.ward);
                      void analyzeGrievance(sample.text, sample.ward, false);
                    }}
                    className={`duo-btn px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                      citizenText === sample.text ? 'duo-btn-active' : 'duo-btn-secondary'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Routing & Duplicate Detection Output Column */}
          <div className="space-y-6 lg:col-span-6">
            {routeResult && (
              <>
                <div className="squircle-panel border border-[#E5E0D5] bg-[#FAF8F3] p-5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-stone-500 dark:text-slate-400">
                        Assigned Department · {routeResult.routedDepartment.code} · Script: {routeResult.detectedScript}
                      </p>
                      <h2 className="mt-1 inline-flex items-center gap-2 font-display text-xl font-bold text-stone-900 dark:text-white">
                        <Building2
                          className="h-5 w-5 text-[#1B365D] dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{routeResult.routedDepartment.name}</span>
                      </h2>
                      <p className="mt-1 text-xs text-stone-600 dark:text-slate-300">
                        Nodal Officer: {routeResult.routedDepartment.officerRole}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-base font-semibold text-[#1B365D] dark:text-amber-300">
                        {routeResult.routedDepartment.confidence.toFixed(4)}
                      </span>
                      <p className="inline-flex items-center justify-end gap-1 text-[11px] text-stone-500 dark:text-slate-400 w-full">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        SLA {routeResult.routedDepartment.slaHours}h
                      </p>
                    </div>
                  </div>

                  {/* Department Cosine Scores */}
                  <div className="mt-4 space-y-2 border-t border-[#E5E0D5] pt-4 dark:border-slate-800">
                    {routeResult.departmentScores.map((dept, i) => {
                      const pct =
                        topDeptScore > 0 ? Math.max(6, Math.round((dept.score / topDeptScore) * 100)) : 6;
                      return (
                        <div key={dept.departmentId} className="grid grid-cols-12 items-center gap-3 text-xs">
                          <span
                            className={`col-span-5 truncate ${
                              i === 0
                                ? 'font-semibold text-stone-900 dark:text-white'
                                : 'text-stone-600 dark:text-slate-400'
                            }`}
                          >
                            {dept.departmentName}
                          </span>
                          <div className="col-span-5 h-1.5 overflow-hidden rounded-full bg-[#E5E0D5] dark:bg-slate-800">
                            <div
                              className={`h-full rounded-full ${
                                i === 0
                                  ? 'bg-[#1B365D] dark:bg-amber-400'
                                  : 'bg-stone-400 dark:bg-slate-600'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="col-span-2 text-right font-mono text-stone-700 dark:text-slate-300">
                            {dept.score.toFixed(3)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cross-Lingual Duplicate Matches */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-stone-800 dark:text-slate-200">
                    Nearest Existing Tickets (Cross-Lingual Duplicate Check)
                  </h3>
                  <div className="squircle-panel divide-y divide-[#ECE7DC] overflow-hidden border border-[#E5E0D5] bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                    {routeResult.duplicateMatches.map((match) => (
                      <div key={match.ticket.id} className="p-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs text-stone-500 dark:text-slate-400">
                            <span className="font-mono font-medium text-stone-700 dark:text-slate-200">
                              {match.ticket.id}
                            </span>
                            <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
                            <span>{match.ticket.language}</span>
                            <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
                            <span>{match.ticket.wardOrDistrict}</span>
                          </p>
                          <div className="flex items-center gap-2 shrink-0">
                            {match.isLikelyDuplicate && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] dark:text-amber-400">
                                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Likely Repeat</span>
                              </span>
                            )}
                            <span className="font-mono text-xs font-semibold text-stone-800 dark:text-slate-200">
                              {match.similarity.toFixed(4)}
                            </span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-sm text-stone-700 dark:text-slate-300">
                          {match.ticket.citizenText}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Active Municipal Queue Table */}
      <section className="squircle-card overflow-hidden border border-[#E5E0D5] bg-white/95 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center justify-between border-b border-[#E5E0D5] px-6 py-4 dark:border-slate-800">
          <h2 className="font-display text-base font-semibold text-stone-900 dark:text-white">
            Active Multilingual Grievance Ledger
          </h2>
          <span className="font-mono text-xs text-stone-500 dark:text-slate-400">
            {tickets.length} tickets indexed
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E5E0D5] bg-[#FAF8F3] text-xs font-medium text-stone-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3">Ticket</th>
                <th className="px-6 py-3">Citizen Statement</th>
                <th className="px-6 py-3">Language</th>
                <th className="px-6 py-3">Routed Department</th>
                <th className="px-6 py-3 text-right">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DC] dark:divide-slate-800">
              {tickets.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => {
                    setCitizenText(t.citizenText);
                    setWard(t.wardOrDistrict);
                    void analyzeGrievance(t.citizenText, t.wardOrDistrict, false);
                  }}
                  className="cursor-pointer transition-colors hover:bg-[#FAF8F3] dark:hover:bg-slate-800/60"
                >
                  <td className="px-6 py-3.5 font-mono text-xs font-medium text-stone-700 dark:text-slate-300 whitespace-nowrap">
                    {t.id}
                  </td>
                  <td className="px-6 py-3.5 text-stone-800 dark:text-slate-200 max-w-md">
                    {t.citizenText}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-stone-600 dark:text-slate-400 whitespace-nowrap">
                    {t.language}
                  </td>
                  <td className="px-6 py-3.5 text-xs font-medium text-stone-800 dark:text-slate-200 whitespace-nowrap">
                    {t.departmentName}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono text-xs text-stone-500 dark:text-slate-400 whitespace-nowrap">
                    {t.submittedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
