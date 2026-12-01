import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthMeterProps {
  password: string;
  showCriteria?: boolean;
}

export interface PasswordCriteria {
  label: string;
  met: boolean;
}

export const getPasswordCriteria = (password: string): PasswordCriteria[] => [
  { label: 'At least 8 characters', met: password.length >= 8 },
  { label: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
  { label: 'One lowercase letter (a-z)', met: /[a-z]/.test(password) },
  { label: 'One number (0-9)', met: /[0-9]/.test(password) },
  { label: 'One special character (!@#$%^&*)', met: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password) },
];

export const getPasswordScore = (password: string): number => {
  const criteria = getPasswordCriteria(password);
  return criteria.filter((c) => c.met).length;
};

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({
  password,
  showCriteria = true,
}) => {
  const criteria = getPasswordCriteria(password);
  const score = criteria.filter((c) => c.met).length;

  // Strength tier
  let label = 'Enter password';
  let barColor = 'bg-slate-200 dark:bg-slate-700';
  let textColor = 'text-slate-400';

  if (password.length > 0) {
    if (score <= 2) {
      label = 'Weak';
      barColor = 'bg-rose-500';
      textColor = 'text-rose-600 dark:text-rose-400';
    } else if (score === 3) {
      label = 'Fair';
      barColor = 'bg-amber-500';
      textColor = 'text-amber-600 dark:text-amber-400';
    } else if (score === 4) {
      label = 'Good';
      barColor = 'bg-blue-500';
      textColor = 'text-blue-600 dark:text-blue-400';
    } else if (score === 5) {
      label = 'Strong';
      barColor = 'bg-emerald-500';
      textColor = 'text-emerald-600 dark:text-emerald-400';
    }
  }

  return (
    <div className="space-y-2 mt-1.5" aria-live="polite">
      {/* 4-Segment Strength Bar */}
      <div className="flex items-center gap-1.5 h-1.5 w-full">
        {[1, 2, 3, 4, 5].map((step) => {
          const isFilled = password.length > 0 && score >= step;
          return (
            <div
              key={step}
              className={`h-full flex-1 rounded-full transition-all duration-300 ${
                isFilled ? barColor : 'bg-slate-200 dark:bg-slate-700'
              }`}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400 text-[11px]">Password strength:</span>
        <span className={`font-semibold text-[11px] ${textColor}`}>{label}</span>
      </div>

      {/* Dynamic Requirements Checklist */}
      {showCriteria && password.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1 border-t border-slate-100 dark:border-slate-800">
          {criteria.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-1.5 text-[11px] transition-colors ${
                item.met
                  ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {item.met ? (
                <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              ) : (
                <X className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
              )}
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
