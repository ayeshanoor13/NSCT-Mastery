import React from 'react';

export function SubjectAccuracyBars({
  items,
}: {
  items: { label: string; accuracy: number; answered: number; weightage: number }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label} className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
              {item.label}{' '}
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ({item.weightage}%)
              </span>
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
              {item.answered > 0 ? `${item.accuracy}% (${item.answered} Qs)` : 'No attempts yet'}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                item.answered === 0
                  ? 'bg-slate-300 dark:bg-slate-700'
                  : item.accuracy >= 75
                  ? 'bg-emerald-600'
                  : item.accuracy >= 55
                  ? 'bg-blue-600'
                  : 'bg-amber-600'
              }`}
              style={{ width: `${item.answered > 0 ? Math.max(4, item.accuracy) : 0}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DifficultyAccuracyChart({
  items,
}: {
  items: { difficulty: number; label: string; total: number; correct: number; accuracy: number }[];
}) {
  return (
    <div className="grid grid-cols-5 gap-3 items-end pt-4">
      {items.map((d) => {
        const barHeight = d.total > 0 ? Math.max(12, d.accuracy) : 8;
        return (
          <div key={d.difficulty} className="flex flex-col items-center">
            <div className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 mb-1.5">
              {d.total > 0 ? `${d.accuracy}%` : '—'}
            </div>
            <div className="w-full max-w-[44px] h-32 rounded-lg bg-slate-100 dark:bg-slate-800/80 flex items-end overflow-hidden p-1">
              <div
                className={`w-full rounded ${
                  d.total === 0 ? 'bg-slate-300 dark:bg-slate-700' : 'bg-[#1D4ED8] dark:bg-blue-500'
                }`}
                style={{ height: `${barHeight}%` }}
              />
            </div>
            <div className="mt-2 text-center">
              <div className="text-xs font-medium text-slate-800 dark:text-slate-200">{d.label}</div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                L{d.difficulty} ({d.total})
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ScoreTrendLine({
  points,
}: {
  points: { label: string; score: number }[];
}) {
  if (points.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
        Complete practice sessions or mock exams to track your accuracy trend over time.
      </div>
    );
  }

  const w = 520;
  const h = 160;
  const padX = 28;
  const padY = 20;
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? w / 2
        : padX + (idx / (points.length - 1)) * usableW;
    const y = padY + usableH - (Math.min(100, Math.max(0, p.score)) / 100) * usableH;
    return { ...p, x, y };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${w} ${h + 24}`} className="w-full min-w-[340px] h-48">
        {[0, 50, 100].map((v) => {
          const y = padY + usableH - (v / 100) * usableH;
          return (
            <g key={v}>
              <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="currentColor" strokeOpacity="0.1" />
              <text x={padX - 6} y={y + 4} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
                {v}%
              </text>
            </g>
          );
        })}
        {coords.length > 1 && (
          <polyline
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyline}
          />
        )}
        {coords.map((c, idx) => (
          <g key={idx}>
            <circle cx={c.x} cy={c.y} r="4.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={c.x} y={h + 14} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
              {c.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
