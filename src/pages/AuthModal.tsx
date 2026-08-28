import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Phone,
  Mail,
  Lock,
  MapPin,
  Heart,
  Globe,
  CheckCircle,
  KeyRound,
  Shield,
  Stethoscope,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { MOCK_USERS, MOCK_PROFESSIONALS } from '../data/mockData';
import { LanguageCode } from '../types';
import { firebaseAuthService, isLiveFirebaseConfigured } from '../services/firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'login' }) => {
  const { setUser, setRole, setLanguage, setActiveTab } = useApp();
  const [mode, setMode] = useState<'login' | 'register' | 'otp'>(initialMode);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState<number>(35);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [village, setVillage] = useState('Narsampet');
  const [district, setDistrict] = useState('Warangal');
  const [preferredLang, setPreferredLang] = useState<LanguageCode>('te');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  
  // OTP State
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [authError, setAuthError] = useState('');

  if (!isOpen) return null;

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    
    const newUser = {
      id: `usr-${Date.now()}`,
      name: name || 'Demo Rural User',
      phone: phone || '+91 98480 00000',
      email: email || 'user@ruralcare.demo',
      role: 'patient' as const,
      age: age || 35,
      gender,
      village: village || 'Narsampet',
      district: district || 'Warangal',
      state: 'Telangana',
      preferredLanguage: preferredLang,
      bloodGroup: bloodGroup || 'O+',
      emergencyContacts: [
        {
          id: `ec-${Date.now()}`,
          name: emergencyContactName || 'Family Member',
          relationship: 'Emergency Contact',
          phone: emergencyContactPhone || '+91 98480 99887',
          isPrimary: true,
        },
      ],
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isLiveFirebaseConfigured && email && password) {
      const res = await firebaseAuthService.register(email, password, newUser);
      if (!res.success) {
        setAuthError(res.error || 'Registration failed');
        return;
      }
    }

    setUser(newUser);
    setLanguage(preferredLang);
    setRole('patient');
    setSuccessMsg('Account registered successfully! Welcome to RuralCare.');
    setTimeout(() => {
      onClose();
      setActiveTab('dashboard');
    }, 1200);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (isLiveFirebaseConfigured && email && password) {
      const res = await firebaseAuthService.login(email, password);
      if (!res.success) {
        setAuthError(res.error || 'Login failed');
        return;
      }
      if (res.user) {
        setUser(res.user);
      } else {
        setUser(MOCK_USERS[0]);
      }
    } else {
      setUser(MOCK_USERS[0]);
    }

    setRole('patient');
    setSuccessMsg('Logged in successfully!');
    setTimeout(() => {
      onClose();
      setActiveTab('dashboard');
    }, 800);
  };

  const handleQuickLogin = (roleType: 'patient' | 'professional' | 'admin') => {
    if (roleType === 'patient') {
      setUser(MOCK_USERS[0]);
      setRole('patient');
      setLanguage(MOCK_USERS[0].preferredLanguage);
      setActiveTab('dashboard');
    } else if (roleType === 'professional') {
      setUser({
        id: 'pro-1',
        name: 'Dr. Anita Sharma',
        phone: '+91 94401 55667',
        email: 'dr.anita@ruralcare.gov.in',
        role: 'professional',
        age: 42,
        gender: 'Female',
        village: 'Warangal Urban',
        district: 'Warangal',
        state: 'Telangana',
        preferredLanguage: 'te',
        emergencyContacts: [],
        createdAt: '2026-01-01',
      });
      setRole('professional');
      setActiveTab('professional_portal');
    } else {
      setUser({
        id: 'admin-1',
        name: 'District Health Officer',
        phone: '+91 94400 00001',
        email: 'admin@ruralcare.gov.in',
        role: 'admin',
        age: 48,
        gender: 'Male',
        village: 'Warangal District Office',
        district: 'Warangal',
        state: 'Telangana',
        preferredLanguage: 'en',
        emergencyContacts: [],
        createdAt: '2026-01-01',
      });
      setRole('admin');
      setActiveTab('admin_portal');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-health-600 to-emerald-600 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="text-xl sm:text-2xl font-black">
            {mode === 'login' && 'Log In to RuralCare'}
            {mode === 'register' && 'Create Rural Citizen Profile'}
            {mode === 'otp' && 'Instant OTP Login'}
          </h2>
          <p className="text-xs sm:text-sm text-white/90 mt-1">
            Access free healthcare information, appointments, and reminders.
          </p>

          {/* Quick Demo Switcher Tabs */}
          <div className="mt-4 pt-3 border-t border-white/20">
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/80 mb-2">
              ⚡ 1-Click Demo Quick Logins:
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('patient')}
                className="bg-white/20 hover:bg-white/30 text-white py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
              >
                <User className="w-3.5 h-3.5" />
                <span>Patient</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('professional')}
                className="bg-white/20 hover:bg-white/30 text-white py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Doctor</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="bg-white/20 hover:bg-white/30 text-white py-1.5 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              {successMsg}
            </div>
          )}

          {authError && (
            <div className="bg-red-50 border border-red-300 text-red-900 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
              <span>⚠️</span>
              {authError}
            </div>
          )}

          {/* Mode Switcher Buttons */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                mode === 'login' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              Password Login
            </button>
            <button
              type="button"
              onClick={() => setMode('otp')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                mode === 'otp' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                mode === 'register' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              New Register
            </button>
          </div>

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number or Email</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    defaultValue="+91 98480 12345"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                    placeholder="Enter mobile or email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    defaultValue="demo1234"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                    placeholder="Enter password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-health-600 hover:bg-health-700 text-white rounded-xl font-bold text-sm shadow-md transition"
              >
                Log In
              </button>
            </form>
          )}

          {/* OTP FORM */}
          {mode === 'otp' && (
            <div className="space-y-4 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Enter Mobile Number</label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    defaultValue="+91 98480 12345"
                    className="flex-1 px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                    placeholder="+91 98480 12345"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpSent(true)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition"
                  >
                    {otpSent ? 'Resend' : 'Send OTP'}
                  </button>
                </div>
              </div>

              {otpSent && (
                <div className="space-y-3 animate-fade-in">
                  <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl text-xs font-medium border border-emerald-200">
                    ✅ Demo OTP sent to your number: <span className="font-bold">4 2 8 9</span>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Enter 4-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="4289"
                      className="w-full text-center tracking-widest text-lg font-bold py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-health-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleLoginSubmit}
                    className="w-full py-3 bg-health-600 hover:bg-health-700 text-white rounded-xl font-bold text-sm shadow transition"
                  >
                    Verify & Log In
                  </button>
                </div>
              )}
            </div>
          )}

          {/* REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 pt-1">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Goud"
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98480 12345"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Preferred Language</label>
                  <select
                    value={preferredLang}
                    onChange={(e) => setPreferredLang(e.target.value as LanguageCode)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none bg-white"
                  >
                    {SUPPORTED_LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.nativeName} ({l.name})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    min={1}
                    max={120}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Blood Group</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none bg-white"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Village / Mandal *</label>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="e.g. Narsampet"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">District *</label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Warangal"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-t pt-3 space-y-2">
                <label className="text-xs font-bold text-slate-800 block">
                  Primary Emergency Contact (Family / Friend)
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    placeholder="Contact Name (e.g. Son)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={emergencyContactPhone}
                    onChange={(e) => setEmergencyContactPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-health-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition"
              >
                Complete Registration
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
