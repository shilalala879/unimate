import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Clock, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (otp: string) => void;
  onComplete?: (otp: string) => void;
  onResend: () => Promise<void>;
  expiresInSeconds?: number;
  resendCooldownSeconds?: number;
  remainingAttempts?: number;
  isLocked?: boolean;
  lockedMinutes?: number;
  disabled?: boolean;
  error?: string | null;
  maskedTarget?: string;
  title?: string;
  subtitle?: string;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  onResend,
  expiresInSeconds = 300, // 5 minutes
  resendCooldownSeconds = 30, // 30 seconds
  remainingAttempts = 3,
  isLocked = false,
  lockedMinutes = 15,
  disabled = false,
  error = null,
  maskedTarget,
  title = 'Two-Factor Authentication',
  subtitle = 'Please enter the 6-digit verification code sent to your registered contact.',
}) => {
  const [digits, setDigits] = useState<string[]>(() => {
    const arr = new Array(length).fill('');
    for (let i = 0; i < Math.min(value.length, length); i++) {
      arr[i] = value[i];
    }
    return arr;
  });

  const [expiryTimer, setExpiryTimer] = useState(expiresInSeconds);
  const [cooldownTimer, setCooldownTimer] = useState(resendCooldownSeconds);
  const [isResending, setIsResending] = useState(false);

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Sync internal digits when parent value changes
  useEffect(() => {
    const arr = new Array(length).fill('');
    for (let i = 0; i < Math.min(value.length, length); i++) {
      arr[i] = value[i];
    }
    setDigits(arr);
  }, [value, length]);

  // Expiry countdown timer (5 minutes)
  useEffect(() => {
    if (isLocked) return;
    const interval = setInterval(() => {
      setExpiryTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isLocked]);

  // Cooldown countdown timer (30 seconds)
  useEffect(() => {
    if (isLocked) return;
    const interval = setInterval(() => {
      setCooldownTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isLocked]);

  // Auto-focus first input on mount
  useEffect(() => {
    if (!disabled && !isLocked && inputsRef.current[0]) {
      inputsRef.current[0].focus();
    }
  }, [disabled, isLocked]);

  // Format time mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleInputChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (isLocked || disabled) return;
    const char = e.target.value.slice(-1); // Only take latest char

    // Only allow numbers
    if (char && !/^\d$/.test(char)) return;

    const newDigits = [...digits];
    newDigits[index] = char;
    setDigits(newDigits);

    const fullCode = newDigits.join('');
    onChange(fullCode);

    // Auto-advance to next input if filled
    if (char && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    // Auto-trigger completion if all digits filled
    if (fullCode.length === length && !newDigits.includes('')) {
      if (onComplete) onComplete(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isLocked || disabled) return;

    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        // Move back to previous input and clear it
        const newDigits = [...digits];
        newDigits[index - 1] = '';
        setDigits(newDigits);
        onChange(newDigits.join(''));
        inputsRef.current[index - 1]?.focus();
      } else {
        const newDigits = [...digits];
        newDigits[index] = '';
        setDigits(newDigits);
        onChange(newDigits.join(''));
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (isLocked || disabled) return;

    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pastedData) return;

    const newDigits = [...digits];
    for (let i = 0; i < length; i++) {
      newDigits[i] = pastedData[i] || '';
    }
    setDigits(newDigits);

    const fullCode = newDigits.join('');
    onChange(fullCode);

    // Focus on the next empty box or the last box
    const nextIndex = Math.min(pastedData.length, length - 1);
    inputsRef.current[nextIndex]?.focus();

    if (fullCode.length === length) {
      if (onComplete) onComplete(fullCode);
    }
  };

  const handleResendClick = async () => {
    if (cooldownTimer > 0 || isResending || isLocked) return;
    try {
      setIsResending(true);
      await onResend();
      setExpiryTimer(expiresInSeconds);
      setCooldownTimer(resendCooldownSeconds);
      // Focus first input
      inputsRef.current[0]?.focus();
    } finally {
      setIsResending(false);
    }
  };

  const isExpired = expiryTimer === 0;

  return (
    <div className="w-full space-y-5 text-center">
      <div className="space-y-1.5">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mb-2 border border-indigo-100 dark:border-indigo-900/50 shadow-xs">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
          {subtitle}
        </p>
        {maskedTarget && (
          <p className="text-xs font-mono font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30 py-1 px-3 rounded-lg inline-block mt-1">
            {maskedTarget}
          </p>
        )}
      </div>

      {/* Lockout Banner */}
      {isLocked && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5 text-left"
        >
          <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />
          <div>
            <p className="font-bold">Account Verification Temporarily Locked</p>
            <p className="text-[11px] text-rose-600 dark:text-rose-400 mt-0.5">
              Maximum 3 wrong attempts reached. For your security, this verification flow is locked for {lockedMinutes} minutes.
            </p>
          </div>
        </div>
      )}

      {/* 6 Digit Input Boxes */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-3 py-1"
        role="group"
        aria-label="6-digit verification code"
      >
        {digits.map((digit, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputsRef.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInputChange(idx, e)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            disabled={disabled || isLocked || isExpired}
            aria-label={`Digit ${idx + 1}`}
            aria-invalid={!!error}
            className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold rounded-xl border transition-all outline-none select-none ${
              error
                ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 focus:ring-2 focus:ring-rose-500'
                : digit
                ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/30'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/20'
            } disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-900 disabled:cursor-not-allowed`}
          />
        ))}
      </div>

      {/* Status & Error Feedback */}
      <div className="space-y-1">
        {error ? (
          <p
            role="alert"
            className="text-xs font-medium text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        ) : (
          !isLocked && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {remainingAttempts < 3 ? (
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  ⚠️ {remainingAttempts} attempt(s) remaining before temporary lockout
                </span>
              ) : (
                <span>Auto-submits once all 6 digits are typed</span>
              )}
            </p>
          )
        )}
      </div>

      {/* Timer & Resend Button */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* 5-Minute Expiry Countdown */}
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono text-xs">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          {isExpired ? (
            <span className="text-rose-500 font-semibold">Code expired</span>
          ) : (
            <span>
              Expires in{' '}
              <strong className="text-slate-800 dark:text-slate-200 font-bold">
                {formatTime(expiryTimer)}
              </strong>
            </span>
          )}
        </div>

        {/* Resend with 30s Cooldown */}
        <button
          type="button"
          onClick={handleResendClick}
          disabled={cooldownTimer > 0 || isResending || isLocked}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            cooldownTimer > 0 || isLocked
              ? 'text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 cursor-not-allowed'
              : 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50'
          }`}
          aria-label="Resend verification code"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isResending ? 'animate-spin' : ''}`} />
          {cooldownTimer > 0 ? (
            <span>Resend OTP in {cooldownTimer}s</span>
          ) : (
            <span>Resend OTP</span>
          )}
        </button>
      </div>
    </div>
  );
};
