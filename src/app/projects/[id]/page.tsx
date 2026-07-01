'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import PriorityBadge from '@/components/ui/PriorityBadge';
import CategoryTag from '@/components/ui/CategoryTag';
import BarChartComponent from '@/components/charts/BarChart';
import { recommendations, developmentProjects, submissions } from '@/lib/data';
import { formatCurrency, getScoreColor, getScoreBg, formatDate, timeAgo } from '@/lib/utils';
import {
  ArrowLeft,
  MapPin,
  Users,
  IndianRupee,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  TrendingUp,
  Plus,
  Download,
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

export default function ProjectDetailsPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [activeTab, setActiveTab] = useState('overview');

  const rec = recommendations.find(r => r.id === projectId);
  const project = developmentProjects.find(p => p.linkedRecommendation === projectId || p.id === projectId);

  if (!rec || !project) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <AlertTriangle size={40} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
            <p className="text-[16px] font-semibold" style={{ color: 'var(--text-primary)' }}>Project not found</p>
            <Link href="/recommendations" className="btn-primary mt-4 inline-flex text-[13px]" style={{ padding: '8px 16px' }}>
              Back to Recommendations
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const linkedSubmissions = submissions.filter(s => s.village.id === rec.village.id && s.category === rec.category).slice(0, 10);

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

  const impactData = [
    { name: 'Beneficiaries', value: project.impactForecast.beneficiaries / 100 },
    { name: 'Travel Time', value: project.impactForecast.travelTimeReduction },
    { name: 'Access', value: project.impactForecast.serviceAccessibility },
    { name: 'Satisfaction', value: project.impactForecast.satisfactionImprovement },
    { name: 'Budget Eff.', value: project.impactForecast.budgetUtilization },
  ];

  const tabs = ['overview', 'citizen_demand', 'impact', 'activity'];

  return (
    <AppShell>
      {/* Back Navigation */}
      <Link href="/recommendations" className="inline-flex items-center gap-2 text-[13px] font-medium mb-5" style={{ color: 'var(--text-muted)' }}>
        <ArrowLeft size={14} /> Back to Recommendations
      </Link>

      {/* Project Header */}
      <div className="card mb-6">
        <div className="px-6 py-5">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center text-[22px] font-bold flex-shrink-0 border-2 ${getScoreBg(rec.priorityScore)}`}
              >
                <span className={getScoreColor(rec.priorityScore)}>{rec.priorityScore}</span>
              </div>
              <div>
                <h1 className="text-[22px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                  {rec.projectName}
                </h1>
                <div className="flex items-center gap-4 mt-2">
                  <CategoryTag category={rec.category} />
                  <PriorityBadge priority={rec.priority} />
                  <span className="text-[12px] flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <MapPin size={12} /> {rec.village.name}, {rec.village.block}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="btn-secondary text-[12px]" style={{ padding: '8px 14px' }}>
                <Download size={13} /> Export
              </button>
              <button className="btn-secondary text-[12px]" style={{ padding: '8px 14px' }}>
                <Plus size={13} /> Add to Plan
              </button>
              <button className="btn-primary text-[12px]" style={{ padding: '8px 14px' }}>
                <CheckCircle2 size={13} /> Approve
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-5 gap-4 mt-5 pt-5 border-t" style={{ borderColor: 'var(--border-secondary)' }}>
            {[
              { icon: Users, label: 'Beneficiaries', value: rec.beneficiaries.toLocaleString() },
              { icon: IndianRupee, label: 'Budget', value: formatCurrency(rec.estimatedBudget) },
              { icon: FileText, label: 'Linked Submissions', value: rec.linkedSubmissions.toString() },
              { icon: Calendar, label: 'Timeline', value: `${project.startDate} → ${project.endDate}` },
              { icon: Clock, label: 'Status', value: project.status.replace('_', ' ').toUpperCase() },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex items-center gap-1.5 mb-1">
                  <stat.icon size={12} style={{ color: 'var(--text-muted)' }} />
                  <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </span>
                </div>
                <p className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-group mb-6" style={{ display: 'inline-flex' }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
          >
            {tab === 'citizen_demand' ? 'Citizen Demand' : tab === 'impact' ? 'Impact Forecast' : tab === 'activity' ? 'Activity Log' : 'Overview'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-2 gap-4">
          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-primary)' }}>
              AI Reasoning
            </h3>
            <div className="space-y-3">
              {rec.reasoning.map((reason, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
                  <span className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {reason}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-secondary)' }}>
              {rec.alignmentTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded text-[10px] font-medium"
                  style={{ background: 'rgba(212, 149, 42, 0.08)', color: 'var(--accent-amber)', border: '1px solid rgba(212, 149, 42, 0.15)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-primary)' }}>
              Priority Score Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--border-secondary)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 9 }} />
                <Radar dataKey="value" stroke="#d4952a" fill="#d4952a" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'citizen_demand' && (
        <div className="card-elevated">
          <div className="px-5 pt-4 pb-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Linked Citizen Submissions ({linkedSubmissions.length})
            </h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Summary</th>
                <th>Priority</th>
                <th>Sentiment</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {linkedSubmissions.map((sub) => (
                <tr key={sub.id}>
                  <td className="font-mono text-[12px]" style={{ color: 'var(--accent-amber)' }}>{sub.ticketId}</td>
                  <td className="max-w-md">
                    <p className="text-[12px] line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{sub.summary}</p>
                  </td>
                  <td><PriorityBadge priority={sub.urgency} /></td>
                  <td>
                    <span
                      className="text-[11px] font-semibold uppercase"
                      style={{ color: sub.sentiment === 'negative' ? 'var(--status-critical)' : sub.sentiment === 'positive' ? 'var(--status-low)' : 'var(--text-muted)' }}
                    >
                      {sub.sentiment}
                    </span>
                  </td>
                  <td className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{timeAgo(sub.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'impact' && (
        <div className="grid grid-cols-2 gap-4">
          <BarChartComponent
            data={impactData}
            dataKey="value"
            xKey="name"
            title="Impact Forecast Scores"
            colors={['#d4952a', '#3b82f6', '#06b6d4', '#22c55e', '#8b5cf6']}
            height={280}
          />
          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-primary)' }}>
              Projected Impact Details
            </h3>
            <div className="space-y-4">
              {Object.entries(rec.projectedImpact).map(([key, value]) => (
                <div key={key} className="pb-3 border-b" style={{ borderColor: 'var(--border-secondary)' }}>
                  <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                  <p className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="card-elevated px-5 py-4">
          <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-primary)' }}>
            Activity Log
          </h3>
          <div className="space-y-0">
            {project.activityLog.map((log, i) => (
              <div key={log.id} className="flex gap-4 pb-4">
                <div className="flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}
                  >
                    <CheckCircle2 size={14} style={{ color: 'var(--accent-amber)' }} />
                  </div>
                  {i < project.activityLog.length - 1 && (
                    <div className="w-px flex-1 mt-1" style={{ background: 'var(--border-primary)' }} />
                  )}
                </div>
                <div className="pb-4">
                  <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {log.action}
                  </p>
                  <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {log.description}
                  </p>
                  <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                    {log.user} • {formatDate(log.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
