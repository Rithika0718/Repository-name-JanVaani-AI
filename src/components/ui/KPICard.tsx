'use client';

import {
  Inbox,
  Flame,
  Construction,
  Users,
  Target,
  Smile,
  TrendingUp,
  TrendingDown,
  Minus,
  type LucideIcon,
} from 'lucide-react';
import type { KPIMetric } from '@/lib/types';

const iconMap: Record<string, LucideIcon> = {
  inbox: Inbox,
  flame: Flame,
  construction: Construction,
  users: Users,
  target: Target,
  smile: Smile,
};

export default function KPICard({ metric }: { metric: KPIMetric }) {
  const Icon = iconMap[metric.icon] || Target;
  const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus;
  const trendColor =
    metric.trend === 'up' ? 'var(--status-low)' : metric.trend === 'down' ? 'var(--status-critical)' : 'var(--text-muted)';

  return (
    <div className="kpi-card">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: `${metric.color}15`, color: metric.color }}
        >
          <Icon size={20} />
        </div>
        {metric.trendValue > 0 && (
          <div className="flex items-center gap-1 text-[12px] font-medium" style={{ color: trendColor }}>
            <TrendIcon size={13} />
            <span>{metric.trendValue}%</span>
          </div>
        )}
      </div>
      <div className="text-[26px] font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
        {metric.formattedValue}
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
          {metric.label}
        </span>
        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {metric.trendLabel}
        </span>
      </div>
    </div>
  );
}
