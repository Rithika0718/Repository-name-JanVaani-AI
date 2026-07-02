'use client';

import { useState, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import PriorityBadge from '@/components/ui/PriorityBadge';
import CategoryTag from '@/components/ui/CategoryTag';
import PieChartComponent from '@/components/charts/PieChart';
import { developmentPlans as initialPlans } from '@/lib/data';
import { formatCurrency, getScoreColor } from '@/lib/utils';
import {
  Plus,
  Calendar,
  IndianRupee,
  Users,
  CheckCircle2,
  Clock,
  FileText,
  ChevronRight,
  GripVertical,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function PlannerPage() {
  const [plans, setPlans] = useState<any[]>(initialPlans);
  const [activePlanId, setActivePlanId] = useState(initialPlans[0].id);

  useEffect(() => {
    async function loadPlans() {
      try {
        const livePlans = await api.getPlans();
        if (livePlans && livePlans.length > 0) {
          setPlans(livePlans);
          setActivePlanId(livePlans[0].id);
        }
      } catch (err) {
        console.warn('Backend plans offline, using mock development plans.', err);
      }
    }
    loadPlans();
  }, []);

  const activePlan = plans.find(p => p.id === activePlanId) || plans[0] || initialPlans[0];

  const projectsByCategory = (activePlan.projects || []).reduce(
    (acc: any, proj: any) => {
      const cat = proj.category;
      acc[cat] = (acc[cat] || 0) + proj.budget;
      return acc;
    },
    {} as Record<string, number>
  );

  const pieData = Object.entries(projectsByCategory).map(([cat, budget]: [string, any]) => ({
    name: cat.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value: budget,
    color: cat === 'road_infrastructure' ? '#3b82f6' : cat === 'water_supply' ? '#06b6d4' : cat === 'healthcare' ? '#ef4444' : cat === 'electricity' ? '#f59e0b' : cat === 'education' ? '#8b5cf6' : cat === 'sanitation' ? '#10b981' : '#6366f1',
  }));

  const statusColors: Record<string, string> = {
    draft: 'var(--text-muted)',
    proposed: '#f59e0b',
    approved: '#3b82f6',
    in_progress: '#06b6d4',
    completed: '#22c55e',
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold" style={{ color: 'var(--text-primary)' }}>
            Development Planner
          </h1>
          <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Create, manage, and track constituency development plans
          </p>
        </div>
        <button className="btn-primary text-[13px]" style={{ padding: '8px 16px' }}>
          <Plus size={14} />
          New Plan
        </button>
      </div>

      {/* Plan Tabs */}
      <div className="tab-group mb-6" style={{ display: 'inline-flex' }}>
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setActivePlanId(plan.id)}
            className={`tab-item flex items-center gap-2 ${activePlanId === plan.id ? 'active' : ''}`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: plan.status === 'active' ? '#22c55e' : '#f59e0b' }}
            />
            {plan.name.length > 40 ? plan.name.substring(0, 40) + '...' : plan.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {/* Budget Overview */}
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <IndianRupee size={16} style={{ color: 'var(--accent-amber)' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Total Budget
            </span>
          </div>
          <p className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {formatCurrency(activePlan.totalBudget)}
          </p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={16} style={{ color: '#3b82f6' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Allocated
            </span>
          </div>
          <p className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {formatCurrency(activePlan.allocatedBudget)}
          </p>
          <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
            {Math.round((activePlan.allocatedBudget / activePlan.totalBudget) * 100)}% of total
          </p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={16} style={{ color: '#8b5cf6' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Projects
            </span>
          </div>
          <p className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {activePlan.projects.length}
          </p>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} style={{ color: '#06b6d4' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Total Beneficiaries
            </span>
          </div>
          <p className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>
            {activePlan.projects.reduce((s: number, p: any) => s + p.beneficiaries, 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Project List */}
        <div className="col-span-2 card-elevated">
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Projects in Plan
            </h3>
            <button className="btn-ghost text-[12px]">
              <Plus size={13} /> Add from Recommendations
            </button>
          </div>
          <div className="space-y-1 px-3 pb-4">
            {activePlan.projects.map((project: any, i: number) => (
              <div
                key={project.id}
                className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-[var(--bg-hover)]"
                style={{ border: '1px solid var(--border-secondary)' }}
              >
                <GripVertical size={14} style={{ color: 'var(--text-muted)', cursor: 'grab' }} />

                <div className={`w-8 text-[16px] font-bold flex-shrink-0 ${getScoreColor(project.priorityScore)}`}>
                  {project.priorityScore}
                </div>

                <div className="flex-1 min-w-0">
                  <Link href={`/projects/${project.linkedRecommendation || project.id}`}>
                    <h4 className="text-[13px] font-semibold truncate hover:text-[var(--accent-amber)] transition-colors" style={{ color: 'var(--text-primary)' }}>
                      {project.name}
                    </h4>
                  </Link>
                  <div className="flex items-center gap-3 mt-1">
                    <CategoryTag category={project.category} />
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {project.village.name}
                    </span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {formatCurrency(project.budget)}
                  </p>
                  <div className="flex items-center gap-1.5 justify-end mt-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: statusColors[project.status] }}
                    />
                    <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: statusColors[project.status] }}>
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                {project.completionPercentage > 0 && (
                  <div className="w-16 flex-shrink-0">
                    <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--bg-tertiary)' }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${project.completionPercentage}%`,
                          background: project.completionPercentage > 50 ? '#22c55e' : '#3b82f6',
                        }}
                      />
                    </div>
                    <p className="text-[9px] text-center mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {project.completionPercentage}%
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Budget Allocation + Impact */}
        <div className="space-y-4">
          <PieChartComponent
            data={pieData}
            title="Budget by Category"
            height={200}
            innerRadius={45}
            outerRadius={70}
          />

          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
              <TrendingUp size={14} className="inline mr-2" style={{ color: 'var(--accent-amber)' }} />
              Impact Forecast
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Total Beneficiaries', value: activePlan.projects.reduce((s: number, p: any) => s + p.beneficiaries, 0).toLocaleString() },
                { label: 'Avg Satisfaction Improvement', value: `${Math.round(activePlan.projects.reduce((s: number, p: any) => s + p.impactForecast.satisfactionImprovement, 0) / activePlan.projects.length)}%` },
                { label: 'Avg Budget Utilization', value: `${Math.round(activePlan.projects.reduce((s: number, p: any) => s + p.impactForecast.budgetUtilization, 0) / activePlan.projects.length)}%` },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span className="text-[13px] font-bold" style={{ color: 'var(--text-primary)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-elevated px-5 py-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
              <Calendar size={14} className="inline mr-2" style={{ color: 'var(--accent-amber)' }} />
              Timeline
            </h3>
            <div className="space-y-2">
              {activePlan.projects.map((proj: any) => (
                <div key={proj.id} className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: statusColors[proj.status] }}
                  />
                  <span className="text-[11px] truncate flex-1" style={{ color: 'var(--text-secondary)' }}>
                    {proj.name.split(' — ')[0]}
                  </span>
                  <span className="text-[10px] flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {proj.startDate.split('-').slice(1).reverse().join('/')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
