import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  LanguageCode,
  AccessibilitySettings,
  HealthcareFacility,
  Appointment,
  MedicineReminder,
  HealthRecord,
  HealthDocument,
  Escalation,
  NotificationItem,
} from '../types';
import {
  MOCK_USERS,
  MOCK_FACILITIES,
  MOCK_APPOINTMENTS,
  MOCK_MEDICINES,
  MOCK_HEALTH_RECORDS,
  MOCK_DOCUMENTS,
  MOCK_ESCALATIONS,
  MOCK_NOTIFICATIONS,
} from '../data/mockData';
import { TRANSLATIONS } from '../data/languages';
import confetti from 'canvas-confetti';
import { firestoreService, isLiveFirebaseConfigured } from '../services/firebase';

interface AppContextType {
  user: User | null;
  role: UserRole;
  language: LanguageCode;
  accessibility: AccessibilitySettings;
  facilities: HealthcareFacility[];
  appointments: Appointment[];
  medicines: MedicineReminder[];
  healthRecords: HealthRecord[];
  documents: HealthDocument[];
  escalations: Escalation[];
  notifications: NotificationItem[];
  activeTab: string;
  emergencyModalOpen: boolean;
  isOnline: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setRole: (role: UserRole) => void;
  setLanguage: (lang: LanguageCode) => void;
  setAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  setActiveTab: (tab: string) => void;
  setEmergencyModalOpen: (open: boolean) => void;
  setIsOnline: (online: boolean) => void;
  
  // App logic
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status'], notes?: string) => void;
  cancelAppointment: (id: string) => void;
  
  addMedicine: (med: Omit<MedicineReminder, 'id' | 'createdAt' | 'takenDates'>) => void;
  markMedicineDose: (id: string, timeSlot: string, status: 'taken' | 'skipped' | 'snoozed', dateStr?: string) => void;
  deleteMedicine: (id: string) => void;
  
  addHealthRecord: (record: Omit<HealthRecord, 'id' | 'createdAt'>) => void;
  uploadDocument: (doc: Omit<HealthDocument, 'id' | 'uploadDate'>) => void;
  deleteDocument: (id: string) => void;
  
