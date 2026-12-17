import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Globe2,
  Languages,
  Layers,
  Mic,
  MicOff,
  Phone,
  Plus,
  Search,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { CIVIC_DOCUMENTS, SAMPLE_QUERIES } from '../data/civicCorpus.ts';
import {
  INDIAN_LANGUAGES,
  getLanguageLocale,
  type IndianLangCode,
  type IndianLanguageLocale
} from '../data/indianLanguages.ts';
import { translateSchemeForLanguage } from '../data/schemeTranslations.ts';
import { useVoiceDictation } from '../hooks/useVoiceDictation.ts';
import type {
  CivicDocument,
  EmbeddingDimensions,
  RetrievalStrategy,
  SchemeCategory,
  SearchResponse,
  SearchResultItem
} from '../types/civic.ts';

interface SchemeFinderViewProps {
  dimensions: EmbeddingDimensions;
  onChangeDimensions: (dim: EmbeddingDimensions) => void;
  strategy: RetrievalStrategy;
  onChangeStrategy: (strategy: RetrievalStrategy) => void;
  locale: IndianLanguageLocale;
  externalSampleTrigger: number;
}

const CATEGORIES: Array<'All' | SchemeCategory> = [
  'All',
  'Agriculture & Farmers',
  'Healthcare & Insurance',
  'Education & Scholarships',
  'Livelihood & MSME',
  'Housing & Urban Civic',
  'Women & Social Security',
  'Legal Aid & Rights'
];

const DIMENSION_OPTIONS: EmbeddingDimensions[] = [2048, 1024, 512, 256];

