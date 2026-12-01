import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProblemReport } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  AlertTriangle,
  Send,
  CheckCircle2,
  Clock,
  Building,
  Image,
  Upload,
  Layers,
  Wrench,
  Wifi,
  Sparkles,
} from 'lucide-react';

export const ReportProblemPage: React.FC = () => {
  const { complaints, addComplaint } = useApp();

  const [category, setCategory] = useState<ProblemReport['category']>('Wi-Fi / Internet');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<ProblemReport['urgency']>('Medium');
  const [mockFileName, setMockFileName] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketNumber: string;
    assignedDepartment: string;
  } | null>(null);

  const categories: Array<ProblemReport['category']> = [
    'Infrastructure',
    'Electrical',
    'Wi-Fi / Internet',
    'Cleanliness',
    'Hostel',
    'Academic',
    'Security',
    'Other',
  ];

  const getAssignedDepartment = (cat: ProblemReport['category']) => {
    switch (cat) {
      case 'Wi-Fi / Internet':
        return 'IT Infrastructure & Networking';
      case 'Electrical':
        return 'Electrical & AV Support';
      case 'Cleanliness':
        return 'Sanitation & Estate Maintenance';
      case 'Hostel':
        return 'Hostel Maintenance Division';
      case 'Academic':
        return 'First Year Academic Cell';
      case 'Security':
        return 'Campus Security & Proctorial Office';
      default:
        return 'General Maintenance Department';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const assigned = getAssignedDepartment(category);
    const ticket = addComplaint({
      category,
      location,
      description,
      urgency,
      assignedDepartment: assigned,
    });

    setSubmittedTicket({
      ticketNumber: ticket,
      assignedDepartment: assigned,
    });

    // Reset fields
    setLocation('');
    setDescription('');
    setMockFileName(null);
  };

  const getStatusBadge = (status: ProblemReport['status']) => {
    switch (status) {
      case 'Resolved':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'In Progress':
        return 'text-indigo-700 bg-indigo-50 border-indigo-200';
      case 'Assigned':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Received':
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Report a Problem" />

      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Report a Campus Problem
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Something broken, offline, or needs attention? Lodge a formal complaint with automated tracking.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Complaint Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          {submittedTicket ? (
            <div className="p-6 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3 animate-in fade-in duration-300">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Report Successfully Submitted
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 font-mono">
                  Complaint ID: {submittedTicket.ticketNumber}
                </h3>
              </div>

              <div className="p-3.5 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-emerald-100 dark:border-emerald-900/40 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 max-w-sm mx-auto text-left">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Initial Status:</span>
                  <span className="font-bold text-indigo-700 dark:text-indigo-400">Received</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Assigned Department:</span>
                  <span className="font-semibold">{submittedTicket.assignedDepartment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Expected Resolution:</span>
                  <span className="font-mono">24 – 48 Hours</span>
                </div>
              </div>

              <button
                onClick={() => setSubmittedTicket(null)}
                className="mt-2 px-5 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Submit Another Report
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Something wrong? Let us know.</h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Complaints are automatically routed to the concerned administrative department.
                </p>
              </div>

              {/* 1. Category */}
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                  1. Select Problem Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`p-2.5 rounded-xl text-left font-semibold border transition-all cursor-pointer ${
                        category === cat
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200'
                          : 'bg-slate-50/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate block">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Location */}
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  2. Exact Location on Campus
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="e.g. Block C, 2nd Floor Computing Lab Room 204 or Hostel H2 Room 314"
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* 3. Description */}
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  3. Describe the Issue in Detail
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Explain what is wrong, when it started, and any symptoms (e.g. leaking faucet, Wi-Fi dropping, broken desk switch)..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* 4. Upload photo / attachment mock */}
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  4. Attach Photo (Optional)
                </label>
                <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-3 text-center bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Upload className="w-4 h-4 text-slate-400" />
                    <span>{mockFileName || 'Attach photo evidence (PNG, JPG up to 5MB)'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMockFileName('evidence_photo_2026.jpg')}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-[11px] font-semibold hover:bg-slate-100 dark:hover:bg-slate-600 cursor-pointer"
                  >
                    Browse
                  </button>
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">Urgency Level</label>
                <div className="flex gap-2">
                  {(['Low', 'Medium', 'High'] as const).map(lvl => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setUrgency(lvl)}
                      className={`px-3 py-1.5 rounded-xl font-semibold border cursor-pointer ${
                        urgency === lvl
                          ? lvl === 'High'
                            ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                            : 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lvl} Priority
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-bold transition-all cursor-pointer shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Formal Complaint</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: "My Reports" Live Tracker */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">My Reports ({complaints.length})</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Live Status Tracker</span>
          </div>

          <div className="space-y-3">
            {complaints.map(report => (
              <div
                key={report.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
                    {report.ticketNumber}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(
                      report.status
                    )}`}
                  >
                    {report.status}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-slate-900 dark:text-white">{report.category}</h3>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{report.description}</p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Location: </span>
                    {report.location}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Assigned: </span>
                    {report.assignedDepartment}
                  </p>
                  {report.resolutionNote && (
                    <p className="text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/50 p-2 rounded-lg mt-1 border border-emerald-100 dark:border-emerald-900/40">
                      <span className="font-bold">Update: </span>
                      {report.resolutionNote}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
