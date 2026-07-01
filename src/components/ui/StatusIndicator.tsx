import type { SubmissionStatus } from '@/lib/types';
import { getStatusLabel } from '@/lib/utils';

export default function StatusIndicator({ status }: { status: SubmissionStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-[12px] font-medium">
      <span className={`status-dot status-${status.replace('_', '-')}`} />
      {getStatusLabel(status)}
    </span>
  );
}
