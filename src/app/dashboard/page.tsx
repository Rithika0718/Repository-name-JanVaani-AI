'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import KPICard from '@/components/ui/KPICard';
import AreaChartComponent from '@/components/charts/AreaChart';
import BarChartComponent from '@/components/charts/BarChart';
import PieChartComponent from '@/components/charts/PieChart';
import LineChartComponent from '@/components/charts/LineChart';
import PriorityBadge from '@/components/ui/PriorityBadge';
import StatusIndicator from '@/components/ui/StatusIndicator';
import CategoryTag from '@/components/ui/CategoryTag';
import {
  kpiMetrics as initialKpis,
  monthlyTrends,
  categoryDistribution as initialCatDist,
  categoryGrowthTrends,
  submissions as initialSubmissions,
  recommendations,
  villageComparison,
} from '@/lib/data';
import { formatDate, timeAgo } from '@/lib/utils';
import Link from 'next/link';
import {
  ArrowRight,
  AlertTriangle,
  MessageSquareText,
  Lightbulb,
  TrendingUp,
} from 'lucide-react';
import { api } from '@/lib/api';

export default function DashboardPage() {
  const [kpis, setKpis] = useState(initialKpis);
  const [catDist, setCatDist] = useState(initialCatDist);
  const [liveSubmissions, setLiveSubmissions] = useState(initialSubmissions);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const analytics = await api.getDashboardAnalytics();
        if (analytics.kpis && analytics.kpis.length > 0) {
          // Merge API KPIs with structural local icon settings
          const mergedKpis = initialKpis.map(mockKpi => {
            const apiKpi = analytics.kpis.find((k: any) => k.id === mockKpi.id);
            return apiKpi ? { ...mockKpi, value: apiKpi.value, formattedValue: apiKpi.formattedValue } : mockKpi;
          });
          setKpis(mergedKpis);
        }
        if (analytics.category_distribution && analytics.category_distribution.length > 0) {
          setCatDist(analytics.category_distribution);
        }
      } catch (err) {
        console.warn('Backend analytics offline, using mock dashboard KPIs.', err);
      }

      try {
        const complaints = await api.getComplaints();
        if (complaints && complaints.length > 0) {
          setLiveSubmissions(complaints);
        }
      } catch (err) {
        console.warn('Backend complaints endpoint offline, using mock complaints.', err);
      }
    }
    loadDashboardData();
  }, []);

  const recentSubmissions = liveSubmissions.slice(0, 8);
  const urgentAlerts = liveSubmissions.filter(s => s.urgency === 'critical' && s.status !== 'resolved').slice(0, 4);

  return (
    <AppShell>
      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold" style={{ color: 'var(--text-primary)' }}>
            Constituency Dashboard
          </h1>
          <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Coimbatore District • Real-time constituency intelligence overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/copilot" className="btn-secondary text-[13px]" style={{ padding: '8px 16px' }}>
            <MessageSquareText size={14} />
            AI Copilot
          </Link>
          <Link href="/recommendations" className="btn-primary text-[13px]" style={{ padding: '8px 16px' }}>
            <Lightbulb size={14} />
            View Recommendations
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        {kpis.map((metric) => (
          <KPICard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="col-span-2">
          <AreaChartComponent
            data={monthlyTrends}
            dataKey="value"
            xKey="label"
            title="Monthly Submission Trends"
            height={240}
          />
        </div>
        <PieChartComponent
          data={catDist.slice(0, 6).map(c => ({
            name: c.label,
            value: c.count,
            color: c.color,
          }))}
          title="Category Distribution"
          height={240}
          innerRadius={50}
          outerRadius={80}
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <LineChartComponent
          data={categoryGrowthTrends}
          lines={[
            { dataKey: 'road', color: '#3b82f6', name: 'Road' },
            { dataKey: 'water', color: '#06b6d4', name: 'Water' },
            { dataKey: 'electricity', color: '#f59e0b', name: 'Electricity' },
            { dataKey: 'healthcare', color: '#ef4444', name: 'Healthcare' },
            { dataKey: 'sanitation', color: '#10b981', name: 'Sanitation' },
          ]}
          xKey="month"
          title="Issue Growth Trends"
          height={220}
        />
        <BarChartComponent
          data={villageComparison.slice(0, 8).map(v => ({ name: v.village, requests: v.requests }))}
          dataKey="requests"
          xKey="name"
          title="Village Comparison — Total Requests"
          colors={villageComparison.slice(0, 8).map((_, i) => i === 0 ? '#d4952a' : '#3b82f6')}
          height={220}
        />
      </div>

      {/* Bottom Row: Recent Submissions + Urgent Alerts */}
      <div className="grid grid-cols-3 gap-4">
        {/* Recent Submissions */}
        <div className="col-span-2 card-elevated">
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Recent Submissions
            </h3>
            <Link href="/map" className="text-[12px] font-medium flex items-center gap-1" style={{ color: 'var(--accent-amber)' }}>
              View All <ArrowRight size={12} />
            </Link>
          </div>
          <div className="overflow-auto" style={{ maxHeight: '340px' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Category</th>
                  <th>Village</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentSubmissions.map((sub) => (
                  <tr key={sub.id}>
                    <td className="font-mono text-[12px]" style={{ color: 'var(--accent-amber)' }}>
                      {sub.ticketId}
                    </td>
                    <td><CategoryTag category={sub.category} /></td>
                    <td className="text-[13px]">{sub.village.name}</td>
                    <td><PriorityBadge priority={sub.urgency} /></td>
                    <td><StatusIndicator status={sub.status} /></td>
                    <td className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {timeAgo(sub.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Urgent Alerts + Quick Actions */}
        <div className="space-y-4">
          <div className="card-elevated">
            <div className="flex items-center gap-2 px-5 pt-4 pb-3">
              <AlertTriangle size={14} style={{ color: 'var(--status-critical)' }} />
              <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                Urgent Alerts
              </h3>
            </div>
            <div className="px-5 pb-4 space-y-3">
              {urgentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-lg px-3 py-3"
                  style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.1)' }}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {alert.village.name}
                    </span>
                    <PriorityBadge priority={alert.urgency} />
                  </div>
                  <p className="text-[11px] line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {alert.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
              Quick Actions
            </h3>
            <div className="space-y-2">
              {[
                { label: 'Open AI Copilot', href: '/copilot', icon: MessageSquareText },
                { label: 'View Recommendations', href: '/recommendations', icon: Lightbulb },
                { label: 'Generate Report', href: '/reports', icon: TrendingUp },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors"
                  style={{ background: 'var(--bg-tertiary)' }}
                >
                  <action.icon size={15} style={{ color: 'var(--accent-amber)' }} />
                  <span className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {action.label}
                  </span>
                  <ArrowRight size={12} className="ml-auto" style={{ color: 'var(--text-muted)' }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
