'use client';

import { usePathname } from 'next/navigation';
import { Bell, Search, Globe, ChevronRight } from 'lucide-react';
import { useApp } from '@/lib/context';
import { LANGUAGE_LABELS, type Language } from '@/lib/types';
import { useState } from 'react';

const pathLabels: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/map': 'Map Intelligence',
  '/recommendations': 'AI Recommendations',
  '/planner': 'Development Planner',
  '/copilot': 'AI Copilot',
  '/reports': 'Reports',
  '/settings': 'Settings',
  '/submit': 'Citizen Submission Portal',
};

export default function Header() {
  const pathname = usePathname();
  const { language, setLanguage } = useApp();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentPage = Object.entries(pathLabels).find(([path]) =>
    pathname.startsWith(path)
  );

  return (
    <header
      className="h-14 flex items-center justify-between px-6 border-b flex-shrink-0"
      style={{
        background: 'var(--bg-secondary)',
        borderColor: 'var(--border-primary)',
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px]">
        <span style={{ color: 'var(--text-muted)' }}>JanVaani AI</span>
        {currentPage && (
          <>
            <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {currentPage[1]}
            </span>
          </>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            type="text"
            placeholder="Search submissions, projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field text-[13px]"
            style={{
              paddingLeft: '34px',
              width: '260px',
              height: '34px',
              background: 'var(--bg-tertiary)',
            }}
          />
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="btn-ghost text-[12px] gap-1"
            style={{ padding: '6px 10px' }}
          >
            <Globe size={14} />
            {LANGUAGE_LABELS[language]}
          </button>
          {showLangDropdown && (
            <div
              className="absolute right-0 top-full mt-1 rounded-lg border py-1 z-50 min-w-[140px]"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-primary)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setLanguage(lang);
                    setShowLangDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 text-[13px] hover:bg-[var(--bg-hover)] transition-colors"
                  style={{
                    color: lang === language ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  }}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="btn-ghost relative" style={{ padding: '6px' }}>
          <Bell size={18} />
          <span
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
            style={{
              background: 'var(--status-critical)',
              color: 'white',
            }}
          >
            5
          </span>
        </button>
      </div>
    </header>
  );
}