export const SchemeFinderView: React.FC<SchemeFinderViewProps> = ({
  dimensions,
  onChangeDimensions,
  strategy,
  onChangeStrategy,
  locale,
  externalSampleTrigger
}) => {
  const [query, setQuery] = useState<string>(SAMPLE_QUERIES[0].query);
  const [category, setCategory] = useState<'All' | SchemeCategory>('All');
  const [docLangFilter, setDocLangFilter] = useState<string>('All');
  const [showAllResults, setShowAllResults] = useState<boolean>(false);
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<CivicDocument>(CIVIC_DOCUMENTS[0]);
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [sampleIndex, setSampleIndex] = useState<number>(0);

  // Add custom scheme circular drawer state
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newLang, setNewLang] = useState<string>('Hindi');
  const [newCategory, setNewCategory] = useState<SchemeCategory>('Agriculture & Farmers');
  const [newPassage, setNewPassage] = useState<string>('');
  const [addingScheme, setAddingScheme] = useState<boolean>(false);
  const [inspectorLang, setInspectorLang] = useState<IndianLangCode>(locale.code);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInspectorLang(locale.code);
  }, [locale.code]);

  const translatedDoc = translateSchemeForLanguage(selectedDoc, inspectorLang);
  const inspectorLocale = getLanguageLocale(inspectorLang);

  const {
    isListening,
    voiceNotice,
    toggleListening,
    activeBcp47
  } = useVoiceDictation({
    langCode: locale.code,
    onTranscript: (spokenText, isFinal) => {
      setQuery(spokenText);
      if (isFinal) {
        void runSearch(spokenText, dimensions, category, strategy);
      }
    },
    onFallbackFocus: () => searchInputRef.current?.focus()
  });

  const runSearch = async (
    targetQuery: string,
    targetDims: EmbeddingDimensions,
    targetCategory: string,
    targetStrategy: RetrievalStrategy
  ) => {
    const trimmed = targetQuery.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          dimensions: targetDims,
          category: targetCategory,
          strategy: targetStrategy
        })
      });
      if (!res.ok) {
        throw new Error('Unable to complete semantic search');
      }
      const data = (await res.json()) as SearchResponse;
      setSearchResponse(data);
      if (data.results.length > 0) {
        setSelectedDoc(data.results[0].document);
        setSelectedScore(data.results[0].score);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void runSearch(query, dimensions, category, strategy);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dimensions, category, strategy]);

  useEffect(() => {
    if (externalSampleTrigger > 0) {
      if (locale.code !== 'en' && query !== locale.sampleCitizenQuery) {
        setQuery(locale.sampleCitizenQuery);
        void runSearch(locale.sampleCitizenQuery, dimensions, category, strategy);
        return;
      }
      const nextIdx = (sampleIndex + 1) % SAMPLE_QUERIES.length;
      setSampleIndex(nextIdx);
      const nextQuery = SAMPLE_QUERIES[nextIdx].query;
      setQuery(nextQuery);
      void runSearch(nextQuery, dimensions, category, strategy);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSampleTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(query, dimensions, category, strategy);
  };

  const handlePickSample = (sampleQuery: string, idx: number) => {
    setSampleIndex(idx);
    setQuery(sampleQuery);
    void runSearch(sampleQuery, dimensions, category, strategy);
  };

  const handleAddScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPassage.trim()) return;
    setAddingScheme(true);
    try {
      const res = await fetch('/api/schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim(),
          documentLanguage: newLang,
          category: newCategory,
          passage: newPassage.trim()
        })
      });
      if (!res.ok) throw new Error('Could not index scheme');
      setNewTitle('');
      setNewPassage('');
      setShowAddForm(false);
      await runSearch(query, dimensions, category, strategy);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add scheme');
    } finally {
      setAddingScheme(false);
    }
  };

  const rawResults: SearchResultItem[] = searchResponse?.results ?? [];
  const availableDocLanguages = [
    'All',
    ...Array.from(new Set(rawResults.map((r) => r.document.documentLanguage)))
  ];
  const filteredResults =
    docLangFilter === 'All'
      ? rawResults
      : rawResults.filter((r) => r.document.documentLanguage === docLangFilter);
  const visibleResults = showAllResults ? filteredResults : filteredResults.slice(0, 12);
  const topScore = filteredResults[0]?.score ?? 1;
  const nativeDims = searchResponse?.nativeDimensions ?? 2048;
  const activeDimOptions = DIMENSION_OPTIONS.filter((d) => d <= nativeDims);

  return (
    <div className="space-y-8">
      {/* Hero & Search Workbench */}
      <section className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#C2410C] dark:text-amber-400">
              Param 2 Embedding · {rawResults.length || CIVIC_DOCUMENTS.length} Central &amp; State Schemes Indexed · Pure Retrieval (Zero LLM)
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance] dark:text-white">
              {locale.heroTitle}
            </h1>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base dark:text-slate-300">
              {locale.heroSubtitle}
            </p>
          </div>

          {/* Retrieval Strategy & Matryoshka Dimension Controls */}
          <div className="flex flex-col items-start gap-3 lg:items-end shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400 mr-1">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Retrieval
              </span>
              <button
                type="button"
                onClick={() => onChangeStrategy('multi-view')}
                className={`duo-btn px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  strategy === 'multi-view' ? 'duo-btn-active' : 'duo-btn-secondary'
                }`}
              >
                Multi-View Fusion
              </button>
              <button
                type="button"
                onClick={() => onChangeStrategy('single-vector')}
                className={`duo-btn px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  strategy === 'single-vector' ? 'duo-btn-active' : 'duo-btn-secondary'
                }`}
              >
                Single-Vector
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 dark:text-slate-400 mr-1">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Dims
              </span>
              {activeDimOptions.map((dim) => {
                const active = dimensions === dim;
                return (
                  <button
                    key={dim}
                    type="button"
                    onClick={() => onChangeDimensions(dim)}
                    className={`duo-btn px-3 py-1.5 font-mono text-xs font-semibold whitespace-nowrap shrink-0 ${
                      active ? 'duo-btn-active' : 'duo-btn-secondary'
                    }`}
                  >
                    {dim}d
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="duo-btn duo-btn-saffron inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showAddForm ? 'Close Form' : 'Index Circular'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Optional Custom Circular Indexer */}
        {showAddForm && (
          <form
            onSubmit={handleAddScheme}
            className="squircle-panel mt-6 space-y-4 border border-[#E5E0D5] bg-[#FAF8F3] p-5 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-stone-900 dark:text-white">
                Index a New State or District Scheme Circular
              </h2>
              <span className="text-xs text-stone-500 dark:text-slate-400">
                Embedded immediately on submit
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Scheme Title (e.g. Ladki Bahin Yojana)"
                className="squircle-sm border border-[#D8D0C2] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as SchemeCategory)}
                className="squircle-sm border border-[#D8D0C2] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={newLang}
                onChange={(e) => setNewLang(e.target.value)}
                placeholder="Document Language (e.g. Marathi)"
                className="squircle-sm border border-[#D8D0C2] bg-white px-3 py-2 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <textarea
              required
              rows={3}
              value={newPassage}
              onChange={(e) => setNewPassage(e.target.value)}
              placeholder="Paste official scheme description, eligibility, and benefits in any Indian language or English..."
              className="squircle-sm w-full border border-[#D8D0C2] bg-white p-3 text-sm text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="duo-btn duo-btn-secondary px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={addingScheme}
                className="duo-btn duo-btn-primary px-4 py-2 text-xs font-semibold disabled:opacity-50"
              >
                {addingScheme ? 'Indexing...' : 'Embed & Add Scheme'}
              </button>
            </div>
          </form>
        )}

        {/* Search Input Form */}
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                dir={locale.rtl ? 'rtl' : 'ltr'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={locale.searchPlaceholder}
                aria-label="Search government schemes and citizen advisories"
                className="squircle-sm w-full border-2 border-[#D8D0C2] bg-white py-3.5 pl-11 pr-10 text-base text-stone-900 placeholder:text-stone-400 transition-colors focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={toggleListening}
              aria-label={`Accessibility voice input in ${locale.englishName} (${activeBcp47})`}
              aria-pressed={isListening}
              title={`Accessibility voice input in ${locale.nativeName} (${activeBcp47}) via browser Web Speech API`}
              className={`duo-btn inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 ${
                isListening ? 'duo-btn-saffron' : 'duo-btn-secondary'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-4 w-4 animate-pulse" aria-hidden="true" />
                  <span>Listening ({locale.code.toUpperCase()})</span>
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4 text-[#EA580C] dark:text-amber-400" aria-hidden="true" />
                  <span>Voice</span>
                </>
              )}
            </button>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="duo-btn duo-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <span>{loading ? 'Embedding...' : locale.findButton}</span>
            </button>
          </div>
          {voiceNotice && (
            <p className="mt-2.5 text-xs font-medium text-[#C2410C] dark:text-amber-300">
              {voiceNotice}
            </p>
          )}
          {searchResponse?.normalizedQuery && (
            <p className="mt-2 text-xs text-stone-600 dark:text-slate-300">
              <span className="font-semibold text-[#1B365D] dark:text-amber-300">
                Normalized dialect / voice query:
              </span>{' '}
              &ldquo;{searchResponse.normalizedQuery}&rdquo;
            </p>
          )}
          {searchResponse?.confidenceLevel === 'low' && (
            <p className="mt-1.5 text-xs text-stone-500 dark:text-slate-400">
              Low match margin — try adding specific keywords (e.g., बिजली, सोलर पंप, फसल बीमा, छात्रवृत्ति, आवास) or picking a category filter below.
            </p>
          )}
        </form>

        {/* Multilingual Sample Queries Bar + Active Locale Native Sample */}
        <div className="mt-5 border-t border-[#ECE7DC] pt-4 dark:border-slate-800">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-stone-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try cross-lingual citizen queries</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery(locale.sampleCitizenQuery);
                void runSearch(locale.sampleCitizenQuery, dimensions, category, strategy);
              }}
              className="duo-btn duo-btn-saffron px-3 py-1.5 text-xs font-semibold"
            >
              {locale.sampleAction} ({locale.nativeName})
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUERIES.map((sample, idx) => {
              const isSelected = query === sample.query;
              return (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => handlePickSample(sample.query, idx)}
                  title={sample.englishGloss}
                  className={`duo-btn px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    isSelected ? 'duo-btn-active' : 'duo-btn-secondary'
                  }`}
                >
                  {sample.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact Unified Filter & Query Attribution Toolbar */}
      <div className="squircle-panel flex flex-wrap items-center justify-between gap-3 border border-[#E5E0D5] bg-white/95 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`duo-btn px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  active ? 'duo-btn-primary' : 'duo-btn-secondary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 ml-auto">
          <div className="flex items-center gap-1.5">
            <label
              htmlFor="doc-lang-filter"
              className="text-xs font-medium text-stone-500 dark:text-slate-400 whitespace-nowrap"
            >
              Doc Language:
            </label>
            <select
              id="doc-lang-filter"
              value={docLangFilter}
              onChange={(e) => setDocLangFilter(e.target.value)}
              className="squircle-sm border border-[#D8D0C2] bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {availableDocLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {searchResponse && (
            <p className="w-fit font-mono text-xs text-stone-500 dark:text-slate-400 whitespace-nowrap">
              <span className="font-semibold text-stone-800 dark:text-slate-200">
                {searchResponse.detectedScript}
              </span>
              <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
              <span>{filteredResults.length} ranked</span>
              <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
              <span>{searchResponse.latencyMs} ms</span>
            </p>
          )}
        </div>
      </div>

      {error && (
        <div className="squircle-panel border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Two-Column Results + Authentic Document Inspector (Wider 6/6 Base) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Ranked Results Column */}
        <div className="space-y-3.5 lg:col-span-6">
          {loading && visibleResults.length === 0 ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="squircle-panel h-36 animate-pulse border border-[#E5E0D5] bg-white/95 p-5 dark:border-slate-800 dark:bg-slate-900/95"
                />
              ))}
            </div>
          ) : visibleResults.length === 0 ? (
            <div className="squircle-card border border-[#E5E0D5] bg-white/95 p-10 text-center dark:border-slate-800 dark:bg-slate-900/95">
              <p className="text-sm font-medium text-stone-900 dark:text-white">
                No schemes match the current filter
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                Reset category or document language filters to view all indexed schemes.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setDocLangFilter('All');
                }}
                className="duo-btn duo-btn-primary mt-4 px-4 py-2 text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {visibleResults.map((item) => {
                const isSelected = selectedDoc.id === item.document.id;
                const barPct = topScore > 0 ? Math.max(8, Math.round((item.score / topScore) * 100)) : 10;
                const cardTranslation =
                  locale.code !== 'en'
                    ? translateSchemeForLanguage(item.document, locale.code)
                    : null;

                return (
                  <button
                    key={item.document.id}
                    type="button"
                    onClick={() => {
                      setSelectedDoc(item.document);
                      setSelectedScore(item.score);
                    }}
                    className={`squircle-panel w-full text-left border p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] ${
                      isSelected
                        ? 'border-[#1B365D] bg-white ring-2 ring-[#1B365D]/15 dark:border-amber-400 dark:bg-slate-900 dark:ring-amber-400/20'
                        : 'border-[#E5E0D5] bg-white/95 hover:border-stone-400 dark:border-slate-800 dark:bg-slate-900/95 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <p className="text-xs text-stone-500 dark:text-slate-400">
                          <span className="font-mono font-semibold text-stone-800 dark:text-slate-200">
                            #{item.rank}
                          </span>
                          <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
                          <span>
                            {cardTranslation
                              ? cardTranslation.translatedCategory
                              : item.document.category}
                          </span>
                          <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
                          <span>Doc in {item.document.documentLanguage}</span>
                          {item.crossLingualMatch && (
                            <>
                              <span className="mx-1.5 text-stone-300 dark:text-slate-700">·</span>
                              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                                Cross-lingual match
                              </span>
                            </>
                          )}
                        </p>
                        <h2 className="font-display text-lg font-semibold text-stone-900 dark:text-white">
                          {item.document.title}
                        </h2>
                        <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                          {item.document.regionalTitle}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="font-mono text-sm font-semibold text-[#1B365D] dark:text-amber-300">
                          {item.score.toFixed(4)}
                        </div>
                        <div className="text-[11px] text-stone-400 dark:text-slate-500">cosine</div>
                      </div>
                    </div>

                    <p
                      dir={locale.rtl ? 'rtl' : 'ltr'}
                      className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300 line-clamp-2"
                    >
                      {cardTranslation ? cardTranslation.translatedBenefit : item.document.benefitSummary}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ECE7DC] dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-[#1B365D] dark:bg-amber-400 transition-transform duration-200"
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                      {item.matchedConcepts.length > 0 && (
                        <span className="text-xs text-stone-500 dark:text-slate-400 truncate max-w-[260px]">
                          {item.matchedConcepts.join(' · ')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

              {filteredResults.length > 12 && (
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllResults((v) => !v)}
                    className="duo-btn duo-btn-secondary px-5 py-2.5 text-xs font-semibold"
                  >
                    {showAllResults
                      ? 'Show Top 12 Matches'
                      : `Show All ${filteredResults.length} Ranked Schemes`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky Wide Document Inspector (Verbatim + Full 23-Language Translation) */}
        <aside className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="squircle-card border border-[#E5E0D5] bg-white/95 p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/95">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE7DC] pb-4 dark:border-slate-800">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-stone-500 dark:text-slate-400">
                  {selectedDoc.authority} · {selectedDoc.documentLanguage} Record · {translatedDoc.translatedCategory}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-stone-900 dark:text-white">
                  {selectedDoc.title}
                </h3>
                <p className="mt-0.5 text-sm text-stone-500 dark:text-slate-400">
                  {selectedDoc.regionalTitle}
                </p>
              </div>
              {selectedScore !== null && (
                <div className="squircle-sm shrink-0 border border-[#E5E0D5] bg-[#FAF8F3] px-3 py-2 text-right dark:border-slate-800 dark:bg-slate-950">
                  <span className="font-mono text-base font-semibold text-[#1B365D] dark:text-amber-300">
                    {selectedScore.toFixed(4)}
                  </span>
                  <p className="text-[11px] text-stone-400 dark:text-slate-500">similarity</p>
                </div>
              )}
            </div>

            {/* Language Switcher for Translating Every Yojana Into All 23 Official Languages */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ECE7DC] bg-[#FAF8F3] px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
              <label
                htmlFor="inspector-lang-select"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-slate-200"
              >
                <Globe2 className="h-3.5 w-3.5 text-[#C2410C] dark:text-amber-400" aria-hidden="true" />
                <span>{translatedDoc.labels.languageSelectLabel}</span>
              </label>
              <select
                id="inspector-lang-select"
                value={inspectorLang}
                onChange={(e) => setInspectorLang(e.target.value as IndianLangCode)}
                className="squircle-sm border border-[#D8D0C2] bg-white px-3 py-1.5 text-xs font-semibold text-stone-900 focus:border-[#1B365D] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {INDIAN_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName} ({l.englishName})
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 space-y-5">
              {/* 1. Always keep Retrieved Official Passage (Verbatim) untouched */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 dark:text-slate-200">
                    <FileText className="h-3.5 w-3.5 text-stone-500 dark:text-slate-400" aria-hidden="true" />
                    <span>Retrieved Official Passage (Verbatim · {selectedDoc.documentLanguage})</span>
                  </h4>
                </div>
                <p className="squircle-panel mt-2 bg-[#FAF8F3] p-4 text-sm leading-relaxed text-stone-700 border border-[#E5E0D5] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {selectedDoc.passage}
                </p>
              </div>

              {/* 2. Full Translated Official Passage & Summary in Selected Language */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B365D] dark:text-amber-300">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {translatedDoc.labels.translatedHeading} ({inspectorLocale.nativeName})
                    </span>
                  </h4>
                  {translatedDoc.isNativeMatch && (
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {translatedDoc.labels.nativeMatchNote}
                    </span>
                  )}
                </div>
                <p
                  dir={inspectorLocale.rtl ? 'rtl' : 'ltr'}
                  className="squircle-panel mt-2 border border-[#D4DFEF] bg-[#F4F7FC] p-4 text-sm leading-relaxed text-stone-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
                >
                  {translatedDoc.translatedPassage}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-stone-800 dark:text-slate-200">
                  {translatedDoc.labels.eligibilityHeading}
                </h4>
                <ul className="mt-2 space-y-2" dir={inspectorLocale.rtl ? 'rtl' : 'ltr'}>
                  {translatedDoc.translatedEligibility.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2 text-sm text-stone-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-stone-800 dark:text-slate-200">
                  {translatedDoc.labels.documentsHeading}
                </h4>
                <p
                  dir={inspectorLocale.rtl ? 'rtl' : 'ltr'}
                  className="mt-1.5 text-sm text-stone-600 dark:text-slate-300"
                >
                  {translatedDoc.translatedDocuments.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ECE7DC] pt-4 dark:border-slate-800">
                <div className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-slate-300">
                  <Phone className="h-3.5 w-3.5 text-stone-400 dark:text-slate-500" aria-hidden="true" />
                  <span>{translatedDoc.labels.helplineLabel}: </span>
                  <span className="font-mono font-semibold text-stone-900 dark:text-white">
                    {selectedDoc.helpline}
                  </span>
                </div>

                <a
                  href={selectedDoc.officialPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B365D] hover:underline dark:text-amber-400 whitespace-nowrap shrink-0"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
