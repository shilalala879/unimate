import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ROADMAP_TASKS } from '../data/mockData';
import {
  Milestone,
  CheckCircle2,
  Circle,
  ChevronRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '../components/common/BackButton';

export const RoadmapPage: React.FC = () => {
  const { completedTaskIds, toggleTaskCompletion } = useApp();
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState<string>('all');

  const stages = [
    { id: 'all', title: 'All Stages' },
    { id: 'before', title: 'Before College' },
    { id: 'first-week', title: 'First Week' },
    { id: 'first-month', title: 'First Month' },
    { id: 'throughout', title: 'Throughout Semester' },
    { id: 'exams', title: 'Exam Season' },
  ];

  const totalTasks = ROADMAP_TASKS.length;
  const completedCount = completedTaskIds.length;
  const progressPercent = Math.round((completedCount / totalTasks) * 100);

  const stageSections = [
    {
      id: 'before',
      title: '1. Before College Starts',
      subtitle: 'Admissions, fees, and official onboarding prerequisites',
      tasks: ROADMAP_TASKS.filter(t => t.stageId === 'before'),
    },
    {
      id: 'first-week',
      title: '2. Your First Week on Campus',
      subtitle: 'Physical orientation, timetable sync, and campus exploration',
      tasks: ROADMAP_TASKS.filter(t => t.stageId === 'first-week'),
    },
    {
      id: 'first-month',
      title: '3. Your First Month',
      subtitle: 'Clubs recruitment, library registration, and credit mechanics',
      tasks: ROADMAP_TASKS.filter(t => t.stageId === 'first-month'),
    },
    {
      id: 'throughout',
      title: '4. Throughout the Semester',
      subtitle: '75% attendance discipline, assignments, and hackathons',
      tasks: ROADMAP_TASKS.filter(t => t.stageId === 'throughout'),
    },
    {
      id: 'exams',
      title: '5. Sessional & End-Term Exams',
      subtitle: 'Hall tickets, past papers revision, and practical vivas',
      tasks: ROADMAP_TASKS.filter(t => t.stageId === 'exams'),
    },
  ];

  const filteredStageSections =
    selectedStage === 'all'
      ? stageSections
      : stageSections.filter(s => s.id === selectedStage);

  return (
    <div className="space-y-8 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Freshman Roadmap" />

      {/* Header Banner - Lavender Dream Glass Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-white/90 via-[#EAE4FF]/95 to-[#D9CBFF]/90 dark:from-[#261D4A]/95 dark:via-[#1C1638]/95 dark:to-[#2D2159]/90 border border-[#DCD1FA] dark:border-[#493885] text-[#202044] dark:text-white shadow-[0_18px_40px_-14px_rgba(118,85,217,0.2)] backdrop-blur-md space-y-4 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#B9A5F5]/40 dark:bg-[#7655D9]/25 blur-3xl" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/75 dark:bg-white/10 border border-[#DCD1FA] dark:border-white/15 text-[11px] font-semibold text-[#5638B5] dark:text-[#DCD1FA] mb-2">
            <Milestone className="w-3.5 h-3.5 text-[#7655D9] dark:text-[#B9A5F5]" />
            <span>Interactive Freshman Roadmap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202044] dark:text-white">
            Your First Semester, Step by Step.
          </h1>
          <p className="text-xs sm:text-sm text-[#575072] dark:text-[#DCD1FA]/90 max-w-xl">
            Never wonder what you should be doing next. Check off each milestone as you progress through your first year.
          </p>
        </div>

        {/* Progress Bar Card */}
        <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-800/60 border border-[#DCD1FA] dark:border-slate-700/60 backdrop-blur-md max-w-lg space-y-2 relative z-10 shadow-xs">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#202044] dark:text-white">Your Progress: {progressPercent}%</span>
            <span className="font-mono text-[#7655D9] dark:text-indigo-300 font-semibold">
              {completedCount} of {totalTasks} milestones completed
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#DCD1FA]/70 dark:bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#7655D9] dark:bg-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {stages.map(st => (
          <button
            key={st.id}
            onClick={() => setSelectedStage(st.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedStage === st.id
                ? 'bg-[#7655D9] text-white shadow-xs shadow-[#7655D9]/25'
                : 'bg-white/80 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {st.title}
          </button>
        ))}
      </div>

      {/* Timeline Sections */}
      <div className="space-y-8">
        {filteredStageSections.map(sec => (
          <div key={sec.id} className="space-y-3">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{sec.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{sec.subtitle}</p>
            </div>

            <div className="space-y-2.5">
              {sec.tasks.map(task => {
                const isCompleted = completedTaskIds.includes(task.id);
                return (
                  <div
                    key={task.id}
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-4 group ${
                      isCompleted
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {/* Checkbox */}
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          toggleTaskCompletion(task.id);
                        }}
                        className="mt-0.5 shrink-0 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                        )}
                      </button>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3
                            className={`text-xs sm:text-sm font-bold ${
                              isCompleted
                                ? 'line-through text-slate-500 dark:text-slate-400'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {task.title}
                          </h3>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              task.importance === 'Essential'
                                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {task.importance}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                          {task.description}
                        </p>

                        {task.deadlineTip && (
                          <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-1.5">
                            Tip: {task.deadlineTip}
                          </p>
                        )}
                      </div>
                    </div>

                    {task.relatedLink && (
                      <button
                        type="button"
                        onClick={e => {
                          e.stopPropagation();
                          navigate(task.relatedLink!);
                        }}
                        className="shrink-0 flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 self-center"
                      >
                        <span>Open</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
