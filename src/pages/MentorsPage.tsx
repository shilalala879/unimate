import React, { useState } from 'react';
import { SENIOR_MENTORS } from '../data/mockData';
import { SeniorMentor } from '../types';
import { useApp } from '../context/AppContext';
import { BackButton } from '../components/common/BackButton';
import {
  GraduationCap,
  Star,
  CheckCircle2,
  Clock,
  MessageSquare,
  X,
  Send,
  ShieldCheck,
  Search,
} from 'lucide-react';

export const MentorsPage: React.FC = () => {
  const { addToast } = useApp();
  const [selectedMentor, setSelectedMentor] = useState<SeniorMentor | null>(null);
  const [selectedTopic, setSelectedTopic] = useState('DSA & Programming Roadmap');
  const [messageText, setMessageText] = useState('');

  const topics = [
    'DSA & Programming Roadmap',
    'Core Subject & Lab Exam Prep',
    'Choosing the Right College Clubs',
    'Internship & Hackathon Strategy',
    'Hostel & Campus Adjustment Advice',
  ];

  const handleRequestGuidance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor) return;

    addToast({
      type: 'success',
      title: `Guidance request sent to ${selectedMentor.name}`,
      message: `Topic: ${selectedTopic}. The mentor will connect via student portal messages.`,
    });

    setSelectedMentor(null);
    setMessageText('');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Senior Mentors" />

      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold text-violet-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Peer Mentorship Program</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Need help from someone who has been here?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Connect with verified 3rd and 4th-year seniors for guidance on academics, club auditions, hackathons, and avoiding common fresher mistakes.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs text-slate-200 max-w-xs shrink-0 relative z-10">
          <p className="font-bold text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Safe & Privacy-Protected</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-300">
            No private phone numbers are shared. All mentorship interactions occur safely via institutional student channels.
          </p>
        </div>
      </div>

      {/* Mentors Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SENIOR_MENTORS.map(mentor => (
          <div
            key={mentor.id}
            onClick={() => setSelectedMentor(mentor)}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl ${mentor.avatarColor} text-white flex items-center justify-center text-sm font-bold shadow-xs`}
                  >
                    {mentor.name
                      .split(' ')
                      .map(n => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{mentor.name}</h3>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{mentor.year}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{mentor.department}</p>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Verified Senior</span>
                </span>
              </div>

              {/* Bio */}
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-3.5 leading-relaxed">{mentor.bio}</p>

              {/* Areas they help with */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Can help with:
                </p>
                <div className="flex flex-wrap gap-1">
                  {mentor.helpAreas.map(area => (
                    <span
                      key={area}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Availability & Rating */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" />
                  <span>{mentor.rating}</span>
                  <span className="text-slate-400 font-normal">({mentor.reviewCount})</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{mentor.availability}</span>
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedMentor(mentor)}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask for Guidance</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Ask for Guidance Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Request Guidance from {selectedMentor.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedMentor.year} · {selectedMentor.department}
                </p>
              </div>
              <button
                onClick={() => setSelectedMentor(null)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRequestGuidance} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Choose guidance topic:
                </label>
                <select
                  value={selectedTopic}
                  onChange={e => setSelectedTopic(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none"
                >
                  {topics.map(t => (
                    <option key={t} value={t} className="dark:bg-slate-900">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Your specific question or query:
                </label>
                <textarea
                  rows={3}
                  required
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  placeholder="E.g., Which coding club should I target first? How do I balance math revision with lab files?"
                  className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400">
                <span>
                  Seniors respond within 24-48 hours. Responses appear in your UniMate profile notifications.
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMentor(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Request</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
