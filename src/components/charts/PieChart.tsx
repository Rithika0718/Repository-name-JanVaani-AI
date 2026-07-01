'use client';

import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface PieChartProps {
  data: { name: string; value: number; color: string }[];
  title?: string;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  showLegend?: boolean;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="label">{payload[0].name}</p>
      <p className="value">{payload[0].value.toLocaleString('en-IN')}</p>
    </div>
  );
}

export default function PieChartComponent({
  data,
  title,
  height = 260,
  innerRadius = 55,
  outerRadius = 85,
  showLegend = true,
}: PieChartProps) {
  return (
    <div className="chart-container">
      {title && <div className="chart-title">{title}</div>}
      <div className="flex items-center">
        <ResponsiveContainer width="50%" height={height}>
          <RechartsPie>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </RechartsPie>
        </ResponsiveContainer>
        {showLegend && (
          <div className="flex-1 space-y-2 pl-4">
            {data.slice(0, 6).map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-[12px]">
                <span
                  className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                  style={{ background: item.color }}
                />
                <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
                  {item.name}
                </span>
                <span className="ml-auto font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {item.value.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
