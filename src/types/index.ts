export type LanguageCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml' | 'bn' | 'mr' | 'or';

export type UserRole = 'patient' | 'professional' | 'admin';

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  village: string;
  district: string;
  state: string;
  preferredLanguage: LanguageCode;
  bloodGroup?: string;
  emergencyContacts: EmergencyContact[];
  allergies?: string[];
  chronicConditions?: string[];
  avatarUrl?: string;
  createdAt: string;
}

export interface HealthcareFacility {
  id: string;
  name: string;
  type: 'Hospital' | 'Primary Health Centre' | 'Community Health Centre' | 'Clinic' | 'Pharmacy' | 'Ambulance' | 'Diagnostic Centre';
  address: string;
  village: string;
  district: string;
  latitude: number;
  longitude: number;
  phone: string;
  emergencyPhone: string;
  openingHours: string;
  isOpen24x7: boolean;
  services: string[];
  doctorInCharge?: string;
  availableBeds?: number;
  rating?: number;
  distanceKm?: number;
}

export interface Professional {
  id: string;
  name: string;
  title: string;
  specialization: string;
  facilityId: string;
  facilityName: string;
  phone: string;
  email: string;
  languages: string[];
  verified: boolean;
  qualification: string;
  experienceYears: number;
  availableDays: string[];
  avatarUrl?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  facilityId: string;
  facilityName: string;
  professionalId?: string;
  professionalName?: string;
  department: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  type: 'In-person' | 'Teleconsultation' | 'Follow-up' | 'General consultation';
  reason: string;
  preferredLanguage: LanguageCode;
  status: 'Requested' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  doctorNotes?: string;
  createdAt: string;
}

export interface MedicineReminder {
  id: string;
  userId: string;
  medicineName: string;
  dosage: string; // e.g. "1 Tablet after food"
  frequency: 'Once Daily' | 'Twice Daily' | 'Thrice Daily' | 'As Needed';
  timeSlots: string[]; // e.g. ["09:00", "21:00"]
  timeOfDay: ('Morning' | 'Afternoon' | 'Evening' | 'Night')[];
  startDate: string;
  endDate: string;
  instructions: string;
  status: 'active' | 'completed' | 'paused';
  takenDates: { [date: string]: { [timeSlot: string]: 'taken' | 'skipped' | 'snoozed' } };
  createdAt: string;
}

export interface HealthRecord {
  id: string;
  userId: string;
  category: 'Allergy' | 'Vaccination' | 'Medical History' | 'Procedure' | 'Vitals' | 'Note';
  title: string;
  description: string;
  date: string;
  recordedBy?: string;
  createdAt: string;
}

export interface HealthDocument {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  category: 'Prescription' | 'Lab Report' | 'Discharge Summary' | 'Vaccination Certificate' | 'Other';
  uploadDate: string;
  doctorOrFacility?: string;
  fileUrl?: string;
  notes?: string;
}

export interface Escalation {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userVillage: string;
  userLanguage: LanguageCode;
  reason: string;
  symptomsSummary: string;
  priority: 'Normal' | 'Attention Required' | 'Urgent';
  assignedProfessionalId?: string;
  assignedProfessionalName?: string;
  status: 'Not escalated' | 'Requested' | 'Assigned' | 'Professional responded' | 'Closed';
  responseNotes?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  isEmergencyWarning?: boolean;
  suggestedAction?: 'find_facility' | 'call_emergency' | 'escalate' | 'book_appointment';
  language?: LanguageCode;
  audioSpoken?: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  category: 'medicine' | 'appointment' | 'escalation' | 'system' | 'emergency';
  read: boolean;
  createdAt: string;
  actionLink?: string;
}

export interface Article {
  id: string;
  title: { [key in LanguageCode]?: string };
  category: 'Common Illnesses' | 'Emergency & First Aid' | 'Maternal & Child' | 'Chronic Health' | 'Nutrition & Hygiene' | 'Elderly Care';
  summary: { [key in LanguageCode]?: string };
  explanation: { [key in LanguageCode]?: string };
  preventionTips: { [key in LanguageCode]?: string[] };
  whenToSeekDoctor: { [key in LanguageCode]?: string[] };
  emergencyWarnings: { [key in LanguageCode]?: string[] };
  readTime: string;
  imageUrl?: string;
}

export interface AccessibilitySettings {
  textSize: 'sm' | 'base' | 'lg' | 'xl';
  highContrast: boolean;
  simpleMode: boolean;
  reduceAnimations: boolean;
  voiceAutoReadout: boolean;
  lowBandwidthMode: boolean;
}
