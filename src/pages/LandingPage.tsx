import React, { useState } from 'react';
import { BrandLogo } from '../components/common/BrandLogo';
import { OnboardingModal } from '../components/modals/OnboardingModal';
import { useApp } from '../context/AppContext';
import {
  MapPin,
  BookOpen,
  Users,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Compass,
  Sun,
  Moon,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    setShowOnboarding(true);
  };

  const handleExploreDemo = () => {
    navigate('/dashboard');
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    navigate('/dashboard');
  };

  const features = [
    {
      title: 'Campus Navigation',
      description: 'Find any lecture hall, lab, library, canteen, or administrative counter in seconds.',
      icon: MapPin,
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-100 dark:border-indigo-900/50',
    },
    {
      title: 'Academic Guide',
      description: 'Credits, grading scales, attendance rules, and course registration simplified.',
      icon: BookOpen,
      color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900/50',
    },
    {
      title: 'Clubs & Events',
      description: 'Discover 8+ societies, audition schedules, hackathons, and cultural fests.',
      icon: Users,
      color: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/50',
    },
    {
      title: 'Opportunities',
      description: 'Handpicked scholarships, freshman internships, GSoC, and prize competitions.',
      icon: Award,
      color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-100 dark:border-amber-900/50',
    },
    {
      title: 'Study Resources',
      description: 'Verified senior notes, solved previous years papers (PYQs), and lab manuals.',
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-100 dark:border-emerald-900/50',
    },
    {
      title: 'Ask UniMate',
      description: '24/7 smart companion answering all your college queries with zero confusion.',
      icon: Sparkles,
      color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-100 dark:border-rose-900/50',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAE4FF] via-[#F3EEFF] to-[#E2D6FF] dark:from-[#131026] dark:via-[#1B1636] dark:to-[#15112B] text-[#202044] dark:text-slate-100 flex flex-col selection:bg-[#7655D9] selection:text-white transition-colors relative overflow-hidden">
      {/* Subtle Ambient Purple Glows */}
      <div className="pointer-events-none fixed -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#B9A5F5]/40 dark:bg-[#7655D9]/20 blur-3xl z-0" />
      <div className="pointer-events-none fixed top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full bg-white/60 dark:bg-[#B9A5F5]/10 blur-3xl z-0" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 w-[26rem] h-[26rem] rounded-full bg-[#7655D9]/12 dark:bg-[#7655D9]/15 blur-3xl z-0" />

      {/* Top Header */}
      <header className="w-full bg-white/55 dark:bg-[#191430]/70 backdrop-blur-xl border-b border-[#DCD1FA]/80 dark:border-[#352A5C]/80 sticky top-0 z-20 transition-colors">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <BrandLogo size="md" showTagline={true} />

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-[#575072] dark:text-slate-300 hover:text-[#7655D9] dark:hover:text-[#B9A5F5] hover:bg-[#EAE4FF]/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#202044]" />}
            </button>

            <Link
              to="/login"
              className="text-xs font-semibold text-[#575072] dark:text-slate-300 hover:text-[#202044] dark:hover:text-white px-3 py-2 cursor-pointer"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#7655D9] hover:bg-[#6342C7] text-white transition-all cursor-pointer shadow-sm shadow-[#7655D9]/25"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>UniMate · Your College Companion</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.1] text-balance">
            Uni<span className="text-indigo-600 dark:text-indigo-400">Mate</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl text-slate-600 dark:text-slate-400 font-semibold mt-2">
              Your College Companion
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Everything you need for college, all in one place. Find your way around campus, understand academics, discover opportunities, connect with people and never miss an important deadline.
          </p>

          {/* Core questions banner */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
            {[
              { q: 'WHERE do I go?', a: 'Interactive Map' },
              { q: 'WHO to contact?', a: 'Faculty & Mentors' },
              { q: 'WHAT to do?', a: 'Semester Roadmap' },
              { q: 'WHEN is it due?', a: 'Live Deadlines' },
              { q: 'WHERE to find it?', a: 'Notes & Resources' },
              { q: 'STUCK?', a: 'Ask UniMate' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs text-left"
              >
                <p className="text-[11px] font-bold text-indigo-700 dark:text-indigo-400 font-mono">{item.q}</p>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">{item.a}</p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <Link
              to="/register"
              className="px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-500 transition-all shadow-md shadow-indigo-600/25 flex items-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Student Register</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/login"
              className="px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 font-semibold text-sm transition-all cursor-pointer"
            >
              Log In
            </Link>

            <button
              onClick={handleExploreDemo}
              className="px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium text-sm transition-all cursor-pointer"
            >
              Explore Demo Dashboard
            </button>
          </div>

          <div className="flex items-center gap-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Verified college mock data</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Interactive campus discovery</span>
            </div>
          </div>
        </div>

        {/* Right Column: Campus Illustration */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900 group">
            <img
              src="/src/assets/images/hero_campus_student_1793604339595.jpg"
              alt="Fresher exploring college campus"
              className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Subtle scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Campus Orientation 2026-27
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">Welcome to Batch of 2030</h3>
              <p className="text-xs text-slate-200 mt-0.5">
                Everything you need to thrive in your first college year in one beautiful dashboard.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Highlights Grid */}
      <section className="bg-[#F3EEFF]/75 dark:bg-[#191430]/75 backdrop-blur-xl border-t border-[#DCD1FA] dark:border-[#352A5C] py-16 px-6 relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202044] dark:text-white">
              Designed for First-Year Survival & Success
            </h2>
            <p className="text-sm text-[#716B88] dark:text-slate-400 mt-2">
              No more searching through 15 WhatsApp groups or missing scholarship deadlines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-[#DCD1FA]/90 dark:border-[#3A2E66] bg-white/80 dark:bg-[#202044]/75 backdrop-blur-md hover:bg-white dark:hover:bg-[#272252] hover:border-[#B9A5F5] dark:hover:border-[#7655D9] hover:shadow-[0_14px_34px_-10px_rgba(118,85,217,0.18)] transition-all group"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center border mb-4 ${feat.color}`}
                >
                  <feat.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#202044] dark:text-white group-hover:text-[#7655D9] dark:group-hover:text-[#B9A5F5] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-xs text-[#716B88] dark:text-slate-400 mt-1.5 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#DCD1FA] dark:border-[#352A5C] py-6 px-6 text-center text-xs text-[#716B88] dark:text-slate-400 bg-[#EAE4FF]/80 dark:bg-[#131026]/90 backdrop-blur-sm relative z-10">
        <p>© 2026 UniMate · Your College Companion. Everything you need for college, all in one place.</p>
      </footer>

      {/* Onboarding Flow Modal */}
      <OnboardingModal isOpen={showOnboarding} onComplete={handleOnboardingComplete} />
    </div>
  );
};
