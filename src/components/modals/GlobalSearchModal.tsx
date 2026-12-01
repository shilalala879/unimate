import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CAMPUS_LOCATIONS,
  FACULTY_MEMBERS,
  CLUBS,
  ACADEMIC_RESOURCES,
  OPPORTUNITIES,
  NOTICES,
  FACILITIES,
  FAQ_LIST,
} from '../../data/mockData';
import {
  Search,
  X,
  MapPin,
  BookOpen,
  Users,
  Award,
  Bell,
  Building,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return null;

    // Search Locations
    const locations = CAMPUS_LOCATIONS.filter(
      l =>
        l.name.toLowerCase().includes(cleanQuery) ||
        l.code.toLowerCase().includes(cleanQuery) ||
        l.services.some(s => s.toLowerCase().includes(cleanQuery)) ||
        l.block.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search Facilities
    const facilities = FACILITIES.filter(
      f =>
        f.name.toLowerCase().includes(cleanQuery) ||
        f.description.toLowerCase().includes(cleanQuery) ||
        f.category.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search Faculty
    const faculty = FACULTY_MEMBERS.filter(
      f =>
        f.name.toLowerCase().includes(cleanQuery) ||
        f.subject.toLowerCase().includes(cleanQuery) ||
        f.department.toLowerCase().includes(cleanQuery) ||
        f.specialization.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search Clubs
    const clubs = CLUBS.filter(
      c =>
        c.name.toLowerCase().includes(cleanQuery) ||
        c.category.toLowerCase().includes(cleanQuery) ||
        c.skills.some(s => s.toLowerCase().includes(cleanQuery)) ||
        c.description.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search Resources
    const resources = ACADEMIC_RESOURCES.filter(
      r =>
        r.title.toLowerCase().includes(cleanQuery) ||
        r.subject.toLowerCase().includes(cleanQuery) ||
        r.code.toLowerCase().includes(cleanQuery) ||
        r.topics.some(t => t.toLowerCase().includes(cleanQuery))
    ).slice(0, 3);

    // Search Opportunities
    const opportunities = OPPORTUNITIES.filter(
      o =>
        o.title.toLowerCase().includes(cleanQuery) ||
        o.category.toLowerCase().includes(cleanQuery) ||
        o.benefit.toLowerCase().includes(cleanQuery) ||
        o.eligibility.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search Notices & Deadlines
    const notices = NOTICES.filter(
      n =>
        n.title.toLowerCase().includes(cleanQuery) ||
        n.description.toLowerCase().includes(cleanQuery) ||
        n.department.toLowerCase().includes(cleanQuery)
    ).slice(0, 3);

    // Search FAQs
    const faqs = FAQ_LIST.filter(
      faq =>
        faq.question.toLowerCase().includes(cleanQuery) ||
        faq.answer.toLowerCase().includes(cleanQuery)
    ).slice(0, 2);

    const totalCount =
      locations.length +
      facilities.length +
      faculty.length +
      clubs.length +
      resources.length +
      opportunities.length +
      notices.length +
      faqs.length;

    return {
      locations,
      facilities,
      faculty,
      clubs,
      resources,
      opportunities,
      notices,
      faqs,
      totalCount,
    };
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (route: string) => {
    navigate(route);
    onClose();
  };

  const sampleSearches = ['Library', 'Scholarship', 'DSA Notes', 'Robotics Club', 'Hostel Wi-Fi', 'Credits'];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 md:pt-20 px-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        className="w-full max-w-2xl bg-white/92 dark:bg-[#1B1636]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#DCD1FA] dark:border-[#3A2E66] overflow-hidden flex flex-col max-h-[85vh] transition-colors"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCD1FA]/80 dark:border-[#352A5C] bg-[#F3EEFF]/70 dark:bg-[#241E46]/70">
          <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search locations, faculty, notes, scholarships, clubs, deadlines..."
            className="flex-1 bg-transparent text-sm md:text-base font-medium text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800 cursor-pointer"
              title="Clear text"
              aria-label="Clear text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800 cursor-pointer"
            title="Close search modal"
            aria-label="Close search modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggestion Chips */}
        {!query && (
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Try searching for:</p>
            <div className="flex flex-wrap gap-2">
              {sampleSearches.map(sample => (
                <button
                  key={sample}
                  onClick={() => setQuery(sample)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 rounded-lg transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-transparent">
          {!query && (
            <div className="py-8 text-center text-slate-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Type what you need</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Instant search across departments, lecture halls, notes, and deadlines.
              </p>
            </div>
          )}

          {query && searchResults && searchResults.totalCount === 0 && (
            <div className="py-10 text-center">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No matching campus records found</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Try searching with simpler keywords like &quot;maths&quot;, &quot;hostel&quot;, or Ask UniMate.
              </p>
            </div>
          )}

          {searchResults && searchResults.totalCount > 0 && (
            <>
              {/* Campus Locations & Facilities */}
              {(searchResults.locations.length > 0 || searchResults.facilities.length > 0) && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Campus Locations & Facilities</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.locations.map(loc => (
                      <div
                        key={loc.id}
                        onClick={() => handleSelect('/map')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">{loc.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {loc.block} · {loc.openingHours}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-1 shrink-0">
                          View on Map <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    ))}
                    {searchResults.facilities.map(fac => (
                      <div
                        key={fac.id}
                        onClick={() => handleSelect('/facilities')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">{fac.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {fac.location} · {fac.pricing}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-1 shrink-0">
                          Facility <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Academic Resources */}
              {searchResults.resources.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Study Notes & PYQs</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.resources.map(res => (
                      <div
                        key={res.id}
                        onClick={() => handleSelect('/resources')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{res.title}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {res.subject} · {res.type} · ⭐ {res.rating}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          Open Resource
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Opportunities & Scholarships */}
              {searchResults.opportunities.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>Scholarships & Competitions</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.opportunities.map(opp => (
                      <div
                        key={opp.id}
                        onClick={() => handleSelect('/opportunities')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{opp.title}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Deadline: {opp.deadline} · {opp.benefit}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          Apply
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Faculty & Staff */}
              {searchResults.faculty.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Faculty & Department Staff</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.faculty.map(f => (
                      <div
                        key={f.id}
                        onClick={() => handleSelect('/faculty')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">{f.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {f.designation} · {f.room} · {f.officeHours}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          Office Hours
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Clubs & Societies */}
              {searchResults.clubs.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Building className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                    <span>Student Clubs & Chapters</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.clubs.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleSelect('/clubs')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">{c.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {c.category} · {c.recruitmentStatus}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          Join Club
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notices & Deadlines */}
              {searchResults.notices.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Bell className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    <span>Official Notices & Deadlines</span>
                  </div>
                  <div className="space-y-1.5">
                    {searchResults.notices.map(n => (
                      <div
                        key={n.id}
                        onClick={() => handleSelect('/notices')}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#EAE4FF]/60 dark:hover:bg-slate-800/70 transition-colors cursor-pointer border border-transparent hover:border-[#DCD1FA] dark:hover:border-slate-700"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{n.title}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {n.department} · {n.status}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 shrink-0">
                          View Notice
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {searchResults.faqs.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                    <span>Related Student FAQs</span>
                  </div>
                  <div className="space-y-2">
                    {searchResults.faqs.map((faq, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{faq.question}</p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-[#F3EEFF]/80 dark:bg-[#15112B]/80 border-t border-[#DCD1FA]/80 dark:border-[#352A5C] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Search answers for 1st-year students</span>
          <button
            onClick={() => {
              onClose();
              navigate('/ai-assistant');
            }}
            className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
          >
            Need more help? Ask UniMate →
          </button>
        </div>
      </div>
    </div>
  );
};
