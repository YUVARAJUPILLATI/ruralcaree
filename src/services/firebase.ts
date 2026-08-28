import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  getFirestore,
  Firestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  deleteDoc,
} from 'firebase/firestore';
import {
  User,
  Appointment,
  MedicineReminder,
  HealthRecord,
  HealthDocument,
  Escalation,
} from '../types';

// Firebase configuration from environment variables with fallback
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-api-key-ruralcare',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'ruralcare-demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'ruralcare-demo',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'ruralcare-demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1234567890:web:abcdef123456',
};

// Check if live Firebase credentials are provided
export const isLiveFirebaseConfigured = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'demo-api-key-ruralcare' &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn('Firebase initialized in offline/fallback mode:', error);
}

export { app, auth, db };

// Authentication Services
export const firebaseAuthService = {
  async register(email: string, pass: string, profile: User): Promise<{ success: boolean; error?: string; user?: User }> {
    if (!auth || !db || !isLiveFirebaseConfigured) {
      // In demo/fallback mode: simulate success
      return { success: true, user: profile };
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const uid = userCredential.user.uid;
      const userWithUid: User = { ...profile, id: uid };

      // Save user profile to Firestore
      await setDoc(doc(db, 'users', uid), userWithUid);

      return { success: true, user: userWithUid };
    } catch (err: any) {
      console.warn('Firebase Register Error:', err);
      return { success: false, error: err.message || 'Registration failed' };
    }
  },

  async login(email: string, pass: string): Promise<{ success: boolean; error?: string; user?: User }> {
    if (!auth || !db || !isLiveFirebaseConfigured) {
      return { success: true };
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const uid = userCredential.user.uid;

      // Fetch user profile from Firestore
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return { success: true, user: userDoc.data() as User };
      }
      return { success: true };
    } catch (err: any) {
      console.warn('Firebase Login Error:', err);
      return { success: false, error: err.message || 'Login failed' };
    }
  },

  async logout(): Promise<void> {
    if (auth && isLiveFirebaseConfigured) {
      try {
        await signOut(auth);
      } catch (err) {
        console.warn('Firebase Logout Error:', err);
      }
    }
  },

  onAuthStateChanged(callback: (user: FirebaseUser | null) => void) {
    if (auth && isLiveFirebaseConfigured) {
      return onAuthStateChanged(auth, callback);
    }
    return () => {};
  },
};

// Firestore Database Sync Services
export const firestoreService = {
  // Sync appointment to Firestore
  async saveAppointment(appointment: Appointment): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await setDoc(doc(db, 'appointments', appointment.id), appointment);
    } catch (err) {
      console.warn('Firestore Save Appointment Error:', err);
    }
  },

  // Sync medicine reminder to Firestore
  async saveMedicine(medicine: MedicineReminder): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await setDoc(doc(db, 'medicine_reminders', medicine.id), medicine);
    } catch (err) {
      console.warn('Firestore Save Medicine Error:', err);
    }
  },

  // Delete medicine from Firestore
  async deleteMedicine(medicineId: string): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await deleteDoc(doc(db, 'medicine_reminders', medicineId));
    } catch (err) {
      console.warn('Firestore Delete Medicine Error:', err);
    }
  },

  // Sync health record to Firestore
  async saveHealthRecord(record: HealthRecord): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await setDoc(doc(db, 'health_records', record.id), record);
    } catch (err) {
      console.warn('Firestore Save Health Record Error:', err);
    }
  },

  // Sync health document to Firestore
  async saveDocument(document: HealthDocument): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await setDoc(doc(db, 'health_documents', document.id), document);
    } catch (err) {
      console.warn('Firestore Save Document Error:', err);
    }
  },

  // Delete health document
  async deleteDocument(documentId: string): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await deleteDoc(doc(db, 'health_documents', documentId));
    } catch (err) {
      console.warn('Firestore Delete Document Error:', err);
    }
  },

  // Sync escalation to Firestore
  async saveEscalation(escalation: Escalation): Promise<void> {
    if (!db || !isLiveFirebaseConfigured) return;
    try {
      await setDoc(doc(db, 'escalations', escalation.id), escalation);
    } catch (err) {
      console.warn('Firestore Save Escalation Error:', err);
    }
  },

  // Fetch appointments for user
  async getUserAppointments(userId: string): Promise<Appointment[]> {
    if (!db || !isLiveFirebaseConfigured) return [];
    try {
      const q = query(collection(db, 'appointments'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      const results: Appointment[] = [];
      querySnapshot.forEach((d) => results.push(d.data() as Appointment));
      return results;
    } catch (err) {
      console.warn('Firestore Get Appointments Error:', err);
      return [];
    }
  },
};
