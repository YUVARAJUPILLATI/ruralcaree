import React, { useState } from 'react';
import {
  HeartPulse,
  Languages,
  Accessibility,
  Bell,
  User,
  Shield,
  Stethoscope,
  Menu,
  X,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Sun,
  Moon,
  Sparkles,
  Check,
  ChevronDown,
  LayoutGrid,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { MOCK_USERS, MOCK_PROFESSIONALS } from '../data/mockData';

export const Navbar: React.FC = () => {
  const {
    user,
    role,
    language,
    accessibility,
    notifications,
    activeTab,
    setUser,
    setRole,
    setLanguage,
    setAccessibility,
    setActiveTab,
    setEmergencyModalOpen,
    markNotificationRead,
    clearNotifications,
    t,
  } = useApp();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [accessMenuOpen, setAccessMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read);

  const navLinks = [
    { id: 'dashboard', label: t('dashboard') },
    { id: 'ai_assistant', label: t('aiAssistant') },
    { id: 'facility_locator', label: t('findHealthcare') },
    { id: 'appointments', label: t('appointments') },
    { id: 'medicines', label: t('medicineReminders') },
    { id: 'health_records', label: t('healthRecords') },
    { id: 'health_library', label: t('healthInfo') },
  ];

  const handleRoleChange = (newRole: 'patient' | 'professional' | 'admin') => {
    setRole(newRole);
    if (newRole === 'patient') {
      setUser(MOCK_USERS[0]);
    }
    setUserMenuOpen(false);
  };

  const handleTextSizeCycle = () => {
    const sizes: ('sm' | 'base' | 'lg' | 'xl')[] = ['sm', 'base', 'lg', 'xl'];
    const currentIndex = sizes.indexOf(accessibility.textSize);
    const nextSize = sizes[(currentIndex + 1) % sizes.length];
    setAccessibility({ textSize: nextSize });
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab(role === 'professional' ? 'professional_portal' : role === 'admin' ? 'admin_portal' : 'dashboard')}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-health-500 to-health-700 text-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition">
                <HeartPulse className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                    Rural<span className="text-health-600">Care</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase font-bold bg-health-100 text-health-800 px-1.5 py-0.5 rounded">
                    Digital Health
                  </span>
                </div>
                <span className="text-[11px] text-slate-600 font-medium block -mt-1 hidden sm:block">
                  Rural Healthcare Accessibility Assistant
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {role === 'patient' &&
              navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition ${
                    activeTab === link.id
                      ? 'bg-health-50 text-health-700 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}

            {role === 'professional' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('professional_portal')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
                    activeTab === 'professional_portal'
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Stethoscope className="w-4 h-4" />
                  Doctor Triage Queue
                </button>
                <button
                  onClick={() => setActiveTab('facility_locator')}
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Facility Map
                </button>
              </div>
            )}

            {role === 'admin' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('admin_portal')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold transition flex items-center gap-2 ${
                    activeTab === 'admin_portal'
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Admin Dashboard & Analytics
                </button>
              </div>
            )}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Simple Mode Toggle */}
            <button
              onClick={() => setAccessibility({ simpleMode: !accessibility.simpleMode })}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                accessibility.simpleMode
                  ? 'bg-amber-500 text-white border-amber-600 shadow'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title="Toggle Large Simple Mode for elderly / low literacy"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{accessibility.simpleMode ? t('exitSimpleMode') : t('simpleMode')}</span>
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLangMenuOpen(!langMenuOpen);
                  setAccessMenuOpen(false);
                  setNotifMenuOpen(false);
                  setUserMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs sm:text-sm transition border border-slate-200"
                aria-label="Select Language"
              >
                <Languages className="w-4 h-4 text-health-600" />
                <span className="font-bold">
                  {SUPPORTED_LANGUAGES.find((l) => l.code === language)?.nativeName.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                  <div className="px-3 py-1 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Select Your Language (భాష)
                  </div>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between transition ${
                        language === lang.code
                          ? 'bg-health-50 text-health-800 font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <span className="font-semibold">{lang.nativeName}</span>
                        <span className="text-xs text-slate-600 ml-2">({lang.name})</span>
                      </div>
                      {language === lang.code && <Check className="w-4 h-4 text-health-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Accessibility Settings Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setAccessMenuOpen(!accessMenuOpen);
                  setLangMenuOpen(false);
                  setNotifMenuOpen(false);
                  setUserMenuOpen(false);
                }}
                className={`p-2 rounded-xl border transition ${
                  accessibility.highContrast || accessibility.textSize !== 'base'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title="Accessibility Settings (Font size, Contrast, Mode)"
              >
                <Accessibility className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
              </button>

              {accessMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50 space-y-3 animate-fade-in">
                  <div className="font-bold text-slate-900 text-sm border-b pb-2 flex items-center justify-between">
                    <span>Accessibility Settings</span>
                    <span className="text-xs text-slate-600 font-normal">Elderly & Low-Vision</span>
                  </div>

                  {/* Font Sizing */}
                  <div>
                    <label className="text-xs font-bold text-slate-600 uppercase block mb-1">
                      Text Size: <span className="text-health-700 uppercase">{accessibility.textSize}</span>
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['sm', 'base', 'lg', 'xl'] as const).map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setAccessibility({ textSize: sz })}
                          className={`py-1 rounded-lg text-xs font-bold transition border ${
                            accessibility.textSize === sz
                              ? 'bg-health-600 text-white border-health-700'
                              : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                          }`}
                        >
                          {sz === 'sm' ? 'A-' : sz === 'base' ? 'A' : sz === 'lg' ? 'A+' : 'A++'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* High Contrast */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-slate-700">High Contrast Mode</span>
                    <button
                      onClick={() => setAccessibility({ highContrast: !accessibility.highContrast })}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        accessibility.highContrast ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {accessibility.highContrast ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Low Bandwidth 2G Mode */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-slate-700">Low-Bandwidth (2G) Mode</span>
                    <button
                      onClick={() => setAccessibility({ lowBandwidthMode: !accessibility.lowBandwidthMode })}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        accessibility.lowBandwidthMode ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {accessibility.lowBandwidthMode ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Voice Auto-Readout */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-slate-700">Voice Audio Readout</span>
                    <button
                      onClick={() => setAccessibility({ voiceAutoReadout: !accessibility.voiceAutoReadout })}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                        accessibility.voiceAutoReadout ? 'bg-health-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {accessibility.voiceAutoReadout ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifMenuOpen(!notifMenuOpen);
                  setLangMenuOpen(false);
                  setAccessMenuOpen(false);
                  setUserMenuOpen(false);
                }}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition relative"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-emergency-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {notifMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 py-3 z-50 animate-fade-in">
                  <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Notifications</span>
                    {unreadNotifs.length > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-slate-600 hover:text-slate-900"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-600">No notifications yet.</div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            markNotificationRead(notif.id);
                            if (notif.actionLink) setActiveTab(notif.actionLink);
                            setNotifMenuOpen(false);
                          }}
                          className={`p-3 text-left hover:bg-slate-50 transition cursor-pointer ${
                            !notif.read ? 'bg-health-50/60 font-semibold' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                            <span className="font-bold text-health-800 uppercase text-[10px]">
                              {notif.category}
                            </span>
                            <span>{notif.createdAt}</span>
                          </div>
                          <p className="text-xs font-bold text-slate-900">{notif.title}</p>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Role & Profile Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserMenuOpen(!userMenuOpen);
                  setLangMenuOpen(false);
                  setAccessMenuOpen(false);
                  setNotifMenuOpen(false);
                }}
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 transition"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-health-600 text-white flex items-center justify-center font-bold text-xs">
                  {role === 'patient' ? 'RG' : role === 'professional' ? 'Dr' : 'AD'}
                </div>
                <div className="text-left hidden md:block">
                  <div className="text-xs font-bold text-slate-900 leading-tight">
                    {role === 'patient' ? user?.name || 'Ramesh Goud' : role === 'professional' ? 'Dr. Anita Sharma' : 'District Admin'}
                  </div>
                  <div className="text-[10px] text-slate-600 capitalize">{role}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 opacity-60 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <div className="text-xs text-slate-600">Active Profile:</div>
                    <div className="text-sm font-bold text-slate-900">
                      {role === 'patient' ? user?.name : role === 'professional' ? 'Dr. Anita Sharma' : 'Health Administrator'}
                    </div>
                    <div className="text-xs text-health-700 font-medium capitalize">Role: {role}</div>
                  </div>

                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Switch Role Demo Mode:
                  </div>

                  <button
                    onClick={() => handleRoleChange('patient')}
                    className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2.5 ${
                      role === 'patient' ? 'bg-health-50 text-health-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <User className="w-4 h-4 text-emerald-600" />
                    <span>Rural Citizen (Ramesh Goud)</span>
                  </button>

                  <button
                    onClick={() => handleRoleChange('professional')}
                    className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2.5 ${
                      role === 'professional' ? 'bg-health-50 text-health-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Stethoscope className="w-4 h-4 text-blue-600" />
                    <span>Doctor / ASHA (Dr. Anita Sharma)</span>
                  </button>

                  <button
                    onClick={() => handleRoleChange('admin')}
                    className={`w-full text-left px-4 py-2 text-xs flex items-center gap-2.5 ${
                      role === 'admin' ? 'bg-health-50 text-health-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-purple-600" />
                    <span>Admin Dashboard (District Officer)</span>
                  </button>

                  <div className="border-t border-slate-100 mt-2 pt-2 px-2">
                    <button
                      onClick={() => {
                        setActiveTab('settings');
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 rounded-lg"
                    >
                      Profile & Privacy Settings
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Red High-Visibility Emergency SOS Button */}
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="bg-emergency-600 hover:bg-emergency-700 active:bg-emergency-800 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-black flex items-center gap-1.5 shadow-md hover:shadow-lg transition emergency-pulse"
              title="Instant 108 Ambulance Call & Family Emergency SOS"
            >
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden sm:inline">{t('emergencyHelp')}</span>
              <span className="sm:hidden">108 SOS</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700"
              aria-label="Open mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 py-3 space-y-1 animate-fade-in">
            {role === 'patient' &&
              navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                    activeTab === link.id
                      ? 'bg-health-50 text-health-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}

            {role === 'professional' && (
              <button
                onClick={() => {
                  setActiveTab('professional_portal');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-emerald-50 text-emerald-800"
              >
                🩺 Doctor Triage & Appointments
              </button>
            )}

            {role === 'admin' && (
              <button
                onClick={() => {
                  setActiveTab('admin_portal');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold bg-indigo-50 text-indigo-800"
              >
                🛡️ Admin Dashboard & Analytics
              </button>
            )}

            <button
              onClick={() => {
                setAccessibility({ simpleMode: !accessibility.simpleMode });
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-amber-800 bg-amber-50"
            >
              {accessibility.simpleMode ? 'Exit Simple Mode' : 'Switch to Simple Big-Tile Mode'}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
