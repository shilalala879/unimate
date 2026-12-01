import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { STUDENT_TEAMMATES } from '../data/mockData';
import { ProjectListing, StudentTeammate } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  Users2,
  Plus,
  Search,
  CheckCircle2,
  Calendar,
  Sparkles,
  X,
  Send,
  UserPlus,
} from 'lucide-react';

export const ProjectFinderPage: React.FC = () => {
  const { projectListings, addProjectListing, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<'Projects' | 'Teammates'>('Projects');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [invitedStudents, setInvitedStudents] = useState<string[]>([]);

  // Create Project Form State
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState('');
  const [skillsString, setSkillsString] = useState('');
  const [teamSize, setTeamSize] = useState('3-4 students');
  const [targetMembers, setTargetMembers] = useState(4);
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('Nov 25, 2026');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = skillsString
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    addProjectListing({
      title,
      course,
      requiredSkills: skillsArray.length > 0 ? skillsArray : ['General'],
      teamSize,
      targetMembers,
      description,
      deadline,
    });

    setIsCreateModalOpen(false);
    // Reset form
    setTitle('');
    setCourse('');
    setSkillsString('');
    setDescription('');
  };

  const handleInvite = (student: StudentTeammate) => {
    if (invitedStudents.includes(student.id)) return;
    setInvitedStudents(prev => [...prev, student.id]);
    addToast({
      type: 'success',
      title: `Project invite sent to ${student.name}`,
      message: 'They will be notified to review your team proposal.',
    });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Project Finder" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Find Your Project Team
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Collaborate on course assignments, lab projects, and hackathon prototypes with peer freshers.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Project</span>
          </button>
        </div>
      </div>

      {/* Mode Buttons */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('Projects')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'Projects'
              ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Open Projects ({projectListings.length})
        </button>
        <button
          onClick={() => setActiveTab('Teammates')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'Teammates'
              ? 'bg-white dark:bg-indigo-600 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Find Teammates ({STUDENT_TEAMMATES.length})
        </button>
      </div>

      {/* Projects View */}
      {activeTab === 'Projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projectListings.map(proj => (
            <div
              key={proj.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-600/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/40">
                    {proj.course}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {proj.currentMembers} / {proj.targetMembers} Members
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{proj.description}</p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {proj.requiredSkills.map(sk => (
                    <span
                      key={sk}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Posted by {proj.creatorName}</p>
                  <p className="text-[10px] text-slate-400">Due: {proj.deadline}</p>
                </div>

                <button
                  onClick={() =>
                    addToast({
                      type: 'success',
                      title: 'Join request sent!',
                      message: `Requested to join "${proj.title}". The creator will be notified.`,
                    })
                  }
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Join Team
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Teammates View */}
      {activeTab === 'Teammates' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STUDENT_TEAMMATES.map(student => {
            const isInvited = invitedStudents.includes(student.id);
            return (
              <div
                key={student.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-600/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl ${student.color} text-white flex items-center justify-center font-bold text-sm`}
                    >
                      {student.initials}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{student.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{student.department}</p>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2 text-xs">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Skills:</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {student.skills.map(s => (
                          <span
                            key={s}
                            className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Interests:</p>
                      <p className="text-slate-700 dark:text-slate-300 text-[11px] mt-0.5">{student.interests.join(' • ')}</p>
                    </div>

                    <p className="text-[11px] text-slate-400">
                      Availability: <span className="text-slate-600 dark:text-slate-300 font-medium">{student.availability}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => handleInvite(student)}
                    disabled={isInvited}
                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isInvited
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{isInvited ? 'Invited ✓' : 'Invite'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Project Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Create Project Team Listing</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Post your assignment or hackathon idea to find teammates</p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Smart Campus Navigation App / Robotics Rover"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Course / Competition</label>
                  <input
                    type="text"
                    required
                    value={course}
                    onChange={e => setCourse(e.target.value)}
                    placeholder="e.g. CS101 / Smart India Hackathon"
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Target Team Size</label>
                  <select
                    value={targetMembers}
                    onChange={e => setTargetMembers(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none"
                  >
                    <option value={2} className="dark:bg-slate-900">2 Members</option>
                    <option value={3} className="dark:bg-slate-900">3 Members</option>
                    <option value={4} className="dark:bg-slate-900">4 Members</option>
                    <option value={6} className="dark:bg-slate-900">6 Members (SIH standard)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Required Skills (comma-separated)</label>
                <input
                  type="text"
                  value={skillsString}
                  onChange={e => setSkillsString(e.target.value)}
                  placeholder="e.g. Python, Frontend, Circuit Design, Presentation"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Project Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Briefly describe what you want to build and what kind of teammate would be a great fit..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
