'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { reports, kpiMetrics, categoryDistribution, recommendations, developmentProjects } from '@/lib/data';
import { formatDate, formatCurrency } from '@/lib/utils';
import {
  FileText,
  Download,
  Eye,
  Plus,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  Printer,
  BarChart3,
  TrendingUp,
  Target,
  Users,
} from 'lucide-react';

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const activeReport = reports.find(r => r.id === selectedReport);

  const statusColors: Record<string, string> = {
    draft: 'var(--text-muted)',
    generated: '#3b82f6',
    published: '#22c55e',
  };

  const typeLabels: Record<string, string> = {
    constituency_development: 'Constituency Development',
    monthly_summary: 'Monthly Summary',
    budget_analysis: 'Budget Analysis',
    impact_assessment: 'Impact Assessment',
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold" style={{ color: 'var(--text-primary)' }}>
            Reports
          </h1>
          <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Generate, view, and export constituency intelligence reports
          </p>
        </div>
        <button className="btn-primary text-[13px]" style={{ padding: '8px 16px' }} onClick={() => setShowPreview(true)}>
          <Plus size={14} /> Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Report Templates */}
        <div className="card-elevated">
          <div className="px-5 pt-4 pb-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Report Templates
            </h3>
          </div>
          <div className="px-3 pb-3 space-y-1">
            {[
              { type: 'monthly_summary', icon: Calendar, desc: 'Monthly performance overview' },
              { type: 'constituency_development', icon: Target, desc: 'Full development plan report' },
              { type: 'budget_analysis', icon: BarChart3, desc: 'Budget utilization analysis' },
              { type: 'impact_assessment', icon: TrendingUp, desc: 'Project impact evaluation' },
            ].map((template) => (
              <button
                key={template.type}
                className="w-full flex items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-[var(--bg-hover)]"
                style={{ border: '1px solid var(--border-secondary)' }}
                onClick={() => setShowPreview(true)}
              >
                <template.icon size={16} style={{ color: 'var(--accent-amber)' }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {typeLabels[template.type]}
                  </p>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {template.desc}
                  </p>
                </div>
                <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Generated Reports List */}
        <div className="col-span-2">
          {!showPreview ? (
            <div className="card-elevated">
              <div className="px-5 pt-4 pb-3">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                  Generated Reports
                </h3>
              </div>
              <div className="space-y-1 px-3 pb-3">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 cursor-pointer transition-colors hover:bg-[var(--bg-hover)] ${selectedReport === report.id ? 'bg-[var(--bg-hover)]' : ''}`}
                    style={{ border: `1px solid ${selectedReport === report.id ? 'var(--border-accent)' : 'var(--border-secondary)'}` }}
                    onClick={() => { setSelectedReport(report.id); setShowPreview(true); }}
                  >
                    <FileText size={18} style={{ color: statusColors[report.status] }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {report.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {typeLabels[report.type]}
                        </span>
                        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          {formatDate(report.createdAt)}
                        </span>
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{
                        color: statusColors[report.status],
                        background: `${statusColors[report.status]}15`,
                      }}
                    >
                      {report.status}
                    </span>
                    <div className="flex items-center gap-1">
                      <button className="btn-ghost" style={{ padding: '4px' }} title="View">
                        <Eye size={14} />
                      </button>
                      <button className="btn-ghost" style={{ padding: '4px' }} title="Download">
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Report Preview */
            <div className="card-elevated">
              <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b" style={{ borderColor: 'var(--border-primary)' }}>
                <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                  {activeReport ? 'Report Preview' : 'New Report Preview'}
                </h3>
                <div className="flex items-center gap-2">
                  <button className="btn-ghost text-[11px]" style={{ padding: '4px 10px' }}>
                    <Printer size={12} /> Print
                  </button>
                  <button className="btn-ghost text-[11px]" style={{ padding: '4px 10px' }}>
                    <Download size={12} /> Export PDF
                  </button>
                  <button
                    className="btn-ghost text-[11px]"
                    style={{ padding: '4px 10px' }}
                    onClick={() => setShowPreview(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
              <div className="px-8 py-6 max-h-[65vh] overflow-y-auto" style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.8' }}>
                <div className="text-center mb-8 pb-6 border-b" style={{ borderColor: 'var(--border-secondary)' }}>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--accent-amber)' }}>
                    JanVaani AI — Constituency Intelligence Report
                  </p>
                  <h2 className="text-[22px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                    {activeReport?.title || 'Coimbatore Constituency Monthly Report — June 2026'}
                  </h2>
                  <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    Generated on {formatDate(new Date().toISOString())} | Period: June 2026
                  </p>
                </div>

                <h3 className="text-[16px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Executive Summary</h3>
                <p className="mb-4">
                  The Coimbatore constituency processed <strong style={{ color: 'var(--text-primary)' }}>14,832 citizen submissions</strong> over
                  the past 12 months, representing a 12.5% increase in citizen engagement. AI-driven analysis has identified{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>47 priority development projects</strong> with a combined estimated budget of ₹25.0 Cr.
                  Citizen satisfaction stands at 73%, showing a 5.1% improvement over the previous quarter.
                </p>

                <h3 className="text-[16px] font-bold mb-3 mt-6" style={{ color: 'var(--text-primary)' }}>Key Performance Indicators</h3>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {kpiMetrics.map((kpi) => (
                    <div key={kpi.id} className="rounded-lg px-4 py-3 text-center" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)' }}>
                      <p className="text-[20px] font-bold" style={{ color: kpi.color }}>{kpi.formattedValue}</p>
                      <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>{kpi.label}</p>
                    </div>
                  ))}
                </div>

                <h3 className="text-[16px] font-bold mb-3 mt-6" style={{ color: 'var(--text-primary)' }}>Top 5 Recommended Projects</h3>
                <table className="data-table mb-6">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Project</th>
                      <th>Score</th>
                      <th>Budget</th>
                      <th>Beneficiaries</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recommendations.slice(0, 5).map((rec, i) => (
                      <tr key={rec.id}>
                        <td>{i + 1}</td>
                        <td className="font-medium" style={{ color: 'var(--text-primary)' }}>{rec.projectName.split(' — ')[0]}</td>
                        <td className="font-bold" style={{ color: 'var(--accent-amber)' }}>{rec.priorityScore}/100</td>
                        <td>{formatCurrency(rec.estimatedBudget)}</td>
                        <td>{rec.beneficiaries.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <h3 className="text-[16px] font-bold mb-3 mt-6" style={{ color: 'var(--text-primary)' }}>Recommendations</h3>
                <div className="space-y-2">
                  {[
                    'Prioritize road and water infrastructure projects for Q3 2026',
                    'Deploy temporary healthcare staff while permanent recruitment progresses',
                    'Expand solar street lighting program across 5 additional blocks',
                    'Establish digital education labs in 3 rural schools under NEP 2020',
                    'Allocate contingency budget of ₹2 Cr for monsoon-related emergencies',
                  ].map((rec, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--accent-amber)' }} />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-4 border-t text-center text-[11px]" style={{ borderColor: 'var(--border-secondary)', color: 'var(--text-muted)' }}>
                  Report generated by JanVaani AI Intelligence Engine • Data sources: Citizen submissions, Geographic analysis, Infrastructure audit, Budget records
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
