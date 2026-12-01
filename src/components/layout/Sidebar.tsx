import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../common/BrandLogo';
import {
  LayoutDashboard,
  Compass,
  MapPin,
  BookOpen,
  Bell,
  Users2,
  FileText,
  Award,
  GraduationCap,
  Sparkles,
  SearchCode,
  HelpCircle,
  AlertTriangle,
  Building2,
  Milestone,
  Bot,
  User,
  PhoneCall,
  X,
  Sun,
  Moon,
  Settings,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const { setActiveModal, completedTaskIds, theme, toggleTheme } = useApp();

  const mainNavItems = [
    { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Campus Map', path: '/map', icon: MapPin },
    { name: 'Academics', path: '/academic-guide', icon: BookOpen },
    { name: 'Notices & Dates', path: '/notices', icon: Bell },
    { name: 'Clubs & Events', path: '/clubs', icon: Users2 },
    { name: 'Notes & PYQs', path: '/resources', icon: FileText },
    { name: 'Opportunities', path: '/opportunities', icon: Award },
    { name: 'First Sem Roadmap', path: '/roadmap', icon: Milestone, badge: `${completedTaskIds.length}/16` },
  ];

  const studentLifeNavItems = [
    { name: 'Faculty & Contacts', path: '/faculty', icon: GraduationCap },
    { name: 'Senior Mentors', path: '/mentors', icon: SearchCode },
    { name: 'Group Project Finder', path: '/projects', icon: Users2 },
    { name: 'Lost & Found', path: '/lost-found', icon: HelpCircle },
    { name: 'Report a Problem', path: '/report-problem', icon: AlertTriangle },
    { name: 'Campus Facilities', path: '/facilities', icon: Building2 },
    { name: 'Ask UniMate', path: '/ai-assistant', icon: Bot },
  ];

  const content = (
    <div className="flex flex-col h-full bg-[#F7F4FF]/80 dark:bg-[#191430]/85 backdrop-blur-xl border-r border-[#DCD1FA] dark:border-[#352A5C] transition-colors">
      {/* Top Header */}
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#DCD1FA]/80 dark:border-[#352A5C]">
        <BrandLogo size="md" showTagline={true} />
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav items list */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5">
            Main Campus
          </p>
          <div className="space-y-0.5">
            {mainNavItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`
                }
              >
                <div className="flex items-center gap-2.5 truncate">
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1.5">
            Student Life & Help
          </p>
          <div className="space-y-0.5">
            {studentLifeNavItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`
                }
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* Emergency Quick Help Banner */}
        <div className="px-2 pt-2">
          <button
            onClick={() => {
              if (onCloseMobile) onCloseMobile();
              setActiveModal('emergency');
            }}
            className="w-full text-left p-3 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/40 hover:border-rose-300 transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs">
              <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
              <span>Campus SOS Desk</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              Security: <span className="font-mono font-bold text-rose-600 dark:text-rose-400">0000</span> · Clinic: <span className="font-mono font-bold text-rose-600 dark:text-rose-400">0001</span>
            </p>
          </button>
        </div>
      </div>

      {/* Bottom Profile, Settings & Theme Switch */}
      <div className="p-3 border-t border-[#DCD1FA]/80 dark:border-[#352A5C] bg-[#EAE4FF]/55 dark:bg-[#141028]/70 space-y-2">
        <NavLink
          to="/profile"
          onClick={onCloseMobile}
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded-xl transition-all ${
              isActive
                ? 'bg-white dark:bg-slate-800 shadow-xs border border-slate-200 dark:border-slate-700'
                : 'hover:bg-white/80 dark:hover:bg-slate-800/60'
            }`
          }
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
            NK
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">Nidhi Kumari</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">1st Year CSE (Sec C)</p>
          </div>
          <User className="w-4 h-4 text-slate-400 shrink-0" />
        </NavLink>

        {/* Quick Theme Switch Row */}
        <div className="flex items-center justify-between px-2 pt-1 text-xs">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Theme</span>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (hidden on mobile) */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 shrink-0 z-40">
        {content}
      </aside>

      {/* Mobile Drawer (shown when mobile menu is toggled) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-2xs animate-in fade-in"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[80vw] h-full bg-[#F7F4FF]/95 dark:bg-[#191430]/95 backdrop-blur-xl shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
