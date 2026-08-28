import React from 'react';
import { HeartPulse, PhoneCall, ShieldAlert, Heart, Lock, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setEmergencyModalOpen, setActiveTab, t } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand & Purpose */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-health-600 rounded-xl flex items-center justify-center text-white">
                <HeartPulse className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">
                Rural<span className="text-health-400">Care</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering rural communities with voice-enabled health assistance, interactive facility maps, appointment coordination, and safe escalation pathways.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Strictly Private & Non-Diagnostic</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('dashboard')} className="hover:text-white transition">
                  {t('dashboard')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai_assistant')} className="hover:text-white transition">
                  {t('aiAssistant')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('facility_locator')} className="hover:text-white transition">
                  {t('findHealthcare')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('appointments')} className="hover:text-white transition">
                  {t('appointments')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('medicines')} className="hover:text-white transition">
                  {t('medicineReminders')}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('health_library')} className="hover:text-white transition">
                  {t('healthInfo')}
                </button>
              </li>
            </ul>
          </div>

          {/* National Toll-Free Helplines */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              Emergency Toll-Free Lines
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center justify-between bg-slate-800/80 p-2 rounded-lg">
                <span className="text-slate-300">Ambulance Service</span>
                <span className="font-mono font-bold text-emerald-400">108</span>
              </li>
              <li className="flex items-center justify-between bg-slate-800/80 p-2 rounded-lg">
                <span className="text-slate-300">Pregnant Women & Infant (JSSK)</span>
                <span className="font-mono font-bold text-purple-400">102</span>
              </li>
              <li className="flex items-center justify-between bg-slate-800/80 p-2 rounded-lg">
                <span className="text-slate-300">National Emergency Support</span>
                <span className="font-mono font-bold text-amber-400">112</span>
              </li>
              <li className="flex items-center justify-between bg-slate-800/80 p-2 rounded-lg">
                <span className="text-slate-300">Tele-MANAS Mental Health</span>
                <span className="font-mono font-bold text-teal-400">14416</span>
              </li>
            </ul>
          </div>

          {/* Critical Disclaimer Card */}
          <div className="bg-amber-950/40 border border-amber-800/60 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              Medical Safety Note
            </div>
            <p className="text-[11px] text-amber-200/80 leading-relaxed">
              RuralCare does not provide medical diagnosis, prescribe drugs, or replace a registered medical practitioner. Always consult a certified healthcare professional for medical conditions.
            </p>
            <button
              onClick={() => setEmergencyModalOpen(true)}
              className="w-full mt-2 bg-emergency-600 hover:bg-emergency-700 text-white text-xs font-bold py-2 rounded-lg transition"
            >
              Open Emergency SOS
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} RuralCare. Dedicated to Rural & Remote Healthcare Accessibility.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> 9 Regional Languages
            </span>
            <span>•</span>
            <span>Low-Bandwidth Optimized</span>
            <span>•</span>
            <button onClick={() => setActiveTab('settings')} className="hover:text-slate-300 underline">
              Privacy Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
