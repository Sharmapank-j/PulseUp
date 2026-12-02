import React from 'react';

const ACCENT_MAP = {
  emerald: {
    pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    bar: 'from-emerald-500 to-teal-400',
    glow: 'bg-emerald-500/10',
  },
  blue: {
    pill: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    bar: 'from-sky-500 to-cyan-400',
    glow: 'bg-sky-500/10',
  },
  amber: {
    pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    bar: 'from-amber-500 to-orange-400',
    glow: 'bg-amber-500/10',
  },
  purple: {
    pill: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
    bar: 'from-violet-500 to-indigo-400',
    glow: 'bg-violet-500/10',
  },
};

/**
 * Shared architectural header strip for PulseUp clinical workstations.
 * Provides consistent hierarchy, hairline specular borders, and responsive action alignment.
 */
export default function WorkstationHeader({
  eyebrow,
  title,
  subtitle,
  icon: Icon,
  accent = 'emerald',
  stats = [],
  actions,
  children,
}) {
  const theme = ACCENT_MAP[accent] || ACCENT_MAP.emerald;

  return (
    <div className="clinical-card relative overflow-hidden p-5 sm:p-6">
      <div className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full blur-3xl ${theme.glow}`} />
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${theme.bar} opacity-80`} />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          {Icon && (
            <div className={`hidden sm:flex w-11 h-11 rounded-2xl border items-center justify-center flex-shrink-0 mt-0.5 ${theme.pill}`}>
              <Icon size={20} />
            </div>
          )}
          <div className="min-w-0 space-y-1">
            {eyebrow && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${theme.pill}`}>
                  {eyebrow}
                </span>
              </div>
            )}
            <h2 className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white leading-snug">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {(stats.length > 0 || actions) && (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 flex-shrink-0">
            {stats.length > 0 && (
              <div className="flex items-center divide-x divide-slate-200 dark:divide-white/10 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] px-2 py-1.5">
                {stats.map((st, idx) => (
                  <div key={idx} className="px-3 text-center">
                    <p className={`font-mono font-bold text-base sm:text-lg leading-tight ${st.color || 'text-emerald-600 dark:text-emerald-400'}`}>
                      {st.value}
                    </p>
                    <p className="text-[9.5px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {actions}
          </div>
        )}
      </div>

      {children && <div className="relative z-10 mt-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.07]">{children}</div>}
    </div>
  );
}
