import React from 'react';
import { Smartphone, Mail, Copy, Check, Sparkles, X } from 'lucide-react';

interface DevOtpBannerProps {
  otp: string | null;
  target?: string;
  onAutofill?: (otp: string) => void;
  onDismiss?: () => void;
}

export const DevOtpBanner: React.FC<DevOtpBannerProps> = ({
  otp,
  target,
  onAutofill,
  onDismiss,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!otp) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(otp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside
      role="region"
      aria-label="OTP Notification"
      className="p-3.5 rounded-2xl bg-gradient-to-r from-[#6A48D0] via-[#7655D9] to-[#5638B5] text-white shadow-xl shadow-[#7655D9]/25 border border-[#B9A5F5]/40 animate-in fade-in slide-in-from-top-3 duration-300 relative overflow-hidden"
    >
      {/* Decorative accent glow */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#B9A5F5]/25 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-start justify-between gap-3 relative z-10">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/15 text-[#EAE4FF] flex items-center justify-center shrink-0 border border-white/20">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="space-y-0.5 text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Simulated Delivery
              </span>
              <span className="text-xs text-slate-300">UniMate OTP Service</span>
            </div>
            <p className="text-xs text-slate-300">
              {target ? `Delivered to: ${target}` : 'Sent to your registered email & phone'}
            </p>
            <div className="flex items-center gap-2 pt-1.5">
              <span className="text-lg font-mono font-black tracking-widest text-amber-300 bg-black/40 px-3 py-0.5 rounded-lg border border-amber-500/30 select-all">
                {otp}
              </span>
              <span className="text-[10px] text-slate-400">(Valid for 5 mins)</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onAutofill && (
            <button
              type="button"
              onClick={() => onAutofill(otp)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              title="Click to automatically fill the OTP input boxes"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Autofill</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs transition-colors cursor-pointer"
            title="Copy OTP to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Dismiss banner"
              aria-label="Dismiss banner"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
