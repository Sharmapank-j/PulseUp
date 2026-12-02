import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts, onClose }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none no-print">
      {toasts.map((t) => {
        const stripe =
          t.type === 'error'
            ? 'border-l-rose-500'
            : t.type === 'info'
            ? 'border-l-sky-500'
            : 'border-l-emerald-500';
        return (
          <div
            key={t.id}
            className={`pointer-events-auto animate-fadeIn bg-white/95 dark:bg-[#11192B]/95 backdrop-blur-xl border border-slate-200 dark:border-white/[0.12] border-l-4 ${stripe} shadow-xl rounded-xl p-3.5 flex items-start gap-3 transition-all duration-300`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {t.type === 'error' ? (
                <AlertCircle size={16} className="text-rose-500" />
              ) : t.type === 'info' ? (
                <Info size={16} className="text-sky-500" />
              ) : (
                <CheckCircle2 size={16} className="text-emerald-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{t.title || 'Notification'}</p>
              {t.message && <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">{t.message}</p>}
            </div>
            <button
              onClick={() => onClose(t.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded"
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
