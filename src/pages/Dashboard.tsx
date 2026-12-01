import React from 'react';
import { useApp } from '../context/AppContext';
import {
  CAMPUS_LOCATIONS,
  CLUBS,
  CAMPUS_EVENTS,
  NOTICES,
  ACADEMIC_RESOURCES,
  OPPORTUNITIES,
  ROADMAP_TASKS,
} from '../data/mockData';
import {
  Search,
  Sparkles,
  MapPin,
  BookOpen,
  Bell,
  Users2,
  FileText,
  Award,
  GraduationCap,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  Clock,
  Bookmark,
  X,
  RotateCcw,
  Palette,
  Check,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const BOX_THEMES = [
  {
    id: 'indigo' as const,
    name: 'Lavender Dream',
    dotBg: 'bg-[#7655D9]',
    boxClasses:
      'bg-gradient-to-br from-white/92 via-[#EAE4FF]/95 to-[#D8CBFF]/95 dark:from-[#261D4A]/95 dark:via-[#1C1638]/95 dark:to-[#2D2159]/95 border-[#DCD1FA] dark:border-[#493885] text-[#202044] dark:text-white shadow-[0_22px_50px_-14px_rgba(118,85,217,0.28)] backdrop-blur-xl',
    glowColor: 'bg-[#B9A5F5]/45 dark:bg-[#7655D9]/25',
    chipClasses:
      'bg-white/75 dark:bg-[#7655D9]/25 border-[#DCD1FA] dark:border-[#B9A5F5]/30 text-[#5638B5] dark:text-[#DCD1FA]',
    iconColor: 'text-[#7655D9] dark:text-[#B9A5F5]',
    titleClass: 'text-[#202044] dark:text-white',
    subtitleClass: 'text-[#575072] dark:text-[#DCD1FA]/90',
    palettePillClass: 'bg-white/75 dark:bg-black/30 border-[#DCD1FA] dark:border-white/15',
    paletteTextClass: 'text-[#202044] dark:text-slate-200',
    paletteIconClass: 'text-[#7655D9] dark:text-indigo-200',
    searchBarClass:
      'bg-white/85 hover:bg-white dark:bg-white/10 dark:hover:bg-white/15 border-[#DCD1FA] dark:border-white/15 shadow-lg shadow-[#7655D9]/10',
    searchTextClass: 'text-[#575072] dark:text-slate-100',
    quickLabelClass: 'text-[#716B88] dark:text-slate-300',
    quickChipClass:
      'bg-white/70 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 text-[#202044] dark:text-slate-100 border-[#DCD1FA] dark:border-white/10',
  },
  {
    id: 'midnight' as const,
    name: 'Midnight Ocean',
    dotBg: 'bg-cyan-500',
    boxClasses:
      'bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950 dark:from-slate-950 dark:via-blue-950/80 dark:to-cyan-950/70 border-cyan-800/40 text-white shadow-xl shadow-blue-950/30',
    glowColor: 'bg-cyan-500/20',
    chipClasses: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-200',
    iconColor: 'text-cyan-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-cyan-200',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
  {
    id: 'violet' as const,
    name: 'Electric Violet',
    dotBg: 'bg-purple-500',
    boxClasses:
      'bg-gradient-to-br from-purple-950 via-slate-900 to-violet-950 dark:from-purple-950/90 dark:via-slate-950 dark:to-violet-950/70 border-purple-800/40 text-white shadow-xl shadow-purple-950/30',
    glowColor: 'bg-purple-500/20',
    chipClasses: 'bg-purple-500/15 border-purple-400/30 text-purple-200',
    iconColor: 'text-purple-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-purple-200',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
  {
    id: 'emerald' as const,
    name: 'Campus Emerald',
    dotBg: 'bg-emerald-500',
    boxClasses:
      'bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 dark:from-emerald-950/90 dark:via-slate-950 dark:to-teal-950/70 border-emerald-800/40 text-white shadow-xl shadow-emerald-950/30',
    glowColor: 'bg-emerald-500/20',
    chipClasses: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-200',
    iconColor: 'text-emerald-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-emerald-200',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
  {
    id: 'amber' as const,
    name: 'Sunset Gold',
    dotBg: 'bg-amber-500',
    boxClasses:
      'bg-gradient-to-br from-amber-950/90 via-stone-900 to-orange-950 dark:from-amber-950/80 dark:via-slate-950 dark:to-orange-950/70 border-amber-800/40 text-white shadow-xl shadow-amber-950/30',
    glowColor: 'bg-amber-500/20',
    chipClasses: 'bg-amber-500/15 border-amber-400/30 text-amber-200',
    iconColor: 'text-amber-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-amber-200',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
  {
    id: 'crimson' as const,
    name: 'Crimson Rose',
    dotBg: 'bg-rose-500',
    boxClasses:
      'bg-gradient-to-br from-rose-950 via-slate-900 to-red-950 dark:from-rose-950/90 dark:via-slate-950 dark:to-red-950/70 border-rose-800/40 text-white shadow-xl shadow-rose-950/30',
    glowColor: 'bg-rose-500/20',
    chipClasses: 'bg-rose-500/15 border-rose-400/30 text-rose-200',
    iconColor: 'text-rose-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-rose-200',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
  {
    id: 'slate' as const,
    name: 'Deep Obsidian',
    dotBg: 'bg-slate-400',
    boxClasses:
      'bg-gradient-to-br from-slate-900 via-slate-950 to-zinc-900 dark:from-slate-950 dark:via-zinc-950 dark:to-slate-900 border-slate-700/60 text-white shadow-xl shadow-black/40',
    glowColor: 'bg-white/10',
    chipClasses: 'bg-white/10 border-white/20 text-slate-200',
    iconColor: 'text-slate-300',
    titleClass: 'text-white',
    subtitleClass: 'text-slate-200/90',
    palettePillClass: 'bg-black/30 border-white/15',
    paletteTextClass: 'text-slate-200',
    paletteIconClass: 'text-slate-300',
    searchBarClass: 'bg-white/10 hover:bg-white/15 border-white/15 shadow-lg',
    searchTextClass: 'text-slate-100',
    quickLabelClass: 'text-slate-300',
    quickChipClass: 'bg-white/10 hover:bg-white/20 text-slate-100 border-white/10',
  },
];

export const Dashboard: React.FC = () => {
  const {
    user,
    settings,
    updateSettings,
    setActiveModal,
    completedTaskIds,
    savedResourceIds,
    toggleSaveResource,
    savedOpportunityIds,
    toggleSaveOpportunity,
    registerForEvent,
    registeredEventIds,
    dismissedBoxIds,
    dismissBox,
    restoreDismissedBoxes,
    isBoxDismissed,
  } = useApp();

  const navigate = useNavigate();

  const currentThemeId = settings.boxColorTheme || 'indigo';
  const activeTheme = BOX_THEMES.find(t => t.id === currentThemeId) || BOX_THEMES[0];

  // Roadmap metrics
  const totalRoadmapTasks = ROADMAP_TASKS.length;
  const completedCount = completedTaskIds.length;
  const progressPercent = Math.round((completedCount / totalRoadmapTasks) * 100);

  // Quick actions items
  const quickActions = [
    { name: 'Campus Map', path: '/map', icon: MapPin, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-100 dark:border-indigo-900/50', desc: 'Find blocks & labs' },
    { name: 'Academic Guide', path: '/academic-guide', icon: BookOpen, color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900/50', desc: 'Credits & rules' },
    { name: 'Notices', path: '/notices', icon: Bell, color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-100 dark:border-rose-900/50', desc: 'Official updates' },
    { name: 'Clubs', path: '/clubs', icon: Users2, color: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/50', desc: 'Join societies' },
    { name: 'Resources', path: '/resources', icon: FileText, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/50', desc: 'Notes & PYQs' },
    { name: 'Opportunities', path: '/opportunities', icon: Award, color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-100 dark:border-amber-900/50', desc: 'Scholarships & GSoC' },
    { name: 'Mentors', path: '/mentors', icon: GraduationCap, color: 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-100 dark:border-cyan-900/50', desc: 'Verified seniors' },
    { name: 'Lost & Found', path: '/lost-found', icon: HelpCircle, color: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border-teal-100 dark:border-teal-900/50', desc: 'Lost items desk' },
    { name: 'Report Problem', path: '/report-problem', icon: AlertTriangle, color: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/60 border-orange-100 dark:border-orange-900/50', desc: 'Wi-Fi & campus issues' },
  ];

  // Important Today highlights
  const todayHighlights = [
    {
      id: 'today-1',
      title: 'Course Registration Closes Tomorrow',
      badge: 'URGENT',
      category: 'Academic Cell',
      timeText: '1 day left · 11:59 PM',
      link: '/academic-guide',
      badgeColor: 'text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900/50',
    },
    {
      id: 'today-2',
      title: 'RoboKnights Hardware Club Recruitment',
      badge: 'HIRING',
      category: 'Student Clubs',
      timeText: 'Open for all 1st year branches',
      link: '/clubs',
      badgeColor: 'text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-900/50',
    },
    {
      id: 'today-3',
      title: 'Python Lab Assignment #2 Submission',
      badge: 'DUE SOON',
      category: 'CSE Department',
      timeText: 'Due Friday in Lab Room 204',
      link: '/resources',
      badgeColor: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/50',
    },
    {
      id: 'today-4',
      title: 'Reliance Foundation Scholarship Portal',
      badge: 'SCHOLARSHIP',
      category: 'Financial Aid',
      timeText: 'Up to ₹2,00,000 grant for Freshers',
      link: '/opportunities',
      badgeColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900/50',
    },
  ];

  // Recommended items
  const recommendedClub = CLUBS[0]; // NullVoid
  const recommendedOpp = OPPORTUNITIES[0]; // Reliance Scholarship
  const recommendedResource = ACADEMIC_RESOURCES[0]; // DSA Notes

  const sampleSearchChips = ['Library', 'Faculty', 'Club', 'Notes', 'Scholarship', 'Deadline', 'Lab'];

  return (
    <div className="space-y-8 pb-24 sm:pb-16">
      {/* 1. Header Greeting & Global Search Box */}
      <div className={`relative rounded-3xl ${activeTheme.boxClasses} border p-6 md:p-8 overflow-hidden transition-all duration-300`}>
        <div className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl ${activeTheme.glowColor}`} />
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${activeTheme.chipClasses} backdrop-blur-xs text-[11px] font-semibold border`}>
              <Sparkles className={`w-3.5 h-3.5 ${activeTheme.iconColor}`} />
              <span>Fresher Batch 2026-30 · Semester 1</span>
            </div>

            {/* Quick Interactive Box Colour Changer */}
            <div className={`flex items-center gap-2 ${activeTheme.palettePillClass} backdrop-blur-md px-3 py-1.5 rounded-2xl border self-start sm:self-auto shadow-xs`}>
              <span className={`text-[11px] font-semibold ${activeTheme.paletteTextClass} flex items-center gap-1.5`}>
                <Palette className={`w-3.5 h-3.5 ${activeTheme.paletteIconClass}`} />
                <span>Box Colour:</span>
              </span>
              <div className="flex items-center gap-1.5">
                {BOX_THEMES.map(themeOption => {
                  const isSelected = activeTheme.id === themeOption.id;
                  return (
                    <button
                      key={themeOption.id}
                      onClick={() => updateSettings({ boxColorTheme: themeOption.id })}
                      title={`Change box background to ${themeOption.name}`}
                      aria-label={`Change box background to ${themeOption.name}`}
                      className={`w-5 h-5 rounded-full ${themeOption.dotBg} transition-all cursor-pointer flex items-center justify-center relative hover:scale-120 ${
                        isSelected ? 'ring-2 ring-[#7655D9] dark:ring-white scale-110 shadow-md' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h1 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${activeTheme.titleClass}`}>
              Hi, {user.name.split(' ')[0]} 👋
            </h1>
            <p className={`text-sm sm:text-base ${activeTheme.subtitleClass} mt-1`}>
              Ready to explore your college today? Everything you need for college, all in one place.
            </p>
          </div>

          {/* Large Search Bar */}
          <div className="pt-2">
            <button
              onClick={() => setActiveModal('search')}
              className={`w-full flex items-center justify-between p-3.5 sm:p-4 rounded-2xl ${activeTheme.searchBarClass} border backdrop-blur-md text-left transition-all cursor-pointer group`}
            >
              <div className="flex items-center gap-3">
                <Search className={`w-5 h-5 ${activeTheme.iconColor} group-hover:scale-110 transition-transform`} />
                <span className={`text-sm sm:text-base font-medium ${activeTheme.searchTextClass}`}>
                  What are you looking for?
                </span>
              </div>
              <div className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold ${activeTheme.chipClasses} px-2.5 py-1 rounded-lg border`}>
                <span>Press</span>
                <kbd className="font-mono">⌘K</kbd>
              </div>
            </button>

            {/* Quick search example chips */}
            <div className="flex items-center gap-2 pt-3 overflow-x-auto text-xs">
              <span className={`${activeTheme.quickLabelClass} shrink-0 font-medium`}>Quick examples:</span>
              <div className="flex gap-1.5">
                {sampleSearchChips.map(sample => (
                  <button
                    key={sample}
                    onClick={() => setActiveModal('search')}
                    className={`px-2.5 py-1 rounded-lg ${activeTheme.quickChipClass} text-xs font-medium transition-colors cursor-pointer shrink-0 border`}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restore Dismissed Widgets Banner */}
      {dismissedBoxIds.length > 0 && (
        <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/50 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {dismissedBoxIds.length} dashboard widget{dismissedBoxIds.length > 1 ? 's' : ''} currently dismissed.
            </span>
          </div>
          <button
            onClick={restoreDismissedBoxes}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all cursor-pointer shadow-xs text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore All Widgets</span>
          </button>
        </div>
      )}

      {/* 2. Important Today Highlights */}
      {!isBoxDismissed('dash-today') && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Today</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Crucial action items for your semester</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/notices')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center gap-1"
              >
                <span>All Notices</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => dismissBox('dash-today')}
                title="Dismiss Today section"
                aria-label="Dismiss Today section"
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {todayHighlights.map(item => (
              <div
                key={item.id}
                onClick={() => navigate(item.link)}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{item.category}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {item.timeText}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Quick Actions Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Quick Actions</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Jump directly to any college service</p>
          </div>
          <span className="text-xs text-slate-400">9 Core Modules</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {quickActions.map(action => (
            <button
              key={action.name}
              onClick={() => navigate(action.path)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-500/50 hover:shadow-md transition-all text-left flex flex-col justify-between group cursor-pointer"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-3 ${action.color} group-hover:scale-105 transition-transform`}
              >
                <action.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {action.name}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{action.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Continue Your Journey (Roadmap Progress) */}
      {!isBoxDismissed('dash-roadmap') && (
        <section
          onClick={() => navigate('/roadmap')}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700/60 transition-all cursor-pointer relative group"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              dismissBox('dash-roadmap');
            }}
            title="Dismiss Roadmap widget"
            aria-label="Dismiss Roadmap widget"
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer z-10"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pr-6 sm:pr-8">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Semester 1 Roadmap
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                Continue Your College Journey
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Track essential onboarding milestones: ID card, library activation, clubs, and exam forms.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {completedCount} of {totalRoadmapTasks} Tasks
                </p>
                <p className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">{progressPercent}% Completed</p>
              </div>
              <span className="px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 text-white group-hover:bg-indigo-700 transition-all shadow-xs flex items-center gap-1">
                <span>View Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </section>
      )}

      {/* 5. Recommended For You */}
      {!isBoxDismissed('dash-recommended') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recommended for You</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Curated based on your 1st-Year CSE profile</p>
            </div>
            <button
              onClick={() => dismissBox('dash-recommended')}
              title="Dismiss Recommended widget"
              aria-label="Dismiss Recommended widget"
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Recommended Club */}
          <div
            onClick={() => navigate('/clubs')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-purple-300 dark:hover:border-purple-700/80 hover:shadow-md transition-all cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider text-[10px]">
                  Recommended Club
                </span>
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Hiring Freshers</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{recommendedClub.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-0.5">“{recommendedClub.tagline}”</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                {recommendedClub.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {recommendedClub.skills.slice(0, 3).map(s => (
                  <span
                    key={s}
                    className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Due: {recommendedClub.recruitmentDeadline}</span>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-indigo-300 flex items-center gap-1">
                <span>View Club</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* Recommended Opportunity */}
          <div
            onClick={() => navigate('/opportunities')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-amber-300 dark:hover:border-amber-700/80 hover:shadow-md transition-all cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider text-[10px]">
                  Scholarship
                </span>
                <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400">Closing Soon</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{recommendedOpp.title}</h3>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">{recommendedOpp.benefit}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                {recommendedOpp.eligibility}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveOpportunity(recommendedOpp.id);
                }}
                className="text-slate-400 hover:text-amber-600 transition-colors cursor-pointer p-1 -ml-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Save opportunity"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    savedOpportunityIds.includes(recommendedOpp.id)
                      ? 'fill-amber-500 text-amber-500'
                      : ''
                  }`}
                />
              </button>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-indigo-300 flex items-center gap-1">
                <span>Apply Details</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* Recommended Study Resource */}
          <div
            onClick={() => navigate('/resources')}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-emerald-300 dark:hover:border-emerald-700/80 hover:shadow-md transition-all cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider text-[10px]">
                  Top Rated Notes
                </span>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Verified</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {recommendedResource.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {recommendedResource.subject} · {recommendedResource.code}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-1">
                ⭐ {recommendedResource.rating} ({recommendedResource.reviewCount} reviews) · {recommendedResource.fileSize}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveResource(recommendedResource.id);
                }}
                className="text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer p-1 -ml-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Bookmark Resource"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    savedResourceIds.includes(recommendedResource.id)
                      ? 'fill-indigo-600 text-indigo-600'
                      : ''
                  }`}
                />
              </button>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-indigo-300 flex items-center gap-1">
                <span>Download / View</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 6. Upcoming Events & Deadlines */}
      {!isBoxDismissed('dash-events') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Upcoming Events & Deadlines</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mark your calendar</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/clubs')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
              >
                <span>All Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => dismissBox('dash-events')}
                title="Dismiss Events widget"
                aria-label="Dismiss Events widget"
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAMPUS_EVENTS.slice(0, 4).map(event => (
              <div
                key={event.id}
                onClick={() => navigate('/clubs')}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 flex flex-col items-center justify-center text-indigo-700 dark:text-indigo-300 shrink-0 group-hover:scale-105 transition-transform">
                    <span className="text-[10px] font-bold uppercase leading-none">
                      {event.date.split(' ')[0]}
                    </span>
                    <span className="text-base font-extrabold leading-tight">
                      {event.date.split(' ')[1].replace(',', '')}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">{event.name}</h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {event.time} · {event.location}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 line-clamp-1">{event.description}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    registerForEvent(event.id);
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    registeredEventIds.includes(event.id)
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-indigo-600 dark:hover:bg-indigo-400'
                  }`}
                >
                  {registeredEventIds.includes(event.id) ? 'Registered' : 'Register'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Floating Ask UniMate button - Desktop Only to prevent overlap on mobile */}
      <button
        type="button"
        onClick={() => setActiveModal('ai')}
        title="Open Ask UniMate"
        aria-label="Open Ask UniMate"
        className="fixed bottom-8 right-6 z-30 hidden md:flex items-center gap-2 px-4 py-3 rounded-full bg-[#7655D9] hover:bg-[#6342C7] text-white font-bold text-xs shadow-xl shadow-[#7655D9]/35 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
      >
        <Sparkles className="w-4 h-4 text-[#EAE4FF] group-hover:rotate-12 transition-transform" />
        <span>Ask UniMate</span>
      </button>
    </div>
  );
};
