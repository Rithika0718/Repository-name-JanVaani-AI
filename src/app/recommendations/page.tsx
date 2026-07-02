'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import PriorityBadge from '@/components/ui/PriorityBadge';
import CategoryTag from '@/components/ui/CategoryTag';
import { recommendations as initialRecs } from '@/lib/data';
import { formatCurrency, getScoreColor, getScoreBg } from '@/lib/utils';
import {
  ChevronDown,
  ChevronUp,
  Users,
  IndianRupee,
  MapPin,
  Target,
  CheckCircle2,
  ArrowRight,
  Columns,
  List,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { api } from '@/lib/api';

export default function RecommendationsPage() {
  const [liveRecommendations, setLiveRecommendations] = useState(initialRecs);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isRecalculating, setIsRecalculating] = useState(false);

  useEffect(() => {
    async function loadRecommendations() {
      try {
        const data = await api.getRecommendations();
        if (data && data.length > 0) {
          setLiveRecommendations(data);
          setExpandedId(data[0].id);
        } else {
          setExpandedId(initialRecs[0].id);
        }
      } catch (err) {
        console.warn('Backend offline, falling back to mock recommendations.', err);
        setExpandedId(initialRecs[0].id);
      }
    }
    loadRecommendations();
  }, []);

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    try {
      const data = await api.recalculateRecommendations();
      if (data && data.length > 0) {
        setLiveRecommendations(data);
        alert('AI Priority Scores recalculated successfully!');
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Recalculation failed');
    } finally {
      setIsRecalculating(false);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleCompare = (id: string) => {
    setCompareIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const compareItems = liveRecommendations.filter(r => compareIds.includes(r.id));

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold" style={{ color: 'var(--text-primary)' }}>
            AI Recommendations
          </h1>
          <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
            {liveRecommendations.length} priority projects ranked by AI analysis
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRecalculate}
            disabled={isRecalculating}
            className="btn-secondary text-[13px] flex items-center gap-2"
            style={{ padding: '8px 16px' }}
          >
            <Sparkles size={14} className={isRecalculating ? 'animate-spin' : ''} />
            {isRecalculating ? 'Recalculating...' : 'Recalculate AI Scores'}
          </button>
          <button
            onClick={() => { setCompareMode(!compareMode); setCompareIds([]); }}
            className={compareMode ? 'btn-primary text-[13px]' : 'btn-secondary text-[13px]'}
            style={{ padding: '8px 16px' }}
          >
            <Columns size={14} />
            {compareMode ? 'Exit Compare' : 'Compare Projects'}
          </button>
        </div>
      </div>

      {/* Compare Panel */}
      {compareMode && compareIds.length >= 2 && (
        <div className="card-elevated mb-6 overflow-x-auto">
          <div className="px-5 pt-4 pb-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Project Comparison
            </h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Metric</th>
                {compareItems.map(item => (
                  <th key={item.id}>{item.projectName.split(' — ')[0]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Priority Score', getValue: (r: any) => `${r.priorityScore}/100` },
                { label: 'Beneficiaries', getValue: (r: any) => r.beneficiaries.toLocaleString() },
                { label: 'Budget', getValue: (r: any) => formatCurrency(r.estimatedBudget) },
                { label: 'Linked Submissions', getValue: (r: any) => r.linkedSubmissions.toString() },
                { label: 'Cost per Beneficiary', getValue: (r: any) => formatCurrency(Math.round(r.estimatedBudget / r.beneficiaries)) },
                { label: 'Travel Time Reduction', getValue: (r: any) => r.projectedImpact.travelTimeReduction },
                { label: 'Satisfaction Improvement', getValue: (r: any) => r.projectedImpact.satisfactionImprovement },
              ].map((row) => (
                <tr key={row.label}>
                  <td className="font-medium" style={{ color: 'var(--text-primary)' }}>{row.label}</td>
                  {compareItems.map(item => (
                    <td key={item.id}>{row.getValue(item)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Recommendation Cards */}
      <div className="space-y-3">
        {liveRecommendations.map((rec, index) => {
          const isExpanded = expandedId === rec.id;
          const radarData = [
            { subject: 'Demand', value: rec.scoreBreakdown.citizenDemand },
            { subject: 'Population', value: rec.scoreBreakdown.populationImpact },
            { subject: 'Infrastructure', value: rec.scoreBreakdown.infrastructureDeficit },
            { subject: 'Distance', value: rec.scoreBreakdown.distanceToServices },
            { subject: 'Budget', value: rec.scoreBreakdown.budgetEfficiency },
            { subject: 'Alignment', value: rec.scoreBreakdown.planAlignment },
            { subject: 'History', value: rec.scoreBreakdown.historicalRequests },
            { subject: 'Urgency', value: rec.scoreBreakdown.urgencyScore },
          ];

          return (
            <div key={rec.id} className="card">
              {/* Card Header */}
              <div
                className="flex items-center gap-4 px-5 py-4 cursor-pointer"
                onClick={() => toggleExpand(rec.id)}
              >
                {compareMode && (
                  <input
                    type="checkbox"
                    checked={compareIds.includes(rec.id)}
                    onChange={() => toggleCompare(rec.id)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ accentColor: 'var(--accent-amber)' }}
                  />
                )}

                {/* Rank */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[14px] font-bold flex-shrink-0"
                  style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
                >
                  #{index + 1}
                </div>

                {/* Score Ring */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-[18px] font-bold flex-shrink-0 border-2 ${getScoreBg(rec.priorityScore)}`}
                >
                  <span className={getScoreColor(rec.priorityScore)}>{rec.priorityScore}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {rec.projectName}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <CategoryTag category={rec.category} />
                    <span className="text-[12px] flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      <MapPin size={11} /> {rec.village.name}
                    </span>
                    <span className="text-[12px] flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      <Users size={11} /> {rec.beneficiaries.toLocaleString()} beneficiaries
                    </span>
                    <span className="text-[12px] flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                      <IndianRupee size={11} /> {formatCurrency(rec.estimatedBudget)}
                    </span>
                  </div>
                </div>

                <PriorityBadge priority={rec.priority} />

                {isExpanded ? (
                  <ChevronUp size={18} style={{ color: 'var(--text-muted)' }} />
                ) : (
                  <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />
                )}
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-5 pb-5 border-t" style={{ borderColor: 'var(--border-secondary)' }}>
                  <div className="grid grid-cols-3 gap-6 pt-5">
                    {/* Radar Chart */}
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                        Score Breakdown
                      </h4>
                      <ResponsiveContainer width="100%" height={220}>
                        <RadarChart data={radarData}>
                          <PolarGrid stroke="var(--border-secondary)" />
                          <PolarAngleAxis
                            dataKey="subject"
                            tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                          />
                          <PolarRadiusAxis
                            angle={90}
                            domain={[0, 100]}
                            tick={{ fill: 'var(--text-muted)', fontSize: 9 }}
                          />
                          <Radar
                            dataKey="value"
                            stroke="#d4952a"
                            fill="#d4952a"
                            fillOpacity={0.2}
                            strokeWidth={2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Reasoning */}
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                        AI Reasoning
                      </h4>
                      <div className="space-y-2">
                        {rec.reasoning.map((reason, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 size={13} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                            <span className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {reason}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact & Tags */}
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                        Projected Impact
                      </h4>
                      <div className="space-y-3">
                        {Object.entries(rec.projectedImpact).map(([key, value]) => (
                          <div key={key}>
                            <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <h4 className="text-[11px] font-semibold uppercase tracking-wider mt-5 mb-2" style={{ color: 'var(--text-muted)' }}>
                        Alignment Tags
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {rec.alignmentTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded text-[10px] font-medium"
                            style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', border: '1px solid var(--border-primary)' }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/projects/${rec.id}`}
                        className="btn-primary mt-5 text-[12px]"
                        style={{ padding: '8px 16px' }}
                      >
                        View Full Project
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
