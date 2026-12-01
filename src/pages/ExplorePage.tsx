import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BackButton } from '../components/common/BackButton';
import {
  MapPin,
  Building,
  GraduationCap,
  FlaskConical,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Users2,
  CalendarCheck,
  SearchCode,
  Award,
  Briefcase,
  Terminal,
  Trophy,
  HelpCircle,
  AlertTriangle,
  PhoneCall,
  Search,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const ExplorePage: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveModal } = useApp();
  const [filterQuery, setFilterQuery] = useState('');

  const exploreCategories = [
    {
      id: 'campus',
      name: 'Campus Discovery',
      tagline: 'Physical spaces, infrastructure & buildings',
      color: 'indigo',
      items: [
        { title: 'Interactive Campus Map', desc: 'Visual 3D map with all building blocks & paths', link: '/map', icon: MapPin },
        { title: 'Departments & HODs', desc: 'CSE, ECE, Mechanical, Physics & Humanities', link: '/faculty', icon: Building },
        { title: 'Central Computing & AI Labs', desc: 'GPU labs, Linux workstations & seating rules', link: '/facilities', icon: FlaskConical },
        { title: 'Central University Library', desc: 'Book issues, discussion pods & silent study hours', link: '/map', icon: BookOpen },
        { title: 'Campus Facilities & Shuttle', desc: 'Mess, cafeteria, printing, sports, medical & bus', link: '/facilities', icon: Building },
      ],
    },
    {
      id: 'academics',
      name: 'Academics & Curriculum',
      tagline: 'Everything about credits, courses & deadlines',
      color: 'blue',
      items: [
        { title: 'Academic Guide (Credit System)', desc: 'How credits, SGPA/CGPA & grade points work', link: '/academic-guide', icon: BookOpen },
        { title: 'Core vs Elective Courses', desc: 'Syllabus breakdown for first semester', link: '/academic-guide', icon: FileText },
        { title: 'Semester Timetable & Attendance', desc: 'Mandatory 75% rule & lab schedules', link: '/academic-guide', icon: Calendar },
        { title: 'Notices & Examination Deadlines', desc: 'Mid-term schedules and course registration', link: '/notices', icon: Clock },
        { title: 'Study Notes & Solved PYQs', desc: 'Verified handwritten notes and past exams', link: '/resources', icon: FileText },
      ],
    },
    {
      id: 'student-life',
      name: 'Student Life & Community',
      tagline: 'Clubs, cultural societies, mentors & projects',
      color: 'purple',
      items: [
        { title: 'Student Clubs & Chapters', desc: 'Coding, Robotics, Debate, Photography, E-Cell', link: '/clubs', icon: Users2 },
        { title: 'Campus Events & Fests', desc: 'Orientation night, HackFresher, workshops & leagues', link: '/clubs', icon: CalendarCheck },
        { title: 'Verified Senior Mentors', desc: 'Get branch advice from experienced 3rd/4th years', link: '/mentors', icon: SearchCode },
        { title: 'Group Project Finder', desc: 'Find course teammates and hackathon partners', link: '/projects', icon: Users2 },
      ],
    },
    {
      id: 'opportunities',
      name: 'Opportunities & Career',
      tagline: 'Scholarships, hackathons, internships & research',
      color: 'amber',
      items: [
        { title: 'Undergraduate Scholarships', desc: 'Reliance, merit-cum-means, state grants', link: '/opportunities', icon: Award },
        { title: 'Internships & Fellowship Programs', desc: 'Google Summer of Code (GSoC) & research tracks', link: '/opportunities', icon: Briefcase },
        { title: 'Freshman Hackathons', desc: 'Smart India Hackathon, HackFresher & cash prizes', link: '/opportunities', icon: Terminal },
        { title: 'National Competitions & Quizzes', desc: 'Tata Crucible, Flipkart GRiD & paper awards', link: '/opportunities', icon: Trophy },
      ],
    },
    {
      id: 'help',
      name: 'Help & Campus Support',
      tagline: 'Problem reporting, lost items & emergency',
      color: 'rose',
      items: [
        { title: 'Campus Lost & Found', desc: 'Report lost IDs, keys, wallets or claim found items', link: '/lost-found', icon: HelpCircle },
        { title: 'Report a Problem', desc: 'Lodge Wi-Fi, electrical, cleanliness or hostel issues', link: '/report-problem', icon: AlertTriangle },
        { title: 'Emergency Contacts (SOS)', desc: '24/7 Security (0000), Medical clinic (0001)', link: '#emergency', icon: PhoneCall, isEmergencyAction: true },
        { title: 'First-Year Student FAQs', desc: 'Quick answers to common fresher dilemmas', link: '/academic-guide', icon: HelpCircle },
      ],
    },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Universal Back Navigation */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Explore" />

      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore Your College
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Categorized directory of everything available across your campus.
          </p>
        </div>

        {/* Filter input */}
        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={e => setFilterQuery(e.target.value)}
              placeholder="Filter topics..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-8">
        {exploreCategories.map(cat => {
          const filteredItems = cat.items.filter(
            item =>
              !filterQuery ||
              item.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
              item.desc.toLowerCase().includes(filterQuery.toLowerCase())
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={cat.id} className="space-y-3">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <span>{cat.name}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{cat.tagline}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredItems.map(item => (
                  <div
                    key={item.title}
                    onClick={() => {
                      if (item.isEmergencyAction) {
                        setActiveModal('emergency');
                      } else {
                        navigate(item.link);
                      }
                    }}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-700 transition-colors shrink-0">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-all">
                      <span>Open</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
