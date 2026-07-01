import type { Priority } from '@/lib/types';

const labels: Record<Priority, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`badge badge-${priority}`}>
      <span
        className="w-[5px] h-[5px] rounded-full inline-block"
        style={{
          background:
            priority === 'critical'
              ? '#fca5a5'
              : priority === 'high'
                ? '#fdba74'
                : priority === 'medium'
                  ? '#fde047'
                  : '#86efac',
        }}
      />
      {labels[priority]}
    </span>
  );
}
