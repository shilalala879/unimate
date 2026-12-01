import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ProblemReport,
  LostFoundItem,
  ProjectListing,
  NotificationItem,
  ChatMessage,
} from '../types';
import {
  SingleNodeDatabase,
  AppSettings,
  loadDatabase,
  saveDatabase,
  resetDatabase,
} from '../db/localDatabase';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

export interface UserProfile {
  name: string;
  rollNo: string;
  email: string;
  department: string;
  section: string;
  year: string;
  roomNo: string;
  interests: string[];
  avatarBg: string;
}

interface AppContextType {
  db: SingleNodeDatabase;
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  savedResourceIds: string[];
  toggleSaveResource: (id: string) => void;
  savedOpportunityIds: string[];
  toggleSaveOpportunity: (id: string) => void;
  registeredEventIds: string[];
  registerForEvent: (id: string) => void;
  appliedClubIds: string[];
  applyToClub: (id: string, notes?: string) => void;
  reminders: string[];
  toggleReminder: (noticeId: string, title: string) => void;
  completedTaskIds: string[];
  toggleTaskCompletion: (taskId: string) => void;
  complaints: ProblemReport[];
  addComplaint: (complaint: Omit<ProblemReport, 'id' | 'ticketNumber' | 'status' | 'submittedAt'>) => string;
  lostFoundList: LostFoundItem[];
  addLostFoundItem: (item: Omit<LostFoundItem, 'id' | 'status'>) => void;
  projectListings: ProjectListing[];
  addProjectListing: (project: Omit<ProjectListing, 'id' | 'currentMembers' | 'status' | 'creatorName' | 'creatorDept'>) => void;
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  activeModal: 'search' | 'emergency' | 'notifications' | 'ai' | null;
  setActiveModal: (modal: 'search' | 'emergency' | 'notifications' | 'ai' | null) => void;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  resetAllData: () => void;
  exportDatabaseJSON: () => void;
  // Session-preserved AI chat history
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  addChatMessage: (msg: ChatMessage) => void;
  resetChatMessages: () => void;
  // Dismissible boxes & restore functionality
  dismissedBoxIds: string[];
  dismissBox: (id: string) => void;
  restoreDismissedBoxes: () => void;
  isBoxDismissed: (id: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load unified single-node database
  const [db, setDb] = useState<SingleNodeDatabase>(() => loadDatabase());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeModal, setActiveModal] = useState<'search' | 'emergency' | 'notifications' | 'ai' | null>(null);

