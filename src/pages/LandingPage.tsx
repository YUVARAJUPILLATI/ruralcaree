import React from 'react';
import {
  HeartPulse,
  Mic,
  MapPin,
  Calendar,
  Pill,
  FileText,
  AlertTriangle,
  Stethoscope,
  Globe,
  Wifi,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Activity,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface LandingPageProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth }) => {
  const { setActiveTab, setEmergencyModalOpen, setAccessibility, t } = useApp();

  const features = [
    {
      title: 'AI Health Assistant',
      desc: 'Get simple, understandable health information and preventive guidance in your local language.',
      icon: Sparkles,
      color: 'bg-emerald-500 text-white',
      tab: 'ai_assistant',
    },
    {
      title: 'Nearby Healthcare Locator',
      desc: 'Find Primary Health Centres (PHC), CHCs, hospitals, 24x7 pharmacies, and ambulance hubs on an interactive map.',
      icon: MapPin,
      color: 'bg-teal-500 text-white',
      tab: 'facility_locator',
    },
    {
      title: 'Appointment Management',
      desc: 'Request and manage appointments for in-person checkups or teleconsultations with rural medical officers.',
      icon: Calendar,
      color: 'bg-blue-500 text-white',
      tab: 'appointments',
    },
    {
      title: 'Medicine Reminders',
      desc: 'Never miss a scheduled dose with audio reminders for morning, afternoon, and night medicines.',
      icon: Pill,
      color: 'bg-amber-500 text-white',
      tab: 'medicines',
    },
    {
      title: 'Health Records Vault',
      desc: 'Securely organize prescriptions, test reports, vaccination cards, and allergies in one place.',
      icon: FileText,
      color: 'bg-indigo-500 text-white',
      tab: 'health_records',
    },
    {
      title: 'Voice-First Assistance',
      desc: 'Speak naturally in Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Odia, or English.',
      icon: Mic,
      color: 'bg-purple-500 text-white',
      tab: 'ai_assistant',
    },
    {
      title: '1-Touch Emergency Support',
      desc: 'Instant 108 Ambulance dialer, GPS location broadcast to family, and step-by-step first-aid guides.',
      icon: AlertTriangle,
      color: 'bg-red-500 text-white',
      tab: 'emergency',
    },
    {
      title: 'Professional Escalation',
      desc: 'Seamlessly escalate concerning symptoms to verified healthcare professionals and ASHA supervisors.',
      icon: Stethoscope,
      color: 'bg-cyan-600 text-white',
      tab: 'professional_portal',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Create Your Profile',
      desc: 'Enter your name, village, preferred language, and emergency contacts in under a minute.',
    },
    {
      step: '02',
      title: 'Ask the RuralCare Assistant',
      desc: 'Speak or type your general health questions for easy-to-understand preventive wellness advice.',
    },
    {
      step: '03',
      title: 'Find Healthcare Resources',
      desc: 'Explore nearby Primary Health Centres, government CHCs, and 24x7 pharmacies with phone numbers.',
    },
    {
      step: '04',
      title: 'Manage Reminders & Records',
      desc: 'Track daily medicines, schedule doctor appointments, and store medical slips safely.',
    },
    {
      step: '05',
      title: 'Get Professional Triage',
      desc: 'When symptoms are concerning, get escalated to healthcare professionals and emergency services.',
    },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-health-50/80 via-white to-slate-50 pt-12 pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-health-100/80 text-health-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-health-200 shadow-sm">
                <HeartPulse className="w-4 h-4 text-health-600 animate-pulse" />
                <span>Non-Diagnostic Digital Health Assistant for Rural Communities</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                Healthcare Assistance, <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-health-600 to-emerald-600">
                  Wherever You Are
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
                {t('subtagline')}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="px-6 py-3.5 bg-health-600 hover:bg-health-700 active:bg-health-800 text-white rounded-2xl font-black text-base shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span>{t('getStarted')}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setActiveTab('facility_locator')}
                  className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-300 hover:border-slate-400 rounded-2xl font-bold text-base shadow-sm transition flex items-center gap-2"
                >
                  <MapPin className="w-5 h-5 text-health-600" />
                  <span>{t('findHealthcare')}</span>
                </button>

                <button
                  onClick={() => setEmergencyModalOpen(true)}
                  className="px-6 py-3.5 bg-emergency-600 hover:bg-emergency-700 text-white rounded-2xl font-black text-base shadow-md hover:shadow-lg transition flex items-center gap-2 emergency-pulse"
                >
                  <PhoneCall className="w-5 h-5" />
                  <span>{t('emergencyHelp')}</span>
                </button>
              </div>

              {/* Trust & Safety Highlights */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600 font-semibold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Free & Open Access
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 9 Regional Languages
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 2G Low-Bandwidth Mode
                </span>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-200/80 space-y-5 relative z-10">
                <div className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-health-600 text-white flex items-center justify-center font-bold">
                      <Mic className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">RuralCare Assistant</div>
                      <div className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        Voice Ready • తెలుగు, हिन्दी, English
                      </div>
                    </div>
                  </div>
                  <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-bold">
                    Safety Verified
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="bg-slate-100 p-3.5 rounded-2xl rounded-tl-sm text-slate-800 font-medium">
                    🗣️ "What should I do if I have a fever after farm work?"
                  </div>
                  <div className="bg-health-50 p-4 rounded-2xl rounded-tr-sm text-health-950 border border-health-200/80 space-y-2">
                    <p className="font-semibold">
                      🩺 Stay hydrated with boiled water & ORS. Rest in shade. If fever persists over 3 days, visit Narsampet CHC (2.1 km).
                    </p>
                    <div className="text-[11px] text-health-700 pt-1 border-t border-health-200">
                      ℹ️ Non-diagnostic advice. Always consult certified medical officers.
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab('ai_assistant')}
                    className="p-3 bg-health-600 hover:bg-health-700 text-white rounded-xl text-xs font-bold text-center transition"
                  >
                    Try Voice Assistant
                  </button>
                  <button
                    onClick={() => setAccessibility({ simpleMode: true })}
                    className="p-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold text-center transition"
                  >
                    Simple Mode (Big Tiles)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built For Rural Communities Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-health-700 mb-2">
            Tailored For Ground Realities
          </h2>
          <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Built for Rural Communities
          </h3>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Designed specifically for areas with low internet bandwidth, elderly citizens, and multi-lingual households.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <Wifi className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">2G & Low-Bandwidth Friendly</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lightweight pages, optimized static resources, and automatic caching ensure smooth functioning even on slow rural mobile networks.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
              <Mic className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Voice-First For Low Literacy</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Users can simply speak their symptoms in their native tongue and listen to spoken audio advice without needing to type.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">9 Indian Languages</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Complete support for Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Odia, and English.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Simple 6-Tile Mode</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Elderly-friendly interface featuring six oversized pictorial buttons for effortless navigation with zero confusion.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Strict Medical Safety Guardrails</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Zero automated diagnostic or drug claims. Automatic emergency detection redirects serious cases immediately to 108 and hospitals.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">ASHA & Doctor Integration</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dedicated portals for village ASHA coordinators and medical officers to review triage escalations and manage village checkups.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-health-700 mb-2">
            Comprehensive Digital Health Toolkit
          </h2>
          <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Everything Needed For Rural Wellness
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                onClick={() => {
                  if (f.tab === 'emergency') {
                    setEmergencyModalOpen(true);
                  } else {
                    setActiveTab(f.tab);
                  }
                }}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-health-400 shadow-sm hover:shadow-lg transition cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 shadow group-hover:scale-110 transition`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 group-hover:text-health-700 transition mb-2">
                    {f.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-health-700 group-hover:translate-x-1 transition">
                  <span>Explore Feature</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
              Simple 5-Step Process
            </h2>
            <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              How RuralCare Works
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 relative">
                <div className="text-3xl font-black text-emerald-400 mb-3">{s.step}</div>
                <h4 className="text-sm font-bold text-white mb-2">{s.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-health-700 via-health-600 to-emerald-700 text-white rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-6">
          <h3 className="text-2xl sm:text-4xl font-black tracking-tight">
            Start Accessing Better Healthcare Today
          </h3>
          <p className="text-sm sm:text-base text-health-100 max-w-xl mx-auto leading-relaxed">
            Free, voice-enabled, and designed for every village. Ask health questions, find your local PHC, and keep your family's health records safe.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-8 py-3.5 bg-white text-health-900 hover:bg-slate-100 rounded-2xl font-black text-sm sm:text-base shadow-lg transition"
            >
              Open RuralCare Dashboard
            </button>
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="px-8 py-3.5 bg-emergency-600 hover:bg-emergency-700 text-white rounded-2xl font-black text-sm sm:text-base shadow-lg transition"
            >
              Emergency Helpline (108)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
