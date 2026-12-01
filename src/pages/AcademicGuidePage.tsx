import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Calendar,
  Clock,
  Sparkles,
  HelpCircle,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Calculator,
  Layers,
  FileCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '../components/common/BackButton';

export const AcademicGuidePage: React.FC = () => {
  const { setActiveModal } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Basics' | 'Courses' | 'Calendar' | 'Deadlines'>('Basics');

  const tabs: Array<'Basics' | 'Courses' | 'Calendar' | 'Deadlines'> = [
    'Basics',
    'Courses',
    'Calendar',
    'Deadlines',
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Universal Back Navigation */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Academics" />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-br from-white/90 via-[#EAE4FF]/95 to-[#D9CBFF]/90 dark:from-[#261D4A]/95 dark:via-[#1C1638]/95 dark:to-[#2D2159]/90 border border-[#DCD1FA] dark:border-[#493885] text-[#202044] dark:text-white shadow-[0_18px_40px_-14px_rgba(118,85,217,0.2)] backdrop-blur-md relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#B9A5F5]/40 dark:bg-[#7655D9]/25 blur-3xl" />
        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/75 dark:bg-white/10 border border-[#DCD1FA] dark:border-white/15 text-[11px] font-semibold text-[#5638B5] dark:text-[#DCD1FA]">
            <BookOpen className="w-3.5 h-3.5 text-[#7655D9] dark:text-[#B9A5F5]" />
            <span>Academic Survival Handbook</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202044] dark:text-white">
            College Academics, Simplified.
          </h1>
          <p className="text-xs sm:text-sm text-[#575072] dark:text-[#DCD1FA]/90 max-w-xl">
            Everything you need to know about credits, grading systems, attendance rules, and course registration without the confusing jargon.
          </p>
        </div>

        {/* Confused? Button */}
        <button
          onClick={() => setActiveModal('ai')}
          className="shrink-0 relative z-10 flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#7655D9] hover:bg-[#6342C7] dark:bg-white/15 dark:hover:bg-white/25 text-white font-bold text-xs transition-all shadow-md shadow-[#7655D9]/25 cursor-pointer group border border-[#7655D9] dark:border-white/20"
        >
          <Sparkles className="w-4 h-4 text-[#EAE4FF] group-hover:rotate-12 transition-transform" />
          <span>Confused? Ask UniMate</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-[#7655D9] text-white shadow-xs shadow-[#7655D9]/25'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-800/60'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab: Basics */}
      {activeTab === 'Basics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* What are Credits? */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Calculator className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">What are Academic Credits?</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Think of credits as the &quot;weight&quot; of each subject. Higher credits have a bigger impact on your semester SGPA (Semester Grade Point Average).
            </p>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700/80 text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Theory Lecture (3-4 hours/week):</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">3 or 4 Credits</span>
              </div>
              <div className="flex justify-between">
                <span>Laboratory Practical (2-3 hours/week):</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">1.5 Credits</span>
              </div>
              <div className="flex justify-between">
                <span>Total Semester 1 Target:</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">20-22 Credits</span>
              </div>
            </div>
          </div>

          {/* Core vs Elective */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Layers className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Core vs Elective Courses</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Every college semester is split into mandatory branch subjects and elective choices.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40">
                <p className="font-bold text-blue-900 dark:text-blue-300">Core Courses</p>
                <p className="text-[11px] text-blue-800 dark:text-blue-200/80 mt-1">
                  Mandatory foundational subjects (e.g., Engineering Maths, Physics, Python, BEE). Everyone in your branch must take them.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40">
                <p className="font-bold text-indigo-900 dark:text-indigo-300">Elective Courses</p>
                <p className="text-[11px] text-indigo-800 dark:text-indigo-200/80 mt-1">
                  Courses you choose from a list (e.g., Foreign Languages, Cyber Ethics, Environmental Science, Economics).
                </p>
              </div>
            </div>
          </div>

          {/* What are Labs? */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <FileCheck className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">What are Labs & Practicals?</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Hands-on practical sessions in designated computer or electronics rooms. Lab marks are split into continuous evaluation (weekly record files) and end-term viva voce.
            </p>
            <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 text-xs text-emerald-900 dark:text-emerald-300 space-y-1">
              <p className="font-bold">Golden Rule for Labs:</p>
              <p className="text-[11px]">
                Always get your experiment calculations and printout signed on the same day. Do not accumulate unsigned records for the end of term!
              </p>
            </div>
          </div>

          {/* Attendance Rules */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Mandatory 75% Attendance Rule</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              The university strictly mandates 75% aggregate attendance in theory classes and 80% in labs. Falling below this mark invites an official debarment notice.
            </p>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 text-xs text-rose-900 dark:text-rose-300 space-y-1">
              <p className="font-bold">Medical relaxation:</p>
              <p className="text-[11px]">
                Up to 10% relaxation (down to 65%) is permissible only with a certified medical certificate submitted to the Dean within 5 working days of illness.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Courses & Registration */}
      {activeTab === 'Courses' && (
        <div className="space-y-6">
          {/* Step by step Course Registration */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Step-by-Step Procedure
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                First Semester Course Registration Guide
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {[
                { step: '01', title: 'Portal Login', desc: 'Log in to your student portal using your @college.edu institutional email.' },
                { step: '02', title: 'Select Elective', desc: 'Choose 1 open elective course from the dropdown based on your preference.' },
                { step: '03', title: 'Print Slip', desc: 'Generate and download the Course Registration Slip (Form CR-1).' },
                { step: '04', title: 'Faculty Sign', desc: 'Get it signed by your Class Advisor and submit at Admin Block A Room 108.' },
              ].map(s => (
                <div key={s.step} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700/80 space-y-1">
                  <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">{s.step}</span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{s.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* First Semester Curriculum Overview */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Semester 1 Typical Course Matrix</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-[11px]">
                    <th className="py-2 font-bold">Course Code</th>
                    <th className="py-2 font-bold">Subject Title</th>
                    <th className="py-2 font-bold">Category</th>
                    <th className="py-2 font-bold">Credits</th>
                    <th className="py-2 font-bold text-right">Study Material</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">MA101</td>
                    <td className="py-2.5 font-semibold text-slate-900 dark:text-white">Engineering Mathematics I (Calculus & Linear Algebra)</td>
                    <td className="py-2.5">Basic Science (Core)</td>
                    <td className="py-2.5 font-mono">4.0</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => navigate('/resources')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Notes & PYQ</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">PH101</td>
                    <td className="py-2.5 font-semibold text-slate-900 dark:text-white">Engineering Physics & Optics</td>
                    <td className="py-2.5">Basic Science (Core)</td>
                    <td className="py-2.5 font-mono">3.0</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => navigate('/resources')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Notes & PYQ</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">CS101</td>
                    <td className="py-2.5 font-semibold text-slate-900 dark:text-white">Problem Solving & Python Programming</td>
                    <td className="py-2.5">Engineering Core</td>
                    <td className="py-2.5 font-mono">3.0</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => navigate('/resources')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Notes & PYQ</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">EE101</td>
                    <td className="py-2.5 font-semibold text-slate-900 dark:text-white">Basic Electrical & Electronics (BEE)</td>
                    <td className="py-2.5">Engineering Core</td>
                    <td className="py-2.5 font-mono">3.0</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => navigate('/resources')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Notes & PYQ</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">CS102L</td>
                    <td className="py-2.5 font-semibold text-slate-900 dark:text-white">Python Programming Laboratory</td>
                    <td className="py-2.5">Laboratory</td>
                    <td className="py-2.5 font-mono">1.5</td>
                    <td className="py-2.5 text-right">
                      <button onClick={() => navigate('/resources')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Lab Manual</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Academic Calendar */}
      {activeTab === 'Calendar' && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Official Semester 1 Academic Calendar (2026-27)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Key instructional dates, vacations, and exam windows</p>
          </div>

          <div className="space-y-2.5 divide-y divide-slate-100 dark:divide-slate-800">
            {[
              { date: 'Oct 15, 2026', event: 'Commencement of 1st Semester Classes & Orientation', status: 'Completed', color: 'text-slate-400' },
              { date: 'Nov 03, 2026', event: 'Last date for Course Registration & Elective Changes', status: 'Upcoming (2 Days)', color: 'text-rose-600 dark:text-rose-400 font-bold' },
              { date: 'Nov 28 – Dec 03, 2026', event: 'Mid-Term 1 (First Sessional) Examinations', status: 'Exam Window', color: 'text-amber-600 dark:text-amber-400 font-bold' },
              { date: 'Dec 24 – Jan 01, 2027', event: 'Winter Break & Cultural Tech Fest Preparations', status: 'Holiday', color: 'text-emerald-600 dark:text-emerald-400 font-semibold' },
              { date: 'Jan 18 – 23, 2027', event: 'Mid-Term 2 (Second Sessional) Examinations', status: 'Exam Window', color: 'text-amber-600 dark:text-amber-400 font-bold' },
              { date: 'Feb 10 – 15, 2027', event: 'Semester End Laboratory Practical Examinations & Viva', status: 'Practical Viva', color: 'text-purple-600 dark:text-purple-400 font-bold' },
              { date: 'Feb 20 – Mar 05, 2027', event: 'Semester 1 University End-Term Final Theory Exams', status: 'Finals', color: 'text-indigo-600 dark:text-indigo-400 font-bold' },
            ].map((item, idx) => (
              <div key={idx} className="pt-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">{item.event}</span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">{item.date}</p>
                </div>
                <span className={`text-[11px] ${item.color} shrink-0`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Deadlines */}
      {activeTab === 'Deadlines' && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Upcoming Academic Deadlines</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Do not let these pass unnoticed</p>
            </div>
            <button
              onClick={() => navigate('/notices')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Go to Notices Feed →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { title: 'Elective Course Registration Form', date: 'Nov 03, 2026', remaining: '2 days left', dept: 'Academic Affairs' },
              { title: 'Hostel Mess Fee Installment 2', date: 'Nov 10, 2026', remaining: '9 days left', dept: 'Hostel Office' },
              { title: 'Reliance Scholarship Application', date: 'Nov 12, 2026', remaining: '11 days left', dept: 'Financial Aid' },
              { title: 'Physics Lab Record Book Attestation', date: 'Nov 16, 2026', remaining: '15 days left', dept: 'Physics Lab' },
            ].map(d => (
              <div key={d.title} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{d.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{d.dept} · Due {d.date}</p>
                </div>
                <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded border border-rose-200 dark:border-rose-900/50 shrink-0">
                  {d.remaining}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