  // Session-persistent chat messages
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: `Hi ${db.user.name.split(' ')[0]}! I'm Ask UniMate, your official college guide for JIS University (Agarpara, Kolkata). Ask me anything about examination forms (COE-C02 to C07), regular and backlog fees, results on jisexam.org, ERP login, faculties, or campus guidelines!`,
    },
  ]);

  const addChatMessage = (msg: ChatMessage) => {
    setChatMessages(prev => [...prev, msg]);
  };

  const resetChatMessages = () => {
    setChatMessages([
      {
        id: 'msg-welcome-' + Date.now(),
        sender: 'bot',
        text: `Hi ${db.user.name.split(' ')[0]}! Chat history has been reset. How can I help you today?`,
      },
    ]);
  };

  // Sync with document element for Tailwind dark class
  const theme: 'light' | 'dark' = db.settings.darkMode ? 'dark' : 'light';

  useEffect(() => {
    const root = document.documentElement;
    if (db.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [db.settings.darkMode]);

  // Toast dispatchers
  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { ...toast, id };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Helper to commit updates to the single-node database
  const commitDb = (updater: (prev: SingleNodeDatabase) => SingleNodeDatabase) => {
    setDb(prev => {
      const updated = updater(prev);
      saveDatabase(updated);
      return updated;
    });
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    commitDb(prev => ({
      ...prev,
      user: { ...prev.user, ...updates },
    }));
  };

  const updateSettings = (updates: Partial<AppSettings>) => {
    commitDb(prev => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  };

  const toggleTheme = () => {
    const nextDark = !db.settings.darkMode;
    updateSettings({ darkMode: nextDark });
    addToast({
      type: 'info',
      title: nextDark ? 'Dark Mode activated 🌙' : 'Light Mode activated ☀️',
    });
  };

  const toggleSaveResource = (id: string) => {
    const exists = db.savedResourceIds.includes(id);
    commitDb(prev => ({
      ...prev,
      savedResourceIds: exists
        ? prev.savedResourceIds.filter(item => item !== id)
        : [...prev.savedResourceIds, id],
    }));
    addToast({
      type: exists ? 'info' : 'success',
      title: exists ? 'Removed from saved resources' : 'Saved to your study resources',
    });
  };

  const toggleSaveOpportunity = (id: string) => {
    const exists = db.savedOpportunityIds.includes(id);
    commitDb(prev => ({
      ...prev,
      savedOpportunityIds: exists
        ? prev.savedOpportunityIds.filter(item => item !== id)
        : [...prev.savedOpportunityIds, id],
    }));
    addToast({
      type: exists ? 'info' : 'success',
      title: exists ? 'Removed from saved opportunities' : 'Opportunity saved to profile',
    });
  };

  const registerForEvent = (id: string) => {
    if (db.registeredEventIds.includes(id)) {
      addToast({ type: 'info', title: 'Already registered for this campus event' });
      return;
    }
    commitDb(prev => ({
      ...prev,
      registeredEventIds: [...prev.registeredEventIds, id],
    }));
    addToast({
      type: 'success',
      title: 'Event registration confirmed!',
      message: 'A digital pass ticket has been added to your profile.',
    });
  };

  const applyToClub = (id: string, notes?: string) => {
    if (db.appliedClubIds.includes(id)) {
      addToast({ type: 'info', title: 'Application already submitted for this club' });
      return;
    }
    commitDb(prev => ({
      ...prev,
      appliedClubIds: [...prev.appliedClubIds, id],
    }));
    addToast({
      type: 'success',
      title: 'Club application submitted!',
      message: 'The club lead will contact you via college email for interview timings.',
    });
  };

  const toggleReminder = (noticeId: string, title: string) => {
    const exists = db.reminders.includes(noticeId);
    commitDb(prev => ({
      ...prev,
      reminders: exists
        ? prev.reminders.filter(id => id !== noticeId)
        : [...prev.reminders, noticeId],
    }));
    addToast({
      type: exists ? 'info' : 'success',
      title: exists ? 'Reminder removed' : 'Reminder scheduled!',
      message: exists ? undefined : `You will be alerted before: ${title}`,
    });
  };

  const toggleTaskCompletion = (taskId: string) => {
    const exists = db.completedTaskIds.includes(taskId);
    commitDb(prev => ({
      ...prev,
      completedTaskIds: exists
        ? prev.completedTaskIds.filter(id => id !== taskId)
        : [...prev.completedTaskIds, taskId],
    }));
    addToast({
      type: 'success',
      title: exists ? 'Task marked incomplete' : 'Roadmap milestone achieved! 🎉',
    });
  };

  const addComplaint = (data: Omit<ProblemReport, 'id' | 'ticketNumber' | 'status' | 'submittedAt'>) => {
    const randomNum = Math.floor(1030 + Math.random() * 900);
    const ticketNumber = `#FH${randomNum}`;
    const newReport: ProblemReport = {
      ...data,
      id: `rep-${Date.now()}`,
      ticketNumber,
      status: 'Received',
      submittedAt: 'Just now',
    };
    commitDb(prev => ({
      ...prev,
      complaints: [newReport, ...prev.complaints],
    }));
    addToast({
      type: 'success',
      title: `Complaint registered ${ticketNumber}`,
      message: `Forwarded to ${data.assignedDepartment}. Track it under My Reports.`,
    });
    return ticketNumber;
  };

  const addLostFoundItem = (item: Omit<LostFoundItem, 'id' | 'status'>) => {
    const newItem: LostFoundItem = {
      ...item,
      id: `lf-${Date.now()}`,
      status: item.type === 'Lost' ? 'Searching' : 'At Security Desk',
    };
    commitDb(prev => ({
      ...prev,
      lostFound: [newItem, ...prev.lostFound],
    }));
    addToast({
      type: 'success',
      title: `${item.type} item reported`,
      message: 'Notice is now live for all students and security desks.',
    });
  };

  const addProjectListing = (project: Omit<ProjectListing, 'id' | 'currentMembers' | 'status' | 'creatorName' | 'creatorDept'>) => {
    const newProject: ProjectListing = {
      ...project,
      id: `proj-${Date.now()}`,
      currentMembers: 1,
      creatorName: db.user.name,
      creatorDept: `${db.user.department} - ${db.user.year}`,
      status: 'Open',
    };
    commitDb(prev => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
    addToast({
      type: 'success',
      title: 'Project team listing published!',
      message: 'Batchmates can now discover your project and send join requests.',
    });
  };

  const markNotificationAsRead = (id: string) => {
    commitDb(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsAsRead = () => {
    commitDb(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => ({ ...n, read: true })),
    }));
    addToast({ type: 'info', title: 'All notifications marked as read' });
  };

  const resetAllData = () => {
    const fresh = resetDatabase();
    setDb(fresh);
    addToast({
      type: 'success',
      title: 'Database re-seeded to default',
      message: 'All records, roadmap milestones, and demo complaints have been restored.',
    });
  };

  const exportDatabaseJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(db, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `unimate_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast({
      type: 'success',
      title: 'Database exported',
      message: 'Full single-node database backup downloaded as JSON.',
    });
  };

  // Dismissible boxes helpers
  const dismissedBoxIds = db.dismissedBoxIds || [];

  const dismissBox = (id: string) => {
    if (!dismissedBoxIds.includes(id)) {
      commitDb(prev => ({
        ...prev,
        dismissedBoxIds: [...(prev.dismissedBoxIds || []), id],
      }));
      addToast({
        type: 'info',
        title: 'Widget dismissed',
        message: 'You can restore dismissed widgets from the page footer or Settings anytime.',
      });
    }
  };

  const restoreDismissedBoxes = () => {
    commitDb(prev => ({
      ...prev,
      dismissedBoxIds: [],
    }));
    addToast({
      type: 'success',
      title: 'All dismissed widgets restored',
    });
  };

  const isBoxDismissed = (id: string) => dismissedBoxIds.includes(id);

  return (
    <AppContext.Provider
      value={{
        db,
        user: db.user,
        updateUser,
        settings: db.settings,
        updateSettings,
        theme,
        toggleTheme,
        savedResourceIds: db.savedResourceIds,
        toggleSaveResource,
        savedOpportunityIds: db.savedOpportunityIds,
        toggleSaveOpportunity,
        registeredEventIds: db.registeredEventIds,
        registerForEvent,
        appliedClubIds: db.appliedClubIds,
        applyToClub,
        reminders: db.reminders,
        toggleReminder,
        completedTaskIds: db.completedTaskIds,
        toggleTaskCompletion,
        complaints: db.complaints,
        addComplaint,
        lostFoundList: db.lostFound,
        addLostFoundItem,
        projectListings: db.projects,
        addProjectListing,
        notifications: db.notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        activeModal,
        setActiveModal,
        toasts,
        addToast,
        removeToast,
        resetAllData,
        exportDatabaseJSON,
        chatMessages,
        setChatMessages,
        addChatMessage,
        resetChatMessages,
        dismissedBoxIds,
        dismissBox,
        restoreDismissedBoxes,
        isBoxDismissed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
