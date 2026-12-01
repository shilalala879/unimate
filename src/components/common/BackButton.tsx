import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  label?: string;
  fallbackPath?: string;
  className?: string;
  variant?: 'solid' | 'ghost' | 'pill';
  showBreadcrumb?: boolean;
  currentPageTitle?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
  label = 'Back',
  fallbackPath = '/dashboard',
  className = '',
  variant = 'solid',
  showBreadcrumb = false,
  currentPageTitle,
}) => {
  const navigate = useNavigate();

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Always navigate back reliably; if opened directly or at root of session, go to fallbackPath
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackPath);
    }
  };

  const baseStyles = 'inline-flex items-center gap-2 cursor-pointer transition-all select-none active:scale-95 group font-semibold';

  const variantStyles = {
    solid:
      'px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700/80 shadow-xs hover:shadow-sm hover:border-indigo-300 dark:hover:border-indigo-500/50',
    ghost:
      'px-2.5 py-1.5 rounded-lg text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/80',
    pill:
      'px-4 py-1.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={handleBack}
        className={`${baseStyles} ${variantStyles[variant]}`}
        aria-label={`Go back ${label ? `to ${label}` : ''}`}
        title="Return to previous page"
      >
        <ArrowLeft className="w-4 h-4 stroke-[2.2] group-hover:-translate-x-1 transition-transform shrink-0" />
        <span className="font-medium tracking-tight">{label}</span>
      </button>

      {showBreadcrumb && currentPageTitle && (
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 dark:text-slate-400">
          <span>/</span>
          <span className="text-slate-700 dark:text-slate-300 font-semibold truncate max-w-[200px]">
            {currentPageTitle}
          </span>
        </div>
      )}
    </div>
  );
};
