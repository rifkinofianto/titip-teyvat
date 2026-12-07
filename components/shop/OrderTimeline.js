import { STATUS, STATUS_FLOW } from '@/lib/constants';
import { CheckIcon } from '@/components/icons';

export default function OrderTimeline({ status }) {
  if (status === 'dibatalkan') {
    return <p className="alert-error">Pesanan ini dibatalkan.</p>;
  }
  const current = STATUS_FLOW.indexOf(status);

  return (
    <ol className="grid gap-4 sm:grid-cols-4" aria-label="Tahapan pesanan">
      {STATUS_FLOW.map((key, i) => {
        const done = i < current || status === 'selesai';
        const active = i === current && status !== 'selesai';
        return (
          <li key={key} className="flex items-center gap-3" aria-current={active ? 'step' : undefined}>
            <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 text-sm font-bold ${done ? 'border-emerald-600 bg-emerald-600 text-white' : active ? 'border-primary text-primary' : 'border-gray-300 text-gray-400'}`}>
              {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`text-sm ${done || active ? 'font-semibold text-gray-900' : 'text-gray-400'}`}>{STATUS[key].label}</span>
          </li>
        );
      })}
    </ol>
  );
}
