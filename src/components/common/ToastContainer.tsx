import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
          info: <Info className="w-5 h-5 text-indigo-500 shrink-0" />,
        };

        const bgStyles = {
          success: 'bg-white/90 dark:bg-[#202044]/92 backdrop-blur-xl border-emerald-200 dark:border-emerald-800/70 text-slate-800 dark:text-slate-100 shadow-lg shadow-emerald-500/10',
          error: 'bg-white/90 dark:bg-[#202044]/92 backdrop-blur-xl border-rose-200 dark:border-rose-800/70 text-slate-800 dark:text-slate-100 shadow-lg shadow-rose-500/10',
          warning: 'bg-white/90 dark:bg-[#202044]/92 backdrop-blur-xl border-amber-200 dark:border-amber-800/70 text-slate-800 dark:text-slate-100 shadow-lg shadow-amber-500/10',
          info: 'bg-white/90 dark:bg-[#202044]/92 backdrop-blur-xl border-[#DCD1FA] dark:border-[#493885] text-slate-800 dark:text-slate-100 shadow-lg shadow-[#7655D9]/15',
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border ${bgStyles[toast.type]} transition-all animate-in fade-in slide-in-from-bottom-3 duration-200`}
          >
            {icons[toast.type]}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">{toast.title}</p>
              {toast.message && (
                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-normal">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 -mr-1 -mt-1"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
