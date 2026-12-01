import React from 'react';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../common/BrandLogo';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  PhoneCall,
  Sparkles,
  Menu,
  Sun,
  Moon,
  ArrowLeft,
} from 'lucide-react';

interface NavbarProps {
  onToggleMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileMenu }) => {
  const { user, notifications, setActiveModal, theme, toggleTheme } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const unreadCount = notifications.filter(n => !n.read).length;

  const showNavBack = location.pathname !== '/dashboard' && location.pathname !== '/';

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/75 dark:bg-[#191430]/82 backdrop-blur-xl border-b border-[#DCD1FA]/90 dark:border-[#352A5C] shadow-[0_4px_20px_-6px_rgba(118,85,217,0.12)] px-3 sm:px-4 lg:px-6 h-16 flex items-center justify-between gap-3 sm:gap-4 transition-colors">
      {/* Left: Mobile Menu Trigger + Back Button (on all subpages) + Brand Logo */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {showNavBack && (
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all cursor-pointer shadow-2xs group shrink-0 select-none active:scale-95"
            title="Go back to previous screen"
            aria-label="Back"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold hidden xs:inline">Back</span>
          </button>
        )}

        <Link to="/dashboard" className="flex items-center">
          <BrandLogo size="md" showTagline={false} />
        </Link>
      </div>

      {/* Middle: Search Bar Trigger (Responsive) */}
      <div className="flex-1 max-w-md hidden sm:block">
        <button
          onClick={() => setActiveModal('search')}
          className="w-full flex items-center justify-between px-3.5 py-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
            <span className="text-slate-500 dark:text-slate-400 font-medium truncate">
              Search locations, notes, deadlines, clubs...
            </span>
          </div>
          <kbd className="hidden md:inline-flex items-center gap-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Mobile Search Button */}
        <button
          onClick={() => setActiveModal('search')}
          className="sm:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer relative"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400 rotate-0 transition-transform hover:rotate-45" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600 rotate-0 transition-transform hover:-rotate-12" />
          )}
        </button>

        {/* Emergency Quick SOS Button */}
        <button
          onClick={() => setActiveModal('emergency')}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-400 text-xs font-bold transition-all cursor-pointer"
          title="Campus Emergency Contacts"
        >
          <PhoneCall className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
          <span className="hidden xs:inline">Quick Help</span>
        </button>

        {/* AI Assistant Quick Trigger */}
        <button
          onClick={() => setActiveModal('ai')}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-400 text-xs font-bold transition-all cursor-pointer"
          title="Ask UniMate"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="hidden sm:inline">Ask UniMate</span>
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => setActiveModal('notifications')}
          className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
          )}
        </button>

        {/* User Profile Avatar Link */}
        <Link
          to="/profile"
          className="flex items-center gap-2 pl-1 group cursor-pointer"
          title="View Student Profile"
        >
          <div
            className={`w-8 h-8 rounded-full ${user.avatarBg} text-white flex items-center justify-center text-xs font-bold ring-2 ring-slate-100 dark:ring-slate-800 group-hover:ring-indigo-300 transition-all`}
          >
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 leading-tight">
              {user.name.split(' ')[0]}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono leading-none">{user.rollNo}</p>
          </div>
        </Link>
      </div>
    </header>
  );
};
