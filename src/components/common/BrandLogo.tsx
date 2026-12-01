import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const titleSizes = {
    sm: 'text-base font-bold tracking-tight',
    md: 'text-lg font-bold tracking-tight',
    lg: 'text-2xl font-extrabold tracking-tight',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Logo Graphic: Graduation Cap merged with Location Campus Pin */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#8D6EEC] via-[#7655D9] to-[#5638B5] text-white shadow-md shadow-[#7655D9]/25 shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5/8 h-5/8"
        >
          {/* Graduation Cap Top */}
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          {/* Campus Location Pin Stem */}
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
          <circle cx="12" cy="10" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-col justify-center">
        <span className={`text-slate-950 dark:text-white leading-none ${titleSizes[size]}`}>
          Uni<span className="text-indigo-600 dark:text-indigo-400">Mate</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-slate-500 tracking-wide mt-0.5">
            Your College Companion
          </span>
        )}
      </div>
    </div>
  );
};
