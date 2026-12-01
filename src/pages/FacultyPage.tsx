import React, { useState, useMemo } from 'react';
import { FACULTY_MEMBERS, WHO_TO_CONTACT_GUIDE } from '../data/mockData';
import { FacultyMember } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  GraduationCap,
  Search,
  Building,
  Mail,
  Clock,
  MapPin,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  UserCheck,
} from 'lucide-react';

export const FacultyPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [selectedProblemIndex, setSelectedProblemIndex] = useState<number | null>(0);

  const departments = [
    'All',
    'Computer Science & Engineering',
    'Electronics & Communication',
    'Applied Sciences & Physics',
    'First Year Academic Cell',
    'Central Administration & Accounts',
    'Humanities & Social Sciences',
  ];

  const problemOptions = [
    { label: 'Fee issue / Receipts / Loans', index: 0 },
    { label: 'Academic / Timetable clash', index: 1 },
    { label: 'College ID card lost', index: 2 },
    { label: 'Hostel room / Mess food issue', index: 3 },
    { label: 'Examination form / Admit card', index: 4 },
    { label: 'Scholarship income attestation', index: 5 },
    { label: 'Wi-Fi / IT / Email login', index: 6 },
  ];

  const filteredFaculty = useMemo(() => {
    return FACULTY_MEMBERS.filter(fac => {
      const matchesDept = selectedDepartment === 'All' || fac.department === selectedDepartment;
      const matchesSearch =
        !searchQuery ||
        fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fac.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fac.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fac.specialization.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDept && matchesSearch;
    });
  }, [selectedDepartment, searchQuery]);

  const activeProblemGuide =
    selectedProblemIndex !== null ? WHO_TO_CONTACT_GUIDE[selectedProblemIndex] : null;

  return (
    <div className="space-y-8 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Faculty & Staff" />

      {/* Title & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Faculty & Departments
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Search faculty directories, find office hour consultation times, and resolve campus queries.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Find a faculty member or department..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* "Who should I contact?" Interactive Problem Solver */}
      <section className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 text-white shadow-xl space-y-5 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold text-indigo-200 mb-1.5">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Interactive Campus Navigator</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">Who should I contact?</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Select a common college issue below to see the exact department, room, and timings.
          </p>
        </div>

        {/* Problem Selector Buttons */}
        <div className="flex flex-wrap gap-2 relative z-10">
          {problemOptions.map(opt => (
            <button
              key={opt.label}
              onClick={() => setSelectedProblemIndex(opt.index)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedProblemIndex === opt.index
                  ? 'bg-white text-slate-950 shadow-md font-bold'
                  : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Selected Problem Resolver Card */}
        {activeProblemGuide && (
          <div className="p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md grid grid-cols-1 md:grid-cols-3 gap-4 text-xs animate-in fade-in duration-200 relative z-10">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                Designated Authority
              </span>
              <h4 className="text-sm font-bold text-white">{activeProblemGuide.department}</h4>
              <p className="text-slate-300">{activeProblemGuide.contactPerson}</p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                Office Location & Hours
              </span>
              <p className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                <span>{activeProblemGuide.location}</span>
              </p>
              <p className="text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                <span>{activeProblemGuide.timing}</span>
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                Action Steps Required
              </span>
              <p className="text-slate-200 leading-relaxed">{activeProblemGuide.steps}</p>
            </div>
          </div>
        )}
      </section>

      {/* Department Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {departments.map(dept => (
          <button
            key={dept}
            onClick={() => setSelectedDepartment(dept)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedDepartment === dept
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {dept === 'All' ? 'All Departments' : dept}
          </button>
        ))}
      </div>

      {/* Faculty Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredFaculty.map(fac => (
          <div
            key={fac.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                {/* Profile Icon / Initials */}
                <div
                  className={`w-11 h-11 rounded-2xl ${fac.avatarColor} text-white flex items-center justify-center font-bold text-sm shadow-xs`}
                >
                  {fac.initials}
                </div>

                {fac.verified && (
                  <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-full flex items-center gap-1 border border-indigo-100 dark:border-indigo-900/40">
                    <CheckCircle2 className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-3">{fac.name}</h3>
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{fac.designation}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{fac.department}</p>

              <div className="mt-3.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
                <p>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Course: </span>
                  {fac.subject}
                </p>
                <p className="flex items-center gap-1 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{fac.room}</span>
                </p>
                <p className="flex items-center gap-1 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{fac.officeHours}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <a
                href={`mailto:${fac.email}`}
                className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 hover:underline truncate"
              >
                {fac.email}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
