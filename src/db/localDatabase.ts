import {
  CampusLocation,
  FacultyMember,
  Club,
  CampusEvent,
  Notice,
  AcademicResource,
  Opportunity,
  SeniorMentor,
  Facility,
  LostFoundItem,
  ProblemReport,
  RoadmapTask,
  ProjectListing,
  StudentTeammate,
  NotificationItem,
} from '../types';

import {
  CAMPUS_LOCATIONS,
  FACULTY_MEMBERS,
  CLUBS,
  CAMPUS_EVENTS,
  NOTICES,
  ACADEMIC_RESOURCES,
  OPPORTUNITIES,
  SENIOR_MENTORS,
  FACILITIES,
  LOST_FOUND_ITEMS,
  INITIAL_PROBLEM_REPORTS,
  ROADMAP_TASKS,
  INITIAL_PROJECT_LISTINGS,
  STUDENT_TEAMMATES,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

export type BoxColorTheme = 'indigo' | 'midnight' | 'violet' | 'emerald' | 'amber' | 'crimson' | 'slate';

export interface AppSettings {
  darkMode: boolean;
  playableBgMode: 'particles' | 'aurora' | 'off';
  notificationsEnabled: boolean;
  soundEffects: boolean;
  highContrast: boolean;
  compactMode: boolean;
  boxColorTheme?: BoxColorTheme;
}

export interface SingleNodeDatabase {
  version: number;
  lastUpdated: string;
  user: {
    name: string;
    rollNo: string;
    email: string;
    department: string;
    section: string;
    year: string;
    roomNo: string;
    interests: string[];
    avatarBg: string;
  };
  settings: AppSettings;
  locations: CampusLocation[];
  faculty: FacultyMember[];
  clubs: Club[];
  events: CampusEvent[];
  notices: Notice[];
  resources: AcademicResource[];
  opportunities: Opportunity[];
  mentors: SeniorMentor[];
  facilities: Facility[];
  lostFound: LostFoundItem[];
  complaints: ProblemReport[];
  roadmap: RoadmapTask[];
  projects: ProjectListing[];
  teammates: StudentTeammate[];
  notifications: NotificationItem[];
  savedResourceIds: string[];
  savedOpportunityIds: string[];
  registeredEventIds: string[];
  appliedClubIds: string[];
  reminders: string[];
  completedTaskIds: string[];
  dismissedBoxIds: string[];
}

const STORAGE_KEY = 'unimate_single_node_db';
const LEGACY_STORAGE_KEY = 'freshers_hub_single_node_db';
const DB_VERSION = 3;

export const createDefaultDatabase = (): SingleNodeDatabase => ({
  version: DB_VERSION,
  lastUpdated: new Date().toISOString(),
  user: {
    name: 'Nidhi Kumari',
    rollNo: 'DE****05',
    email: 'nidhi.k@jisuniversity.ac.in',
    department: 'Engineering and Technology (AI & ML)',
    section: 'Section A (Batch 2026-30)',
    year: '1st Year (Semester 1)',
    roomNo: 'JIS University Campus, Agarpara, Kolkata',
    interests: ['Data Structures', 'Competitive Coding', 'Robotics', 'Debate'],
    avatarBg: 'bg-indigo-600',
  },
  settings: {
    darkMode: false,
    playableBgMode: 'particles',
    notificationsEnabled: true,
    soundEffects: true,
    highContrast: false,
    compactMode: false,
    boxColorTheme: 'indigo',
  },
  locations: CAMPUS_LOCATIONS,
  faculty: FACULTY_MEMBERS,
  clubs: CLUBS,
  events: CAMPUS_EVENTS,
  notices: NOTICES,
  resources: ACADEMIC_RESOURCES,
  opportunities: OPPORTUNITIES,
  mentors: SENIOR_MENTORS,
  facilities: FACILITIES,
  lostFound: LOST_FOUND_ITEMS,
  complaints: INITIAL_PROBLEM_REPORTS,
  roadmap: ROADMAP_TASKS,
  projects: INITIAL_PROJECT_LISTINGS,
  teammates: STUDENT_TEAMMATES,
  notifications: INITIAL_NOTIFICATIONS,
  savedResourceIds: ['res-1', 'res-2'],
  savedOpportunityIds: ['opp-1', 'opp-3'],
  registeredEventIds: ['ev-1'],
  appliedClubIds: ['club-1'],
  reminders: ['not-1', 'not-3'],
  completedTaskIds: ROADMAP_TASKS.filter(t => t.completed).map(t => t.id),
  dismissedBoxIds: [],
});

export const loadDatabase = (): SingleNodeDatabase => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      const initial = createDefaultDatabase();
      saveDatabase(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!parsed.version || parsed.version < DB_VERSION) {
      const merged = { ...createDefaultDatabase(), ...parsed, version: DB_VERSION };
      saveDatabase(merged);
      return merged;
    }
    return parsed;
  } catch (e) {
    console.error('Failed to parse database from localStorage, resetting to default', e);
    const fallback = createDefaultDatabase();
    saveDatabase(fallback);
    return fallback;
  }
};

export const saveDatabase = (db: SingleNodeDatabase): void => {
  try {
    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    console.error('Failed to save database to localStorage', e);
  }
};

export const resetDatabase = (): SingleNodeDatabase => {
  const fresh = createDefaultDatabase();
  saveDatabase(fresh);
  return fresh;
};
