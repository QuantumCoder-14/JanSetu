import { useEffect, useState } from 'react';
import { Globe2, Moon, Sun, ChevronDown, ChevronUp } from 'lucide-react';
import { ComplaintRouterView } from './components/ComplaintRouterView.tsx';
import { EvaluationView } from './components/EvaluationView.tsx';
import { IndicDoodleWallpaper } from './components/IndicDoodleWallpaper.tsx';
import { ModelAuditView } from './components/ModelAuditView.tsx';
import { SchemeFinderView } from './components/SchemeFinderView.tsx';
import { TopNav, type WorkspaceTab } from './components/TopNav.tsx';
import {
  DEFAULT_LANGUAGE_CODE,
  INDIAN_LANGUAGES,
  getLanguageLocale,
  type IndianLangCode
} from './data/indianLanguages.ts';
import type { EmbeddingDimensions, RetrievalStrategy } from './types/civic.ts';

type ThemeMode = 'ivory' | 'dark';

const FEATURED_LANGS: IndianLangCode[] = ['en', 'hi', 'bn', 'mr', 'te', 'ta', 'gu'];

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('finder');
  const [dimensions, setDimensions] = useState<EmbeddingDimensions>(2048);
  const [strategy, setStrategy] = useState<RetrievalStrategy>('multi-view');
  const [langCode, setLangCode] = useState<IndianLangCode>(() => {
    try {
      const saved = localStorage.getItem('jansetu_lang') as IndianLangCode | null;
      return saved && INDIAN_LANGUAGES.some((l) => l.code === saved) ? saved : DEFAULT_LANGUAGE_CODE;
    } catch {
      return DEFAULT_LANGUAGE_CODE;
    }
  });
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('jansetu_theme') === 'dark' ? 'dark' : 'ivory';
    } catch {
      return 'ivory';
    }
  });
  const [showAllLanguages, setShowAllLanguages] = useState<boolean>(false);

  const [finderSampleTrigger, setFinderSampleTrigger] = useState<number>(0);
  const [routerSampleTrigger, setRouterSampleTrigger] = useState<number>(0);
  const [evalTrigger, setEvalTrigger] = useState<number>(0);
  const [auditTrigger, setAuditTrigger] = useState<number>(0);

  const locale = getLanguageLocale(langCode);

  useEffect(() => {
    try {
      localStorage.setItem('jansetu_lang', langCode);
    } catch {
      // ignore storage failure
    }
  }, [langCode]);

  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('jansetu_theme', themeMode);
    } catch {
      // ignore storage failure
    }
  }, [themeMode]);

  const handlePrimaryAction = () => {
    if (activeTab === 'finder') setFinderSampleTrigger((n) => n + 1);
    else if (activeTab === 'router') setRouterSampleTrigger((n) => n + 1);
    else if (activeTab === 'evaluation') setEvalTrigger((n) => n + 1);
    else setAuditTrigger((n) => n + 1);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#E7DEC9] text-stone-900 transition-colors dark:bg-[#070D17] dark:text-slate-100">
      <IndicDoodleWallpaper />

      <div className="relative z-10 flex min-h-screen flex-col">
        <TopNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onPrimaryAction={handlePrimaryAction}
          locale={locale}
        />

        {/* Built in India Strip + 23 Official Language Mode Selector + Theme Switch */}
        <div className="border-b border-[#D8CEBA] bg-white/88 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/88">
          <div className="mx-auto max-w-[1600px] px-4 py-3.5 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              {/* Built in India · Built for India Squircle Emblem */}
              <div className="flex items-center gap-3">
                <div className="squircle-sm flex h-10 w-10 shrink-0 items-center justify-center border border-[#E5E0D5] bg-[#FAF6EE] dark:border-slate-700 dark:bg-slate-800">
                  <svg
                    viewBox="0 0 32 32"
                    className="h-6 w-6 text-[#1B365D] dark:text-amber-400"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="16" cy="16" r="3" fill="#EA580C" />
                    <path
                      d="M16 3.5v4.5M16 24v4.5M3.5 16H8M24 16h4.5M7.2 7.2l3.2 3.2M21.6 21.6l3.2 3.2M24.8 7.2l-3.2 3.2M10.4 21.6l-3.2 3.2"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-stone-900 dark:text-slate-100">
                    {locale.motto}
                  </p>
                  <p className="text-[11px] text-stone-500 dark:text-slate-400">
                    22 Eighth Schedule Languages + English · {locale.nativeName} ({locale.englishName})
                  </p>
                </div>
              </div>

              {/* Duolingo-style Tactile Language Switchers + Theme Switch */}
              <div className="flex flex-wrap items-center gap-2">
                {FEATURED_LANGS.map((code) => {
                  const l = getLanguageLocale(code);
                  const active = langCode === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLangCode(code)}
                      className={`duo-btn px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                        active ? 'duo-btn-active' : 'duo-btn-secondary'
                      }`}
                    >
                      {l.nativeName}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setShowAllLanguages((v) => !v)}
                  className={`duo-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    !FEATURED_LANGS.includes(langCode) || showAllLanguages
                      ? 'duo-btn-saffron'
                      : 'duo-btn-secondary'
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All 23 Official</span>
                  {showAllLanguages ? (
                    <ChevronUp className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setThemeMode(themeMode === 'ivory' ? 'dark' : 'ivory')}
                  aria-label="Toggle Ivory or Night Desk theme"
                  className="duo-btn duo-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  {themeMode === 'ivory' ? (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[#1B365D]" aria-hidden="true" />
                      <span>Night</span>
                    </>
                  ) : (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>Ivory</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Expanded 23-Language Constitutional Squircle Drawer */}
            {showAllLanguages && (
              <div className="mt-4 border-t border-[#E5E0D5] pt-4 dark:border-slate-800">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {INDIAN_LANGUAGES.map((l) => {
                    const active = langCode === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLangCode(l.code);
                          setShowAllLanguages(false);
                        }}
                        className={`duo-btn flex flex-col items-start px-3 py-2 text-left ${
                          active ? 'duo-btn-active' : 'duo-btn-secondary'
                        }`}
                      >
                        <span className="text-xs font-semibold leading-snug truncate w-full">
                          {l.nativeName}
                        </span>
                        <span className="text-[11px] opacity-75 truncate w-full">
                          {l.englishName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-8 sm:px-6 lg:px-10">
          {activeTab === 'finder' && (
            <SchemeFinderView
              dimensions={dimensions}
              onChangeDimensions={setDimensions}
              strategy={strategy}
              onChangeStrategy={setStrategy}
              locale={locale}
              externalSampleTrigger={finderSampleTrigger}
            />
          )}

          {activeTab === 'router' && (
            <ComplaintRouterView
              dimensions={dimensions}
              locale={locale}
              externalSampleTrigger={routerSampleTrigger}
            />
          )}

          {activeTab === 'evaluation' && (
            <EvaluationView
              dimensions={dimensions}
              onChangeDimensions={setDimensions}
              strategy={strategy}
              onChangeStrategy={setStrategy}
              externalRunTrigger={evalTrigger}
            />
          )}

          {activeTab === 'audit' && <ModelAuditView externalRefreshTrigger={auditTrigger} />}
        </main>

        <footer className="border-t border-[#D8CEBA] bg-white/82 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/82">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-5 text-xs text-stone-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
            <p>
              JanSetu · {locale.motto} · 22 Eighth Schedule Languages &amp; English
            </p>
            <p>
              BharatGen Embeddathon 2026 · Single-Model Embedding Retrieval (Zero LLM)
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
