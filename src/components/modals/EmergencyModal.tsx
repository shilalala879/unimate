import React, { useState, useEffect } from 'react';
import { EMERGENCY_CONTACTS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import {
  PhoneCall,
  ShieldAlert,
  X,
  HeartPulse,
  Users,
  Building,
  Check,
  AlertTriangle,
} from 'lucide-react';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  const { addToast } = useApp();
  const [callingNumber, setCallingNumber] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSimulatedCall = (contact: typeof EMERGENCY_CONTACTS[0]) => {
    setCallingNumber(contact.phone);
    addToast({
      type: 'warning',
      title: `Connecting to ${contact.title}...`,
      message: `Dialing internal campus extension ${contact.phone}. (Demo simulator)`,
    });
    setTimeout(() => {
      setCallingNumber(null);
    }, 2500);
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'security':
        return <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      case 'medical':
        return <HeartPulse className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'support':
        return <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'hostel':
        return <Building className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      default:
        return <PhoneCall className="w-5 h-5 text-slate-600 dark:text-slate-400" />;
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        className="w-full max-w-lg bg-white/92 dark:bg-[#1B1636]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-rose-200 dark:border-rose-950/60 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with tasteful emergency styling */}
        <div className="bg-rose-600 dark:bg-rose-700 px-5 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/15 rounded-xl">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold">Campus Emergency & Quick Help</h2>
              <p className="text-xs text-rose-100">Official 24/7 on-campus responder hotlines</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice alert */}
        <div className="p-4 bg-rose-50/70 dark:bg-rose-950/30 border-b border-rose-100 dark:border-rose-950/50 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <p className="text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
            All calls made to campus emergency extensions are connected with prioritized response from on-duty campus proctors, medical health officers, and gate security.
          </p>
        </div>

        {/* Contact List */}
        <div className="p-5 space-y-3 max-h-[60vh] overflow-y-auto">
          {EMERGENCY_CONTACTS.map(contact => (
            <div
              key={contact.phone}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 hover:border-rose-300 dark:hover:border-rose-700 hover:bg-rose-50/20 dark:hover:bg-rose-950/10 transition-all group"
            >
              <div className="flex items-start gap-3 min-w-0 pr-2">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 shrink-0">
                  {getContactIcon(contact.type)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white">{contact.title}</h3>
                    <span className="text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-1.5 py-0.5 rounded border border-rose-200 dark:border-rose-900">
                      Ext: {contact.phone}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{contact.location}</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{contact.note}</p>
                </div>
              </div>

              <button
                onClick={() => handleSimulatedCall(contact)}
                disabled={callingNumber === contact.phone}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-700 active:scale-95 transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {callingNumber === contact.phone ? (
                  <>
                    <Check className="w-3.5 h-3.5 animate-spin" />
                    <span>Dialing...</span>
                  </>
                ) : (
                  <>
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Physical clinic: Health Centre (Gate 2)</span>
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
