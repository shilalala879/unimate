export interface CampusLocation {
  id: string;
  name: string;
  code: string;
  category: 'Academic' | 'Food' | 'Medical' | 'Offices' | 'Services';
  block: string;
  floor: string;
  openingHours: string;
  description: string;
  services: string[];
  x: number; // percentage on map
  y: number; // percentage on map
  popularFor: string;
  contact?: string;
  lat?: number; // Geographical latitude (Kolkata campus)
  lng?: number; // Geographical longitude (Kolkata campus)
  address?: string;
}

export interface CollegeLocationConfig {
  name: string;
  shortName: string;
  tagline: string;
  fullAddress: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  timezone: string;
  currency: string;
  currencySymbol: string;
  dateFormat: string;
  latitude: number;
  longitude: number;
  mapZoom: number;
  provider: 'openstreetmap' | 'google';
  googleMapsUrl?: string;
  googleMapsEmbedUrl?: string;
  nearestMetro: string;
  nearestRailway: string;
  nearestAirport: string;
  helplinePhone: string;
  policeHelpline: string;
  ambulanceHelpline: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  department: string;
  designation: string;
  subject: string;
  room: string;
  officeHours: string;
  email: string;
  avatarColor: string;
  initials: string;
  verified: boolean;
  specialization: string;
}

export interface Club {
  id: string;
  name: string;
  category: 'Technology' | 'Robotics' | 'Cultural' | 'Sports' | 'Photography' | 'Music' | 'Debate' | 'Entrepreneurship' | 'Social Service';
  tagline: string;
  description: string;
  skills: string[];
  recruitmentStatus: 'Recruitment Open' | 'Recruitment Closed' | 'Interviews Ongoing';
  recruitmentDeadline: string;
  leadName: string;
  leadContact: string;
  membersCount: number;
  meetingSchedule: string;
  featured: boolean;
}

export interface CampusEvent {
  id: string;
  name: string;
  category: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  description: string;
  capacity: number;
  registeredCount: number;
  featured: boolean;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  department: string;
  postedDate: string;
  deadline?: string;
  priority: 'Urgent' | 'Important' | 'Normal';
  category: 'Academic' | 'Exams' | 'Fees' | 'Clubs' | 'Events' | 'Opportunities' | 'Administrative';
  status: string;
  actionUrl?: string;
  hasReminder?: boolean;
}

export interface AcademicResource {
  id: string;
  title: string;
  subject: string;
  code: string;
  semester: number;
  type: 'Notes' | 'PYQs' | 'Lab Manuals' | 'Videos';
  author: string;
  rating: number;
  reviewCount: number;
  updatedDate: string;
  fileSize: string;
  verified: boolean;
  isOutdated?: boolean;
  downloads: number;
  topics: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  category: 'Scholarships' | 'Internships' | 'Hackathons' | 'Competitions' | 'Workshops' | 'Research';
  eligibility: string;
  deadline: string;
  daysRemaining: number;
  benefit: string;
  organizer: string;
  description: string;
  location: string;
  mode: 'Online' | 'In-Person' | 'Hybrid';
  link?: string;
  closingSoon?: boolean;
}

export interface SeniorMentor {
  id: string;
  name: string;
  year: string;
  department: string;
  avatarColor: string;
  helpAreas: string[];
  rating: number;
  reviewCount: number;
  availability: string;
  bio: string;
  linkedinAvailable: boolean;
}

export interface Facility {
  id: string;
  name: string;
  category: string;
  location: string;
  openingHours: string;
  pricing: 'FREE' | 'PAID';
  registrationRequired: boolean;
  description: string;
  amenities: string[];
  contactPerson: string;
}

export interface LostFoundItem {
  id: string;
  type: 'Lost' | 'Found';
  name: string;
  location: string;
  date: string;
  description: string;
  status: 'Searching' | 'Claimed' | 'At Security Desk' | 'Handed Over';
  category: 'Electronics' | 'IDs & Cards' | 'Wallets & Bags' | 'Stationery' | 'Accessories' | 'Other';
  reportedBy: string;
}

export interface ProblemReport {
  id: string;
  ticketNumber: string;
  category: 'Infrastructure' | 'Electrical' | 'Wi-Fi / Internet' | 'Cleanliness' | 'Hostel' | 'Academic' | 'Security' | 'Other';
  location: string;
  description: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Received' | 'Assigned' | 'In Progress' | 'Resolved';
  assignedDepartment: string;
  submittedAt: string;
  resolutionNote?: string;
}

export interface RoadmapTask {
  id: string;
  stageId: 'before' | 'first-week' | 'first-month' | 'throughout' | 'exams';
  title: string;
  description: string;
  importance: 'Essential' | 'Recommended' | 'Optional';
  completed: boolean;
  relatedLink?: string;
  deadlineTip?: string;
}

export interface ProjectListing {
  id: string;
  title: string;
  course: string;
  requiredSkills: string[];
  teamSize: string;
  currentMembers: number;
  targetMembers: number;
  description: string;
  deadline: string;
  creatorName: string;
  creatorDept: string;
  status: 'Open' | 'Filled';
}

export interface StudentTeammate {
  id: string;
  name: string;
  department: string;
  year: string;
  skills: string[];
  interests: string[];
  availability: string;
  initials: string;
  color: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'Urgent' | 'Deadline' | 'Academic' | 'Opportunity';
  read: boolean;
  actionLink?: string;
}

export type ChatSourceTier = 'official' | 'student_experience' | 'unverified';

export interface ChatSourceItem {
  title: string;
  url: string;
  retrievedDate?: string;
  sourceTier: ChatSourceTier;
  sectionHeading?: string;
}

export interface ChatAttachment {
  type: 'image' | 'document' | 'audio';
  name: string;
  dataUrl?: string;
  mimeType?: string;
  size?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp?: string;
  attachments?: ChatAttachment[];
  actionText?: string;
  actionLink?: string;
  actionIcon?: 'map' | 'academic' | 'club' | 'general';
  sources?: ChatSourceItem[];
}

