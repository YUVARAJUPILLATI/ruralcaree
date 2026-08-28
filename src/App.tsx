import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { OfflineBanner } from './components/OfflineBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EmergencyModal } from './components/EmergencyModal';
import { SimpleModeGrid } from './components/SimpleModeGrid';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { FacilityLocatorPage } from './pages/FacilityLocatorPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { MedicineReminderPage } from './pages/MedicineReminderPage';
import { HealthRecordsPage } from './pages/HealthRecordsPage';
import { HealthLibraryPage } from './pages/HealthLibraryPage';
import { ProfessionalPortalPage } from './pages/ProfessionalPortalPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { AuthModal } from './pages/AuthModal';
import { ArrowLeft } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab, accessibility, role } = useApp();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const openAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const renderActiveView = () => {
    // If simple mode is explicitly active and role is patient, show simple 6-tile grid when in dashboard
    if (accessibility.simpleMode && role === 'patient' && activeTab === 'dashboard') {
      return <SimpleModeGrid />;
    }

    switch (activeTab) {
      case 'landing':
        return <LandingPage onOpenAuth={openAuth} />;
      case 'dashboard':
        return <DashboardPage />;
      case 'ai_assistant':
        return <AIAssistantPage />;
      case 'facility_locator':
        return <FacilityLocatorPage />;
      case 'appointments':
        return <AppointmentPage />;
      case 'medicines':
        return <MedicineReminderPage />;
      case 'health_records':
        return <HealthRecordsPage />;
      case 'health_library':
        return <HealthLibraryPage />;
      case 'professional_portal':
        return <ProfessionalPortalPage />;
      case 'admin_portal':
        return <AdminDashboardPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans transition-colors duration-200">
      {/* Top Banners */}
      <OfflineBanner />
      <DisclaimerBanner />

      {/* Global Navigation */}
      <Navbar />

      {/* Back button when inside subviews in Simple Mode */}
      {accessibility.simpleMode && activeTab !== 'dashboard' && (
        <div className="max-w-6xl mx-auto px-4 pt-4 w-full">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-2xl font-black text-sm shadow-md transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>← Back to Simple Menu (మునుపటి మెను)</span>
          </button>
        </div>
      )}

      {/* Page Content */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Modals */}
      <EmergencyModal />
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
