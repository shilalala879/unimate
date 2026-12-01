import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Compass,
  MapPin,
  Bot,
  User,
  Sparkles,
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { activeModal, setActiveModal } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAiClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Toggle the side AI assistant drawer seamlessly
    if (activeModal === 'ai') {
      setActiveModal(null);
    } else {
      setActiveModal('ai');
    }
  };

  const isAiActive = activeModal === 'ai' || location.pathname === '/ai-assistant';

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/82 dark:bg-[#191430]/88 backdrop-blur-xl border-t border-[#DCD1FA] dark:border-[#352A5C] px-3 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-[0_-8px_30px_-8px_rgba(118,85,217,0.18)] transition-colors select-none"
      role="navigation"
      aria-label="Bottom Navigation"
    >
      {/* Home */}
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
            isActive && activeModal !== 'ai'
              ? 'text-indigo-600 dark:text-indigo-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
          }`
        }
      >
        <LayoutDashboard className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] mt-0.5 tracking-tight">Home</span>
      </NavLink>

      {/* Explore */}
      <NavLink
        to="/explore"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
            isActive && activeModal !== 'ai'
              ? 'text-indigo-600 dark:text-indigo-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
          }`
        }
      >
        <Compass className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] mt-0.5 tracking-tight">Explore</span>
      </NavLink>

      {/* Map */}
      <NavLink
        to="/map"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
            isActive && activeModal !== 'ai'
              ? 'text-indigo-600 dark:text-indigo-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
          }`
        }
      >
        <MapPin className="w-5 h-5 stroke-[2]" />
        <span className="text-[10px] mt-0.5 tracking-tight">Map</span>
      </NavLink>

      {/* AI Chatbot Button - Opens Ask UniMate side assistant */}
      <button
        type="button"
        onClick={handleAiClick}
        aria-label="Toggle Ask UniMate Assistant"
        title="Open Ask UniMate"
        className={`flex-1 flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer relative group active:scale-95 ${
          isAiActive
            ? 'text-indigo-600 dark:text-indigo-400 font-bold'
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
        }`}
      >
        <div className="relative">
          <div className={`p-1 rounded-lg transition-colors ${isAiActive ? 'bg-indigo-50 dark:bg-indigo-950/60' : 'group-hover:bg-slate-100 dark:group-hover:bg-slate-800'}`}>
            <Bot className={`w-5 h-5 ${isAiActive ? 'stroke-[2.4] text-indigo-600 dark:text-indigo-400' : 'stroke-[1.8]'}`} />
          </div>
          <span className="absolute 0 right-0 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
          </span>
        </div>
        <span className="text-[10px] mt-0.5 tracking-tight flex items-center gap-0.5 font-bold whitespace-nowrap">
          <span>Ask UniMate</span>
        </span>
      </button>

      {/* Profile */}
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all cursor-pointer ${
            isActive && activeModal !== 'ai'
              ? 'text-indigo-600 dark:text-indigo-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
          }`
        }
      >
        <User className="w-5 h-5 stroke-[2]" />
        <span className="text-[11px] mt-0.5 tracking-tight">Profile</span>
      </NavLink>
    </nav>
  );
};
