import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function KpiCard({
  title,
  value,
  subtext,
  trend,
  trendValue,
  icon: Icon,
  color = 'emerald',
  sparkline = [42, 48, 45, 58, 63, 70, 78],
  onClick,
}) {
  const isPositive = trend === 'up';

  const colorVariants = {
    emerald: {
      bar: 'from-emerald-500 to-teal-400',
      iconBg: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
      glow: 'hover:border-emerald-500/40',
      value: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
      stroke: '#10B981',
    },
    blue: {
      bar: 'from-sky-500 to-cyan-400',
      iconBg: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25',
      glow: 'hover:border-sky-500/40',
      value: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
      stroke: '#0EA5E9',
    },
    purple: {
      bar: 'from-violet-500 to-indigo-400',
      iconBg: 'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/25',
      glow: 'hover:border-violet-500/40',
      value: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
      stroke: '#8B5CF6',
    },
    amber: {
      bar: 'from-amber-500 to-orange-400',
      iconBg: 'bg-amber-500/12 text-amber-600 dark:text-amber-400 border-amber-500/25',
      glow: 'hover:border-amber-500/40',
      value: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
      stroke: '#F59E0B',
    },
  };

  const scheme = colorVariants[color] || colorVariants.emerald;

  // Build normalized SVG polyline for micro telemetry sparkline
  const minVal = Math.min(...sparkline);
  const maxVal = Math.max(...sparkline);
  const range = maxVal - minVal || 1;
  const sparkPoints = sparkline
    .map((pt, idx) => {
      const x = (idx / Math.max(1, sparkline.length - 1)) * 68;
      const y = 20 - ((pt - minVal) / range) * 16 - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div
      onClick={onClick}
      className={`clinical-card group p-4 ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''} overflow-hidden ${scheme.glow}`}
    >
      <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${scheme.bar} opacity-75 group-hover:opacity-100 transition-opacity`} />

      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {Icon && (
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-105 ${scheme.iconBg}`}>
            <Icon size={15} />
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-2 mb-2">
        <div>
          <span className={`text-2xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white transition-colors ${scheme.value}`}>
            {value}
          </span>
          {trendValue && (
            <div className="mt-1">
              <span
                className={`inline-flex items-center text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                  isPositive
                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                    : 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25'
                }`}
              >
                {isPositive ? <ArrowUpRight size={11} className="mr-0.5" /> : <ArrowDownRight size={11} className="mr-0.5" />}
                {trendValue}
              </span>
            </div>
          )}
        </div>

        {/* Clinical Micro Sparkline */}
        <svg width="68" height="22" viewBox="0 0 68 22" fill="none" className="opacity-75 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <polyline
            points={sparkPoints}
            stroke={scheme.stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {subtext && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans pt-2 border-t border-slate-100 dark:border-white/[0.06] truncate">
          {subtext}
        </p>
      )}
    </div>
  );
}
