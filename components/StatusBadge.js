import { STATUS } from '@/lib/constants';

const tones = {
  amber: 'bg-amber-100 text-amber-800',
  sky: 'bg-sky-100 text-sky-800',
  violet: 'bg-indigo-100 text-indigo-800',
  green: 'bg-emerald-100 text-emerald-800',
  red: 'bg-red-100 text-red-800',
};

export default function StatusBadge({ status }) {
  const s = STATUS[status] ?? { label: status, tone: 'amber' };
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${tones[s.tone]}`}>
      {s.label}
    </span>
  );
}
