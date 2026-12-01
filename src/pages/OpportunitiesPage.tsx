import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { OPPORTUNITIES } from '../data/mockData';
import { Opportunity } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  Award,
  Clock,
  ExternalLink,
  Bookmark,
  Check,
  Search,
  Filter,
  Sparkles,
  AlertCircle,
  Building,
} from 'lucide-react';

export const OpportunitiesPage: React.FC = () => {
  const { savedOpportunityIds, toggleSaveOpportunity, addToast } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [applyModalOpp, setApplyModalOpp] = useState<Opportunity | null>(null);

  const categories = [
    'All',
    'Scholarships',
    'Internships',
    'Hackathons',
    'Competitions',
    'Workshops',
    'Research',
  ];

  const closingSoonOpportunities = useMemo(() => {
    return OPPORTUNITIES.filter(o => o.closingSoon || o.daysRemaining <= 12);
  }, []);

  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES.filter(opp => {
      const matchesCat = selectedCategory === 'All' || opp.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.benefit.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opp.eligibility.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleApply = (opp: Opportunity) => {
    addToast({
      type: 'success',
      title: 'Redirecting to Official Application Portal',
      message: `${opp.title} hosted by ${opp.organizer}. Bookmark saved to profile.`,
    });
    if (!savedOpportunityIds.includes(opp.id)) {
      toggleSaveOpportunity(opp.id);
    }
    setApplyModalOpp(null);
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Opportunities & Grants" />

      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Opportunities & Scholarships
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Merit scholarships, freshman-eligible open-source tracks, national hackathons, and research grants.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search scholarships, hackathons..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* "Closing Soon" Highlight Strip */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Closing Soon (Approaching Deadlines)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {closingSoonOpportunities.map(opp => (
            <div
              key={opp.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/40 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 rounded">
                    {opp.daysRemaining} Days Left
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{opp.category}</span>
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">{opp.title}</h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">{opp.benefit}</p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-rose-100 dark:border-rose-950/40 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">By: {opp.organizer}</span>
                <button
                  onClick={() => setApplyModalOpp(opp)}
                  className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 text-xs cursor-pointer"
                >
                  Apply Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Opportunities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOpportunities.map(opp => {
          const isSaved = savedOpportunityIds.includes(opp.id);
          return (
            <div
              key={opp.id}
              onClick={() => setApplyModalOpp(opp)}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/40">
                    {opp.category}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{opp.mode}</span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{opp.title}</h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">{opp.benefit}</p>

                <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Organizer: </span>
                    {opp.organizer}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Eligibility: </span>
                    <span className="text-slate-600 dark:text-slate-400">{opp.eligibility}</span>
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Deadline: </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{opp.deadline}</span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{opp.daysRemaining} days left</span>
                </div>
              </div>

              {/* Action Buttons: Apply & Save */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveOpportunity(opp.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isSaved
                      ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      isSaved ? 'fill-amber-500 text-amber-500' : 'text-slate-400'
                    }`}
                  />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  onClick={() => setApplyModalOpp(opp)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Apply</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Apply Modal */}
      {applyModalOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {applyModalOpp.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{applyModalOpp.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Organized by {applyModalOpp.organizer}</p>
              </div>
              <button
                onClick={() => setApplyModalOpp(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-900/40 text-xs">
              <span className="font-bold text-emerald-900 dark:text-emerald-300">Award / Fellowship Benefit:</span>
              <p className="text-emerald-800 dark:text-emerald-200 text-sm font-bold mt-0.5">{applyModalOpp.benefit}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <p>
                <span className="font-semibold">Candidate Eligibility: </span>
                {applyModalOpp.eligibility}
              </p>
              <p>
                <span className="font-semibold">Application Deadline: </span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{applyModalOpp.deadline}</span>
              </p>
              <p>
                <span className="font-semibold">Program Structure: </span>
                {applyModalOpp.mode} Participation
              </p>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{applyModalOpp.description}</p>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setApplyModalOpp(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => handleApply(applyModalOpp)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Application Portal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
