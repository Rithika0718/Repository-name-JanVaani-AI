'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import AppShell from '@/components/layout/AppShell';
import CategoryTag from '@/components/ui/CategoryTag';
import PriorityBadge from '@/components/ui/PriorityBadge';
import StatusIndicator from '@/components/ui/StatusIndicator';
import { villages, submissions } from '@/lib/data';
import { CATEGORY_LABELS, type IssueCategory } from '@/lib/types';
import { getCategoryColor, formatNumber, timeAgo } from '@/lib/utils';
import {
  Layers,
  Filter,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Users,
  AlertTriangle,
  BarChart3,
} from 'lucide-react';

const MapView = dynamic(() => import('@/components/map/MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[var(--accent-amber)]/30 border-t-[var(--accent-amber)] rounded-full animate-spin mx-auto mb-3" />
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>Loading map intelligence...</p>
      </div>
    </div>
  ),
});

const categories: (IssueCategory | 'all')[] = ['all', 'road_infrastructure', 'water_supply', 'electricity', 'healthcare', 'education', 'sanitation'];

export default function MapPage() {
  const [showPanel, setShowPanel] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<IssueCategory | 'all'>('all');
  const [selectedVillageId, setSelectedVillageId] = useState<string | null>(null);

  const selectedVillage = selectedVillageId ? villages.find(v => v.id === selectedVillageId) : null;
  const villageSubmissions = selectedVillageId
    ? submissions.filter(s => s.village.id === selectedVillageId)
    : [];

  const totalSubmissions = submissions.length;
  const criticalCount = submissions.filter(s => s.urgency === 'critical').length;
  const affectedVillages = new Set(submissions.map(s => s.village.id)).size;

  return (
    <AppShell>
      <div className="flex gap-0 -m-6 h-[calc(100vh-3.5rem)]">
        {/* Side Panel */}
        {showPanel && (
          <div
            className="w-[340px] flex-shrink-0 flex flex-col overflow-hidden border-r"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-primary)' }}
          >
            {/* Panel Header */}
            <div className="px-5 py-4 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  Map Intelligence
                </h2>
                <button onClick={() => setShowPanel(false)} className="btn-ghost" style={{ padding: '4px' }}>
                  <ChevronLeft size={16} />
                </button>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Submissions', value: formatNumber(totalSubmissions), icon: BarChart3, color: '#3b82f6' },
                  { label: 'Critical', value: criticalCount, icon: AlertTriangle, color: '#ef4444' },
                  { label: 'Villages', value: affectedVillages, icon: MapPin, color: '#d4952a' },
                ].map((stat, i) => (
                  <div key={i} className="rounded-lg px-3 py-2.5 text-center" style={{ background: 'var(--bg-tertiary)' }}>
                    <stat.icon size={14} className="mx-auto mb-1" style={{ color: stat.color }} />
                    <p className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer Toggles */}
            <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Layers size={13} style={{ color: 'var(--text-muted)' }} />
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Layers
                </span>
              </div>
              <label className="flex items-center gap-3 py-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showHeatmap}
                  onChange={(e) => setShowHeatmap(e.target.checked)}
                  style={{ accentColor: 'var(--accent-amber)' }}
                />
                <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>Issue Density Heatmap</span>
              </label>
            </div>

            {/* Category Filter */}
            <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-primary)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Filter size={13} style={{ color: 'var(--text-muted)' }} />
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Category Filter
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors"
                    style={{
                      background: selectedCategory === cat ? 'rgba(212, 149, 42, 0.15)' : 'var(--bg-tertiary)',
                      color: selectedCategory === cat ? 'var(--accent-amber)' : 'var(--text-secondary)',
                      border: `1px solid ${selectedCategory === cat ? 'rgba(212, 149, 42, 0.3)' : 'var(--border-primary)'}`,
                    }}
                  >
                    {cat === 'all' ? 'All Categories' : CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Village Details */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
              {selectedVillage ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>
                      {selectedVillage.name}
                    </h3>
                    <button onClick={() => setSelectedVillageId(null)} className="text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                      Clear
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="rounded-lg px-3 py-2" style={{ background: 'var(--bg-tertiary)' }}>
                      <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Population</p>
                      <p className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>{selectedVillage.population.toLocaleString()}</p>
                    </div>
                    <div className="rounded-lg px-3 py-2" style={{ background: 'var(--bg-tertiary)' }}>
                      <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Submissions</p>
                      <p className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>{villageSubmissions.length}</p>
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                    Recent Issues
                  </p>
                  <div className="space-y-2">
                    {villageSubmissions.slice(0, 8).map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-lg px-3 py-2.5"
                        style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)' }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <CategoryTag category={sub.category} />
                          <PriorityBadge priority={sub.urgency} />
                        </div>
                        <p className="text-[12px] mt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                          {sub.summary}
                        </p>
                        <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
                          {timeAgo(sub.createdAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <MapPin size={24} className="mx-auto mb-2" style={{ color: 'var(--text-muted)' }} />
                  <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                    Click a village marker to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Map Area */}
        <div className="flex-1 relative">
          {!showPanel && (
            <button
              onClick={() => setShowPanel(true)}
              className="absolute top-4 left-4 z-[1000] btn-secondary"
              style={{ padding: '8px 12px' }}
            >
              <ChevronRight size={16} />
              <span className="text-[12px]">Filters</span>
            </button>
          )}
          <MapView
            showHeatmap={showHeatmap}
            selectedCategory={selectedCategory}
            onSelectVillage={setSelectedVillageId}
          />
        </div>
      </div>
    </AppShell>
  );
}
