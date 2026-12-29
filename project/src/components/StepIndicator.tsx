import { Check } from 'lucide-react';

const STEP_LABELS = ['Ürün Bilgileri', 'Konsept ve Format', 'Üretim'];

export function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex w-full items-center">
      {STEP_LABELS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                  done
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25'
                    : active
                      ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30 ring-4 ring-indigo-100'
                      : 'bg-slate-100 text-slate-400 ring-1 ring-slate-200'
                }`}
              >
                {done ? <Check className="h-4.5 w-4.5 h-[18px] w-[18px]" /> : n}
              </span>
              <span
                className={`hidden text-sm font-semibold sm:block ${
                  active ? 'text-slate-900' : done ? 'text-emerald-600' : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </div>
            {n < STEP_LABELS.length && (
              <div
                className={`mx-3 h-0.5 flex-1 rounded-full transition-colors duration-500 ${
                  n < current ? 'bg-emerald-400' : 'bg-slate-200'
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