  createEscalation: (reason: string, symptomsSummary: string, priority: Escalation['priority']) => void;
  updateEscalation: (id: string, status: Escalation['status'], responseNotes?: string) => void;
  
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'ruralcare_app_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try loading from localStorage or use pre-seeded demo data
  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read state from localStorage', e);
    }
    return null;
  };

  const initial = loadInitialState();

  const [user, setUserState] = useState<User | null>(initial?.user || MOCK_USERS[0]);
  const [role, setRoleState] = useState<UserRole>(initial?.role || 'patient');
  const [language, setLanguageState] = useState<LanguageCode>(initial?.language || 'te');
  const [accessibility, setAccessibilityState] = useState<AccessibilitySettings>(
    initial?.accessibility || {
      textSize: 'base',
      highContrast: false,
      simpleMode: false,
      reduceAnimations: false,
      voiceAutoReadout: true,
      lowBandwidthMode: false,
    }
  );

  const [facilities, setFacilities] = useState<HealthcareFacility[]>(initial?.facilities || MOCK_FACILITIES);
  const [appointments, setAppointments] = useState<Appointment[]>(initial?.appointments || MOCK_APPOINTMENTS);
  const [medicines, setMedicines] = useState<MedicineReminder[]>(initial?.medicines || MOCK_MEDICINES);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(initial?.healthRecords || MOCK_HEALTH_RECORDS);
  const [documents, setDocuments] = useState<HealthDocument[]>(initial?.documents || MOCK_DOCUMENTS);
  const [escalations, setEscalations] = useState<Escalation[]>(initial?.escalations || MOCK_ESCALATIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initial?.notifications || MOCK_NOTIFICATIONS);

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [emergencyModalOpen, setEmergencyModalOpen] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({
          user,
          role,
          language,
          accessibility,
          facilities,
          appointments,
          medicines,
          healthRecords,
          documents,
          escalations,
          notifications,
        })
      );
    } catch (e) {
      console.warn('Could not sync to localStorage', e);
    }
  }, [user, role, language, accessibility, facilities, appointments, medicines, healthRecords, documents, escalations, notifications]);

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Update HTML root classes for accessibility
  useEffect(() => {
    const root = document.documentElement;
    
    // Text size classes
    root.classList.remove('text-size-sm', 'text-size-base', 'text-size-lg', 'text-size-xl');
    root.classList.add(`text-size-${accessibility.textSize}`);

    // High contrast
    if (accessibility.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [accessibility]);

  // Translation helper
  const t = (key: string): string => {
    const currentDict = TRANSLATIONS[language] || TRANSLATIONS['en'];
    if (currentDict && currentDict[key]) {
      return currentDict[key];
    }
    const enDict = TRANSLATIONS['en'];
    return enDict[key] || key;
  };

  const setUser = (newUser: User | null) => {
    setUserState(newUser);
    if (newUser) {
      setLanguageState(newUser.preferredLanguage || 'en');
      setRoleState(newUser.role);
    }
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    if (newRole === 'professional') {
      setActiveTab('professional_portal');
    } else if (newRole === 'admin') {
      setActiveTab('admin_portal');
    } else {
      setActiveTab('dashboard');
    }
  };

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    if (user) {
      setUserState({ ...user, preferredLanguage: lang });
    }
  };

  const setAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibilityState((prev) => ({ ...prev, ...settings }));
  };

  // Appointment actions
  const addAppointment = (aptData: Omit<Appointment, 'id' | 'createdAt'>) => {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setAppointments((prev) => [newApt, ...prev]);
    firestoreService.saveAppointment(newApt);

    // Create confirmation notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: user?.id || 'usr-1',
      title: 'Appointment Requested',
      message: `Your appointment request at ${newApt.facilityName} for ${newApt.date} (${newApt.timeSlot}) has been sent for doctor confirmation.`,
      category: 'appointment',
      read: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actionLink: 'appointments',
    };

    setNotifications((prev) => [newNotif, ...prev]);
    
    // Confetti effect
    try {
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    } catch (_) {}
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status'], notes?: string) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === id) {
          const updated = { ...apt, status, doctorNotes: notes || apt.doctorNotes };
          firestoreService.saveAppointment(updated);
          return updated;
        }
        return apt;
      })
    );
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => {
        if (apt.id === id) {
          const updated: Appointment = { ...apt, status: 'Cancelled' };
          firestoreService.saveAppointment(updated);
          return updated;
        }
        return apt;
      })
    );
  };

  // Medicine actions
  const addMedicine = (medData: Omit<MedicineReminder, 'id' | 'createdAt' | 'takenDates'>) => {
    const newMed: MedicineReminder = {
      ...medData,
      id: `med-${Date.now()}`,
      takenDates: {},
      createdAt: new Date().toISOString().split('T')[0],
    };

    setMedicines((prev) => [newMed, ...prev]);
    firestoreService.saveMedicine(newMed);
  };

  const markMedicineDose = (
    id: string,
    timeSlot: string,
    status: 'taken' | 'skipped' | 'snoozed',
    dateStr: string = new Date().toISOString().split('T')[0]
  ) => {
    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id === id) {
          const currentDates = { ...(med.takenDates || {}) };
          const dateDoses = { ...(currentDates[dateStr] || {}) };
          dateDoses[timeSlot] = status;
          currentDates[dateStr] = dateDoses;
          const updated = { ...med, takenDates: currentDates };
          firestoreService.saveMedicine(updated);
          return updated;
        }
        return med;
      })
    );

    if (status === 'taken') {
      try {
        confetti({ particleCount: 30, spread: 45, origin: { y: 0.7 } });
      } catch (_) {}
    }
  };

  const deleteMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    firestoreService.deleteMedicine(id);
  };

  // Health record actions
  const addHealthRecord = (recData: Omit<HealthRecord, 'id' | 'createdAt'>) => {
    const newRec: HealthRecord = {
      ...recData,
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setHealthRecords((prev) => [newRec, ...prev]);
    firestoreService.saveHealthRecord(newRec);
  };

  const uploadDocument = (docData: Omit<HealthDocument, 'id' | 'uploadDate'>) => {
    const newDoc: HealthDocument = {
      ...docData,
      id: `doc-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
    };
    setDocuments((prev) => [newDoc, ...prev]);
    firestoreService.saveDocument(newDoc);
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    firestoreService.deleteDocument(id);
  };

  // Escalation actions
  const createEscalation = (
    reason: string,
    symptomsSummary: string,
    priority: Escalation['priority']
  ) => {
    const newEscalation: Escalation = {
      id: `esc-${Date.now()}`,
      userId: user?.id || 'usr-1',
      userName: user?.name || 'Ramesh Goud',
      userPhone: user?.phone || '+91 98480 12345',
      userVillage: `${user?.village || 'Narsampet'}, ${user?.district || 'Warangal'}`,
      userLanguage: language,
      reason,
      symptomsSummary,
      priority,
      status: 'Requested',
      createdAt: new Date().toLocaleString(),
    };

    setEscalations((prev) => [newEscalation, ...prev]);
    firestoreService.saveEscalation(newEscalation);

    // Create system notification
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: user?.id || 'usr-1',
      title: 'Triage Request Submitted',
      message: `Your health summary has been prioritized (${priority}) and shared with the on-duty medical officer.`,
      category: 'escalation',
      read: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const updateEscalation = (id: string, status: Escalation['status'], responseNotes?: string) => {
    setEscalations((prev) =>
      prev.map((esc) => {
        if (esc.id === id) {
          const updated = { ...esc, status, responseNotes: responseNotes || esc.responseNotes };
          firestoreService.saveEscalation(updated);
          return updated;
        }
        return esc;
      })
    );
  };

  // Notification actions
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        role,
        language,
        accessibility,
        facilities,
        appointments,
        medicines,
        healthRecords,
        documents,
        escalations,
        notifications,
        activeTab,
        emergencyModalOpen,
        isOnline,

        setUser,
        setRole,
        setLanguage,
        setAccessibility,
        setActiveTab,
        setEmergencyModalOpen,
        setIsOnline,

        addAppointment,
        updateAppointmentStatus,
        cancelAppointment,
        addMedicine,
        markMedicineDose,
        deleteMedicine,
        addHealthRecord,
        uploadDocument,
        deleteDocument,
        createEscalation,
        updateEscalation,
        markNotificationRead,
        clearNotifications,

        t,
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
