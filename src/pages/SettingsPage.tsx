import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Phone,
  Lock,
  Accessibility,
  Languages,
  ShieldCheck,
  Plus,
  Trash2,
  CheckCircle2,
  Volume2,
  Wifi,
  Eye,
  Sliders,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { LanguageCode } from '../types';

export const SettingsPage: React.FC = () => {
  const {
    user,
    setUser,
    language,
    setLanguage,
    accessibility,
    setAccessibility,
    t,
  } = useApp();

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [name, setName] = useState(user?.name || 'Ramesh Goud');
  const [village, setVillage] = useState(user?.village || 'Narsampet');
  const [district, setDistrict] = useState(user?.district || 'Warangal');
  const [phone, setPhone] = useState(user?.phone || '+91 98480 12345');

  // Emergency contacts state
  const [contacts, setContacts] = useState(user?.emergencyContacts || []);
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactRel, setNewContactRel] = useState('');

  // Privacy toggles
  const [shareRecordsWithDoctor, setShareRecordsWithDoctor] = useState(true);
  const [allowGpsLocation, setAllowGpsLocation] = useState(true);
  const [offlineSyncEnabled, setOfflineSyncEnabled] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({
        ...user,
        name,
        village,
        district,
        phone,
        emergencyContacts: contacts,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    }
  };

  const handleAddContact = () => {
    if (!newContactName.trim() || !newContactPhone.trim()) return;
    const newC = {
      id: `ec-${Date.now()}`,
      name: newContactName,
      relationship: newContactRel || 'Family',
      phone: newContactPhone,
      isPrimary: contacts.length === 0,
    };
    const updated = [...contacts, newC];
    setContacts(updated);
    if (user) setUser({ ...user, emergencyContacts: updated });
    setNewContactName('');
    setNewContactPhone('');
    setNewContactRel('');
  };

  const handleDeleteContact = (id: string) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated);
    if (user) setUser({ ...user, emergencyContacts: updated });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <SettingsIcon className="w-8 h-8 text-slate-700" />
            {t('settings')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Personal profile, accessibility modes, emergency contacts, and privacy preferences.
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Settings updated and saved successfully!
        </div>
      )}

      {/* 1. Accessibility Settings Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b pb-3">
          <Accessibility className="w-5 h-5 text-health-600" />
          <span>Accessibility & Visual Modes</span>
        </h2>

        <div className="space-y-4 text-xs">
          {/* Text Sizing */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 text-sm block">Font & Text Size Scaling</span>
              <span className="text-slate-600">Adjust readability for low-vision or elderly users</span>
            </div>
            <div className="flex gap-2">
              {(['sm', 'base', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setAccessibility({ textSize: sz })}
                  className={`px-3 py-1.5 rounded-xl font-bold transition border ${
                    accessibility.textSize === sz
                      ? 'bg-health-600 text-white border-health-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {sz === 'sm' ? 'A- Small' : sz === 'base' ? 'A Normal' : sz === 'lg' ? 'A+ Large' : 'A++ Huge'}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Mode Toggle */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 text-sm block">Simple 6-Tile Mode</span>
              <span className="text-slate-600">Simplified large pictorial buttons for low-literacy navigation</span>
            </div>
            <button
              onClick={() => setAccessibility({ simpleMode: !accessibility.simpleMode })}
              className={`px-4 py-1.5 rounded-xl font-bold transition ${
                accessibility.simpleMode ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {accessibility.simpleMode ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          {/* High Contrast Mode */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 text-sm block">High Contrast Theme</span>
              <span className="text-slate-600">Maximum visibility black-and-white high contrast theme</span>
            </div>
            <button
              onClick={() => setAccessibility({ highContrast: !accessibility.highContrast })}
              className={`px-4 py-1.5 rounded-xl font-bold transition ${
                accessibility.highContrast ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {accessibility.highContrast ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Low Bandwidth 2G Mode */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 text-sm block">Low-Bandwidth 2G Network Mode</span>
              <span className="text-slate-600">Optimizes pages and compresses network payload for rural areas</span>
            </div>
            <button
              onClick={() => setAccessibility({ lowBandwidthMode: !accessibility.lowBandwidthMode })}
              className={`px-4 py-1.5 rounded-xl font-bold transition ${
                accessibility.lowBandwidthMode ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {accessibility.lowBandwidthMode ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Voice Auto Readout */}
          <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 text-sm block">Voice Audio Readout (TTS)</span>
              <span className="text-slate-600">Automatically speak assistant responses aloud in your language</span>
            </div>
            <button
              onClick={() => setAccessibility({ voiceAutoReadout: !accessibility.voiceAutoReadout })}
              className={`px-4 py-1.5 rounded-xl font-bold transition ${
                accessibility.voiceAutoReadout ? 'bg-health-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {accessibility.voiceAutoReadout ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Profile Information Section */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b pb-3">
          <User className="w-5 h-5 text-health-600" />
          <span>Personal Information</span>
        </h2>

        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Mobile Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Village / Mandal</label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">District</label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Preferred Language (భాష)</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-semibold"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-health-600 hover:bg-health-700 text-white rounded-xl font-bold shadow"
          >
            Save Profile Changes
          </button>
        </form>
      </div>

      {/* 3. Emergency Contacts Manager */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b pb-3">
          <Phone className="w-5 h-5 text-red-600" />
          <span>Emergency Contacts (Family & ASHA Workers)</span>
        </h2>

        <div className="space-y-3">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{contact.name}</span>
                  {contact.isPrimary && (
                    <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded-full font-bold">
                      Primary SOS Contact
                    </span>
                  )}
                </div>
                <div className="text-slate-600 mt-0.5">
                  {contact.relationship} • 📞 {contact.phone}
                </div>
              </div>

              <button
                onClick={() => handleDeleteContact(contact.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Add Contact Row */}
          <div className="pt-2 border-t space-y-2">
            <span className="text-xs font-bold text-slate-700 block">Add New Contact:</span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
              <input
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="Name"
                className="p-2 border rounded-xl"
              />
              <input
                type="text"
                value={newContactRel}
                onChange={(e) => setNewContactRel(e.target.value)}
                placeholder="Relationship"
                className="p-2 border rounded-xl"
              />
              <input
                type="tel"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                placeholder="Phone (+91...)"
                className="p-2 border rounded-xl"
              />
              <button
                onClick={handleAddContact}
                className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold py-2 shadow"
              >
                Add Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Privacy & Consent Controls */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b pb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Privacy & Healthcare Consent</span>
        </h2>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 block">Authorize Doctor Review</span>
              <span className="text-slate-600">Allow certified medical officers at your local PHC/CHC to view uploaded test slips</span>
            </div>
            <input
              type="checkbox"
              checked={shareRecordsWithDoctor}
              onChange={(e) => setShareRecordsWithDoctor(e.target.checked)}
              className="w-5 h-5 accent-health-600 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-2xl">
            <div>
              <span className="font-bold text-slate-800 block">Allow Location Access for 108 Emergency</span>
              <span className="text-slate-600">Uses GPS coordinates solely for nearby facility directions and emergency dispatches</span>
            </div>
            <input
              type="checkbox"
              checked={allowGpsLocation}
              onChange={(e) => setAllowGpsLocation(e.target.checked)}
              className="w-5 h-5 accent-health-600 cursor-pointer"
            />
          </div>
        </div>

        <p className="text-[11px] text-slate-600 italic">
          🔒 Your health information is strictly private and stored on your secure profile. RuralCare does not monetize or distribute patient records.
        </p>
      </div>
    </div>
  );
};
