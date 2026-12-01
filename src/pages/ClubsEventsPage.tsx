import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CLUBS, CAMPUS_EVENTS } from '../data/mockData';
import { Club, CampusEvent } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  Users2,
  Calendar,
  Clock,
  MapPin,
  Check,
  Search,
  Sparkles,
  X,
  Send,
  Building,
} from 'lucide-react';

export const ClubsEventsPage: React.FC = () => {
  const { appliedClubIds, applyToClub, registeredEventIds, registerForEvent } = useApp();
  const [activeTab, setActiveTab] = useState<'Clubs' | 'Events'>('Clubs');
  const [selectedClubCategory, setSelectedClubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewClubModal, setViewClubModal] = useState<Club | null>(null);
  const [applyClubModal, setApplyClubModal] = useState<Club | null>(null);
  const [applicationStatement, setApplicationStatement] = useState('');

  const clubCategories = [
    'All',
    'Technology',
    'Robotics',
    'Debate',
    'Photography',
    'Entrepreneurship',
    'Music',
    'Sports',
    'Social Service',
  ];

  const filteredClubs = useMemo(() => {
    return CLUBS.filter(club => {
      const matchesCat = selectedClubCategory === 'All' || club.category === selectedClubCategory;
      const matchesSearch =
        !searchQuery ||
        club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [selectedClubCategory, searchQuery]);

  const filteredEvents = useMemo(() => {
    return CAMPUS_EVENTS.filter(ev => {
      return (
        !searchQuery ||
        ev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [searchQuery]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyClubModal) return;
    applyToClub(applyClubModal.id, applicationStatement);
    setApplyClubModal(null);
    setApplicationStatement('');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Clubs & Events" />

      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Clubs & Campus Events
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Join student societies, learn practical skills, and attend upcoming campus events.
          </p>
        </div>

        {/* Search */}
        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* Main Mode Toggle: Clubs vs Events */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('Clubs')}
          className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'Clubs'
              ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users2 className="w-4 h-4" />
          <span>Student Clubs & Chapters ({CLUBS.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('Events')}
          className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'Events'
              ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Campus Events ({CAMPUS_EVENTS.length})</span>
        </button>
      </div>

      {/* CLUBS TAB */}
      {activeTab === 'Clubs' && (
        <div className="space-y-4">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {clubCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedClubCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedClubCategory === cat
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Clubs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClubs.map(club => {
              const isApplied = appliedClubIds.includes(club.id);
              return (
                <div
                  key={club.id}
                  onClick={() => setViewClubModal(club)}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/40">
                        {club.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          club.recruitmentStatus === 'Recruitment Open'
                            ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60'
                            : 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60'
                        }`}
                      >
                        {club.recruitmentStatus}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{club.name}</h3>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium italic mt-0.5">
                      “{club.tagline}”
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                      {club.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {club.skills.map(skill => (
                        <span
                          key={skill}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400">
                      Due: {club.recruitmentDeadline}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewClubModal(club);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                      >
                        View Club
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setApplyClubModal(club);
                        }}
                        disabled={isApplied}
                        className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                          isApplied
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {isApplied ? 'Applied ✓' : 'Join'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* EVENTS TAB */}
      {activeTab === 'Events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEvents.map(event => {
            const isRegistered = registeredEventIds.includes(event.id);
            return (
              <div
                key={event.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-600/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded">
                      {event.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {event.registeredCount} / {event.capacity} Registered
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{event.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{event.description}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Host: {event.organizer}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Entry: Free with College ID</span>
                  <button
                    onClick={() => registerForEvent(event.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isRegistered
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-slate-900 dark:bg-indigo-600 text-white hover:bg-indigo-600 dark:hover:bg-indigo-500'
                    }`}
                  >
                    {isRegistered ? 'Registered ✓' : 'Register Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* View Club Details Modal */}
      {viewClubModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {viewClubModal.category} Society
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{viewClubModal.name}</h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 italic">“{viewClubModal.tagline}”</p>
              </div>
              <button
                onClick={() => setViewClubModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{viewClubModal.description}</p>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Recruitment Window:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{viewClubModal.recruitmentDeadline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Weekly Meetup Schedule:</span>
                <span className="font-semibold">{viewClubModal.meetingSchedule}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Student Lead:</span>
                <span className="font-semibold">{viewClubModal.leadName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Society Contact Email:</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">{viewClubModal.leadContact}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Skills You Will Learn & Practice:</p>
              <div className="flex flex-wrap gap-1.5">
                {viewClubModal.skills.map(s => (
                  <span
                    key={s}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => setViewClubModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                Close
              </button>

              <button
                onClick={() => {
                  setApplyClubModal(viewClubModal);
                  setViewClubModal(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                Apply to Join Club
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Apply to Club Modal */}
      {applyClubModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Apply to {applyClubModal.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">First-Year Member Application Form</p>
              </div>
              <button
                onClick={() => setApplyClubModal(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Why would you like to join {applyClubModal.name}?
                </label>
                <textarea
                  rows={3}
                  required
                  value={applicationStatement}
                  onChange={e => setApplicationStatement(e.target.value)}
                  placeholder="Share your interests, prior hobby experience (if any), or what you are excited to learn..."
                  className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/40 text-[11px] text-indigo-900 dark:text-indigo-300">
                <span>
                  Applications are reviewed on a rolling basis. The core team will invite you to an informal interaction round.
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setApplyClubModal(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
