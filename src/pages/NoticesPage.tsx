import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { NOTICES } from '../data/mockData';
import { Notice } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  Bell,
  Calendar,
  Clock,
  Building,
  Check,
  Search,
  X,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';

export const NoticesPage: React.FC = () => {
  const { reminders, toggleReminder } = useApp();
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailNotice, setDetailNotice] = useState<Notice | null>(null);

  const tabs = ['All', 'Academic', 'Exams', 'Fees', 'Clubs', 'Events', 'Opportunities'];

  const filteredNotices = useMemo(() => {
    return NOTICES.filter(notice => {
      const matchesTab = activeTab === 'All' || notice.category === activeTab;
      const matchesQuery =
        !searchQuery ||
        notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notice.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notice.department.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Urgent':
        return 'text-rose-700 bg-rose-50 border-rose-200';
      case 'Important':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Normal':
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Notices & Deadlines" />

      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notices & Deadlines
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Official announcements, examination schedules, fee reminders, and event notices.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search circulars & notices..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notices Feed */}
      <div className="space-y-3.5">
        {filteredNotices.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <Bell className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">No notices in this category</h3>
            <p className="text-xs text-slate-400 mt-1">Check back later or switch category tabs.</p>
          </div>
        ) : (
          filteredNotices.map(notice => {
            const hasReminder = reminders.includes(notice.id);
            return (
              <div
                key={notice.id}
                onClick={() => setDetailNotice(notice)}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getPriorityBadge(
                        notice.priority
                      )}`}
                    >
                      {notice.priority}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">{notice.department}</span>
                    <span className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="text-[11px] text-slate-400">Posted: {notice.postedDate}</span>
                  </div>

                  <span className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-900/40 self-start sm:self-auto">
                    {notice.status}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {notice.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {notice.description}
                </p>

                {notice.deadline && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Submission / Due Date: </span>
                    <span className="font-bold text-slate-900 dark:text-white">{notice.deadline}</span>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDetailNotice(notice);
                    }}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    View Circular Details →
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleReminder(notice.id, notice.title);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      hasReminder
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {hasReminder ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Reminder Set</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                        <span>Set Reminder</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Notice Detail Modal */}
      {detailNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getPriorityBadge(
                    detailNotice.priority
                  )}`}
                >
                  {detailNotice.priority} Notice
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2">{detailNotice.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{detailNotice.department}</p>
              </div>
              <button
                onClick={() => setDetailNotice(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Publication Date:</span>
                <span className="font-semibold">{detailNotice.postedDate}</span>
              </div>
              {detailNotice.deadline && (
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Official Deadline:</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">{detailNotice.deadline}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Current Status:</span>
                <span className="font-semibold text-indigo-700 dark:text-indigo-400">{detailNotice.status}</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{detailNotice.description}</p>

            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => toggleReminder(detailNotice.id, detailNotice.title)}
                className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {reminders.includes(detailNotice.id) ? '✓ Reminder Active' : '+ Add to Reminders'}
              </button>

              <button
                onClick={() => setDetailNotice(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                Close Circular
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
