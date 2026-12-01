import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ACADEMIC_RESOURCES } from '../data/mockData';
import { AcademicResource } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  FileText,
  Download,
  Bookmark,
  CheckCircle2,
  AlertTriangle,
  Search,
  X,
  Star,
  ExternalLink,
  Filter,
} from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const { savedResourceIds, toggleSaveResource, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'latest' | 'rating' | 'downloads'>('rating');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModalResource, setDownloadModalResource] = useState<AcademicResource | null>(null);

  const tabs = ['All', 'Notes', 'PYQs', 'Lab Manuals', 'Videos'];

  const subjects = [
    'All',
    'Data Structures & Algorithms',
    'Engineering Mathematics I',
    'Basic Electrical & Electronics',
    'Python & Problem Solving',
    'Engineering Physics',
    'Engineering Graphics & CAD',
  ];

  const filteredResources = useMemo(() => {
    let result = ACADEMIC_RESOURCES.filter(res => {
      const matchesTab = activeTab === 'All' || res.type === activeTab;
      const matchesSubject = selectedSubject === 'All' || res.subject === selectedSubject;
      const matchesSearch =
        !searchQuery ||
        res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTab && matchesSubject && matchesSearch;
    });

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'downloads') {
      result.sort((a, b) => b.downloads - a.downloads);
    }
    return result;
  }, [activeTab, selectedSubject, sortBy, searchQuery]);

  const handleDownload = (res: AcademicResource) => {
    addToast({
      type: 'success',
      title: `Downloading: ${res.title.substring(0, 30)}...`,
      message: `File size ${res.fileSize} · Verified peer study material.`,
    });
    setDownloadModalResource(null);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Academic Resources" />

      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Notes & Academic Resources
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Curated handwritten notes, solved past 5-year question papers (PYQs), and laboratory viva kits.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search resources, topics, formula sheets..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-slate-200 dark:border-slate-800">
        {/* Type Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Sort & Subject Selector */}
        <div className="flex items-center gap-2">
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            {subjects.map(sub => (
              <option key={sub} value={sub} className="dark:bg-slate-900">
                {sub === 'All' ? 'All Subjects' : sub}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <option value="rating" className="dark:bg-slate-900">Top Rated (Useful)</option>
            <option value="downloads" className="dark:bg-slate-900">Most Downloaded</option>
          </select>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map(res => {
          const isSaved = savedResourceIds.includes(res.id);
          return (
            <div
              key={res.id}
              onClick={() => setDownloadModalResource(res)}
              className={`p-5 rounded-2xl bg-white dark:bg-slate-900 border transition-all flex flex-col justify-between cursor-pointer group ${
                res.isOutdated
                  ? 'border-amber-200 dark:border-amber-900/50 bg-amber-50/20 dark:bg-amber-950/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md'
              }`}
            >
              <div>
                {/* Outdated warning label or verified badge */}
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-900/40">
                    {res.type}
                  </span>

                  {res.isOutdated ? (
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      <span>Outdated Syllabus (2021)</span>
                    </span>
                  ) : res.verified ? (
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      <span>Verified</span>
                    </span>
                  ) : null}
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {res.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Semester {res.semester} · {res.subject} ({res.code})
                </p>

                <div className="flex items-center gap-2 mt-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500 mr-1" />
                    <span>{res.rating}</span>
                  </div>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">{res.fileSize}</span>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="text-slate-500 dark:text-slate-400 text-[11px]">{res.downloads} downloads</span>
                </div>

                {/* Topics Covered */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {res.topics.slice(0, 3).map(topic => (
                    <span
                      key={topic}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 truncate max-w-[200px]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveResource(res.id);
                  }}
                  className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                  title={isSaved ? 'Remove Bookmark' : 'Save to Study List'}
                >
                  <Bookmark
                    className={`w-4 h-4 ${
                      isSaved ? 'fill-indigo-600 dark:fill-indigo-400 text-indigo-600 dark:text-indigo-400' : 'text-slate-400'
                    }`}
                  />
                </button>

                <button
                  onClick={() => setDownloadModalResource(res)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download / View</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resource Modal Preview */}
      {downloadModalResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {downloadModalResource.type} · {downloadModalResource.code}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  {downloadModalResource.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{downloadModalResource.subject}</p>
              </div>
              <button
                onClick={() => setDownloadModalResource(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Curated / Authored By:</span>
                <span className="font-semibold">{downloadModalResource.author}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Peer Rating:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  ⭐ {downloadModalResource.rating} / 5.0 ({downloadModalResource.reviewCount} students)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">File Format & Size:</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  PDF · {downloadModalResource.fileSize}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Last Syllabus Sync:</span>
                <span>{downloadModalResource.updatedDate}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">Chapters / Key Highlights:</p>
              <div className="flex flex-wrap gap-1.5">
                {downloadModalResource.topics.map(t => (
                  <span
                    key={t}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setDownloadModalResource(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDownload(downloadModalResource)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Save to Local Device</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
