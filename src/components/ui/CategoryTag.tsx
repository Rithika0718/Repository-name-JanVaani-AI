import { CATEGORY_LABELS, type IssueCategory } from '@/lib/types';
import { getCategoryColor } from '@/lib/utils';

export default function CategoryTag({ category }: { category: IssueCategory }) {
  const color = getCategoryColor(category);
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold"
      style={{
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}25`,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: color }}
      />
      {CATEGORY_LABELS[category]}
    </span>
  );
}
