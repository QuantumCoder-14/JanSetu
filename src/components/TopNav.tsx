import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { IndianLanguageLocale } from '../data/indianLanguages.ts';

export type WorkspaceTab = 'finder' | 'router' | 'evaluation' | 'audit';

interface TopNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onPrimaryAction: () => void;
  locale: IndianLanguageLocale;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeTab,
  onSelectTab,
  onPrimaryAction,
  locale
}) => {
  const navItems: Array<{ id: WorkspaceTab; label: string }> = [
    { id: 'finder', label: locale.navFinder },
    { id: 'router', label: locale.navRouter },
    { id: 'evaluation', label: locale.navEvaluation },
    { id: 'audit', label: locale.navAudit }
  ];

  const ctaLabel =
    activeTab === 'finder'
      ? locale.sampleAction
      : activeTab === 'router'
        ? 'Test Grievance'
        : activeTab === 'evaluation'
          ? 'Run Benchmark'
          : 'Refresh Log';

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E0D5] bg-[#FAF8F3]/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#EA580C] via-[#F7F3E8] to-[#15803D] dark:via-slate-800"
      />
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onSelectTab('finder')}
          className="font-display text-xl font-bold tracking-tight text-stone-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] rounded"
        >
          JanSetu
        </button>

        <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Primary workspaces">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] ${
                  isActive
                    ? 'text-[#1B365D] dark:text-amber-300'
                    : 'text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C2410C] dark:bg-amber-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="duo-btn duo-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2"
          >
            <span className="max-w-[140px] truncate">{ctaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};
