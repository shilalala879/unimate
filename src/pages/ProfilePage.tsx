import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ACADEMIC_RESOURCES, OPPORTUNITIES, CLUBS } from '../data/mockData';
import {
  User,
  Bookmark,
  Award,
  FileText,
  AlertTriangle,
  Settings,
  HelpCircle,
  Trash2,
  CheckCircle2,
  Edit2,
  Sun,
  Moon,
  Sparkles,
  Database,
  Download,
  RotateCcw,
  Volume2,
  VolumeX,
  Bell,
  Eye,
  Check,
  Palette,
  KeyRound,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '../components/common/BackButton';
import { BOX_THEMES } from './Dashboard';

export const ProfilePage: React.FC = () => {
  const {
    user,
    updateUser,
    savedResourceIds,
    toggleSaveResource,
    savedOpportunityIds,
    toggleSaveOpportunity,
    appliedClubIds,
    complaints,
    settings,
    updateSettings,
    theme,
    toggleTheme,
    resetAllData,
    exportDatabaseJSON,
    addToast,
    setActiveModal,
  } = useApp();

  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<
    'saved-resources' | 'saved-opportunities' | 'applications' | 'reports' | 'settings' | 'help'
  >('saved-resources');

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editRoll, setEditRoll] = useState(user.rollNo);
  const [editRoom, setEditRoom] = useState(user.roomNo);

  const savedResources = ACADEMIC_RESOURCES.filter(r => savedResourceIds.includes(r.id));
  const savedOpportunities = OPPORTUNITIES.filter(o => savedOpportunityIds.includes(o.id));
  const appliedClubs = CLUBS.filter(c => appliedClubIds.includes(c.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name: editName,
      rollNo: editRoll,
      roomNo: editRoom,
    });
    setIsEditing(false);
    addToast({
      type: 'success',
      title: 'Profile updated successfully',
    });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Student Profile" />

      {/* Student Profile Identity Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-3xl ${user.avatarBg} text-white flex items-center justify-center text-xl sm:text-2xl font-extrabold shadow-md shrink-0`}
            >
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">{user.name}</h1>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/50">
                  Verified Student
                </span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                {user.department}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-2">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-0.5 rounded-lg border border-indigo-200 dark:border-indigo-900/50">
                  Student ID: {user.rollNo}
                </span>
                <span>·</span>
                <span>{user.year}</span>
                <span>·</span>
                <span>College Campus</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Toggle Dark Mode"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>

            <button
              onClick={() => navigate('/login')}
              className="px-3.5 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-900/50 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sign in with different credentials or verify with 2FA OTP"
            >
              <KeyRound className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Login / 2FA</span>
            </button>
          </div>
        </div>

        {/* Interests Tags */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">Interests:</span>
          {user.interests.map(interest => (
            <span
              key={interest}
              className="text-xs font-medium px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              {interest}
            </span>
          ))}
        </div>

        {/* Inline Edit Form */}
        {isEditing && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"
          >
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
              <input
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Roll Number</label>
              <input
                type="text"
                value={editRoll}
                onChange={e => setEditRoll(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Hostel Room</label>
              <input
                type="text"
                value={editRoom}
                onChange={e => setEditRoom(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 cursor-pointer shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'saved-resources', label: `Saved Resources (${savedResources.length})`, icon: Bookmark },
          { id: 'saved-opportunities', label: `Saved Opportunities (${savedOpportunities.length})`, icon: Award },
          { id: 'applications', label: `My Applications (${appliedClubs.length})`, icon: FileText },
          { id: 'reports', label: `My Reports (${complaints.length})`, icon: AlertTriangle },
          { id: 'settings', label: 'Settings', icon: Settings },
          { id: 'help', label: 'Help & Support', icon: HelpCircle },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id as any)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeSection === tab.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Section: Saved Resources */}
      {activeSection === 'saved-resources' && (
        <div className="space-y-4">
          {savedResources.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <Bookmark className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No saved resources yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Bookmark notes, formulas, and PYQs to easily find them before exams.
              </p>
              <button
                onClick={() => navigate('/resources')}
                className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Browse Study Material
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedResources.map(res => (
                <div
                  key={res.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                      {res.type}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">{res.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{res.subject}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 font-mono">
                      ⭐ {res.rating} · {res.fileSize}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => toggleSaveResource(res.id)}
                      className="text-xs text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                    <button
                      onClick={() => navigate('/resources')}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      View / Download →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Section: Saved Opportunities */}
      {activeSection === 'saved-opportunities' && (
        <div className="space-y-4">
          {savedOpportunities.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <Award className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No saved opportunities</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Save scholarships, fellowships, and hackathons to keep track of their closing dates.
              </p>
              <button
                onClick={() => navigate('/opportunities')}
                className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Discover Opportunities
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedOpportunities.map(opp => (
                <div
                  key={opp.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded">
                      {opp.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">{opp.title}</h3>
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1">{opp.benefit}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Deadline: {opp.deadline}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => toggleSaveOpportunity(opp.id)}
                      className="text-xs text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                    <button
                      onClick={() => navigate('/opportunities')}
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Apply Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Section: My Applications */}
      {activeSection === 'applications' && (
        <div className="space-y-4">
          {appliedClubs.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <FileText className="w-8 h-8 mx-auto text-slate-400 mb-2 opacity-50" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">No active club applications</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Explore campus clubs and societies to submit an application.
              </p>
              <button
                onClick={() => navigate('/clubs')}
                className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Explore Clubs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appliedClubs.map(club => (
                <div
                  key={club.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                      {club.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">{club.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Recruitment Contact: {club.leadName}
                    </p>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                      Status: Under Review by Core Team
                    </p>
                  </div>

                  <span className="px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl border border-indigo-200 dark:border-indigo-800">
                    Submitted ✓
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Section: My Reports */}
      {activeSection === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {complaints.map(report => (
            <div
              key={report.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-400">
                  {report.ticketNumber}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {report.status}
                </span>
              </div>
              <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">{report.category}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{report.description}</p>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <p>Location: {report.location}</p>
                <p>Assigned: {report.assignedDepartment}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section: Settings (Fixed & Fully Functional) */}
      {activeSection === 'settings' && (
        <div className="space-y-6 max-w-2xl">
          {/* Appearance & Dark Mode */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Appearance & Theme
            </h3>

            {/* Dark Mode Switch */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs">
                  {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Dark Mode</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Switch between sleek midnight dark theme and daylight theme
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Playable Background Modes */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Playable Site Background
                  </span>
                </div>
                <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold uppercase">
                  Interactive
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Click or move your cursor anywhere on the screen to trigger interactive ripples and constellations.
              </p>

              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { id: 'particles', label: 'Constellation Mesh' },
                  { id: 'aurora', label: 'Flowing Aurora' },
                  { id: 'off', label: 'Disabled (Off)' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => updateSettings({ playableBgMode: opt.id as any })}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                      settings.playableBgMode === opt.id
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dashboard Box Background Colour Setting */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Dashboard Box Background Colour
                  </span>
                </div>
                <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold uppercase">
                  {settings.boxColorTheme || 'indigo'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Choose the background accent gradient for the primary dashboard welcome box and hero banner.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {BOX_THEMES.map(themeOpt => {
                  const isSelected = (settings.boxColorTheme || 'indigo') === themeOpt.id;
                  return (
                    <button
                      key={themeOpt.id}
                      onClick={() => {
                        updateSettings({ boxColorTheme: themeOpt.id });
                        addToast({
                          type: 'success',
                          title: `Box color changed to ${themeOpt.name}`,
                        });
                      }}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-white dark:bg-slate-900 shadow-xs ring-1 ring-indigo-500'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full ${themeOpt.dotBg} shrink-0 flex items-center justify-center`}>
                        {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {themeOpt.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Deadline & Alert Toasts</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Show instant notification bubbles for reminders and ticket updates
                  </p>
                </div>
              </div>

              <input
                type="checkbox"
                checked={settings.notificationsEnabled}
                onChange={e => updateSettings({ notificationsEnabled: e.target.checked })}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Single-Node Database Architecture Controls */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Single-Node Local Database
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Unified state repository with automatic persistence across reloads
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-900/50">
                Status: Synced ✓
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
              <p>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Architecture: </span>
                In-Memory + Structured LocalStorage Node (ACID consistent)
              </p>
              <p>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Synchronized Records: </span>
                12 Locations · 8 Faculty · 8 Clubs · 10 Notices · 16 Roadmap Milestones
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={exportDatabaseJSON}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-indigo-600 dark:hover:bg-indigo-400 transition-colors cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Backup (JSON)</span>
              </button>

              <button
                onClick={() => {
                  if (window.confirm('Reset local database back to pristine initial campus data?')) {
                    resetAllData();
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Re-seed Database</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section: Help & Support */}
      {activeSection === 'help' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 max-w-xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">UniMate Help Desk</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            UniMate is maintained by the Student Council and Academic Cell to ensure zero freshmen are left behind.
          </p>
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-xs text-indigo-950 dark:text-indigo-200 space-y-2">
            <p className="font-bold">Need physical assistance?</p>
            <p>Visit Student Welfare Dean Office in Admin Block A, Room 201.</p>
            <p>Emergency Security Desk: Extension 0000</p>
          </div>
          <button
            onClick={() => setActiveModal('ai')}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
          >
            Launch Ask UniMate
          </button>
        </div>
      )}
    </div>
  );
};
