import React, { useState } from 'react';
import {
  X,
  PhoneCall,
  AlertTriangle,
  Send,
  MapPin,
  HeartPulse,
  Navigation,
  Flame,
  ShieldAlert,
  UserCheck,
  CheckCircle,
  Copy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmergencyModal: React.FC = () => {
  const { emergencyModalOpen, setEmergencyModalOpen, user, facilities, t } = useApp();
  const [copied, setCopied] = useState(false);
  const [callPromptNumber, setCallPromptNumber] = useState<string | null>(null);
  const [activeFirstAidTab, setActiveFirstAidTab] = useState<'snakebite' | 'cpr' | 'bleeding' | 'heatstroke'>('snakebite');

  if (!emergencyModalOpen) return null;

  const nearestHospital = facilities.find((f) => f.isOpen24x7) || facilities[0];
  const primaryContact = user?.emergencyContacts?.find((c) => c.isPrimary) || user?.emergencyContacts?.[0];

  const currentLocationText = `EMERGENCY ALERT: I need urgent medical assistance. My location: ${user?.village || 'Narsampet'}, ${user?.district || 'Warangal'}, Telangana (Lat: 17.9255, Lng: 79.8974). Please send help immediately.`;

  const handleCopyLocation = () => {
    navigator.clipboard.writeText(currentLocationText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSimulateCall = (phone: string, label: string) => {
    setCallPromptNumber(`${label} (${phone})`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border-4 border-emergency-600 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-emergency-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black tracking-tight uppercase">
                EMERGENCY MEDICAL ASSISTANCE
              </h2>
              <p className="text-xs md:text-sm text-white/90 font-medium">
                For life-threatening symptoms, call 108 immediately.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setCallPromptNumber(null);
              setEmergencyModalOpen(false);
            }}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
            aria-label="Close emergency modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Active Call Simulation Prompt */}
          {callPromptNumber && (
            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-xl p-4 flex items-center justify-between animate-bounce">
              <div className="flex items-center gap-3">
                <PhoneCall className="w-6 h-6 text-emerald-600 animate-pulse" />
                <div>
                  <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Connecting Call...</div>
                  <div className="text-base font-bold text-emerald-950">{callPromptNumber}</div>
                </div>
              </div>
              <button
                onClick={() => setCallPromptNumber(null)}
                className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-emerald-700"
              >
                End Call
              </button>
            </div>
          )}

          {/* Quick Dial Helplines Grid */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-emergency-600" />
              1-Touch Emergency Helplines (Toll-Free)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => handleSimulateCall('108', '108 National Emergency Ambulance')}
                className="bg-emergency-600 hover:bg-emergency-700 text-white p-4 rounded-xl flex items-center justify-between shadow-md hover:shadow-lg transition group text-left border-2 border-emergency-700"
              >
                <div>
                  <div className="text-2xl font-black">108</div>
                  <div className="text-xs font-medium text-emergency-100">National Emergency Ambulance</div>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                  <PhoneCall className="w-5 h-5 text-white" />
                </div>
              </button>

              <button
                onClick={() => handleSimulateCall('102', '102 Free Maternal & Child Ambulance')}
                className="bg-purple-700 hover:bg-purple-800 text-white p-4 rounded-xl flex items-center justify-between shadow-md hover:shadow-lg transition group text-left border-2 border-purple-800"
              >
                <div>
                  <div className="text-2xl font-black">102</div>
                  <div className="text-xs font-medium text-purple-100">Pregnant Women & Infant Ambulance</div>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                  <HeartPulse className="w-5 h-5 text-white" />
                </div>
              </button>

              <button
                onClick={() => handleSimulateCall('112', '112 All-in-One Emergency')}
                className="bg-slate-800 hover:bg-slate-900 text-white p-3.5 rounded-xl flex items-center justify-between shadow-sm transition text-left"
              >
                <div>
                  <div className="text-xl font-black">112</div>
                  <div className="text-xs text-slate-300">National Emergency Police & Fire</div>
                </div>
                <PhoneCall className="w-4 h-4 text-slate-300" />
              </button>

              <button
                onClick={() => handleSimulateCall('14416', 'Tele-MANAS Mental Health Helpline')}
                className="bg-teal-700 hover:bg-teal-800 text-white p-3.5 rounded-xl flex items-center justify-between shadow-sm transition text-left"
              >
                <div>
                  <div className="text-xl font-black">14416</div>
                  <div className="text-xs text-teal-100">Tele-MANAS 24x7 Mental Support</div>
                </div>
                <PhoneCall className="w-4 h-4 text-teal-200" />
              </button>
            </div>
          </div>

          {/* Primary Emergency Contact */}
          {primaryContact && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-amber-800 uppercase tracking-wide flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  Primary Emergency Contact
                </div>
                <div className="text-base font-bold text-slate-900 mt-0.5">{primaryContact.name}</div>
                <div className="text-xs text-slate-600">{primaryContact.relationship} • {primaryContact.phone}</div>
              </div>
              <button
                onClick={() => handleSimulateCall(primaryContact.phone, `Contact: ${primaryContact.name}`)}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow transition"
              >
                <PhoneCall className="w-4 h-4" />
                Call Now
              </button>
            </div>
          )}

          {/* Share Current Location with Contacts */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                Broadcast GPS Location to Family / Ambulance
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                GPS Acquired
              </span>
            </div>
            <p className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200 font-mono">
              {currentLocationText}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleCopyLocation}
                className="flex-1 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-600" />
                    Copy Emergency Message
                  </>
                )}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(currentLocationText)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition shadow"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </a>
            </div>
          </div>

          {/* Nearest Emergency Hospital */}
          {nearestHospital && (
            <div className="bg-health-50/70 border border-health-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-health-800 uppercase tracking-wide flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-health-600" />
                  Nearest 24x7 Emergency Hospital
                </div>
                <div className="text-sm md:text-base font-bold text-slate-900 mt-0.5">{nearestHospital.name}</div>
                <div className="text-xs text-slate-600">
                  {nearestHospital.distanceKm} km away • {nearestHospital.address}
                </div>
              </div>
              <button
                onClick={() => handleSimulateCall(nearestHospital.phone, nearestHospital.name)}
                className="bg-health-600 hover:bg-health-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Call Hospital
              </button>
            </div>
          )}

          {/* First Aid Emergency Guides */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              Immediate First-Aid Guides (While Waiting for Help)
            </h3>
            
            <div className="flex gap-1.5 border-b border-slate-200 pb-2 mb-3">
              <button
                onClick={() => setActiveFirstAidTab('snakebite')}
                className={`text-xs px-2.5 py-1 rounded-md font-semibold transition ${
                  activeFirstAidTab === 'snakebite' ? 'bg-emergency-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                🐍 Snakebite
              </button>
              <button
                onClick={() => setActiveFirstAidTab('cpr')}
                className={`text-xs px-2.5 py-1 rounded-md font-semibold transition ${
                  activeFirstAidTab === 'cpr' ? 'bg-emergency-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                🫀 CPR / Chest Pain
              </button>
              <button
                onClick={() => setActiveFirstAidTab('bleeding')}
                className={`text-xs px-2.5 py-1 rounded-md font-semibold transition ${
                  activeFirstAidTab === 'bleeding' ? 'bg-emergency-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                🩸 Severe Bleeding
              </button>
              <button
                onClick={() => setActiveFirstAidTab('heatstroke')}
                className={`text-xs px-2.5 py-1 rounded-md font-semibold transition ${
                  activeFirstAidTab === 'heatstroke' ? 'bg-emergency-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ☀️ Heatstroke
              </button>
            </div>

            <div className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg space-y-1.5">
              {activeFirstAidTab === 'snakebite' && (
                <>
                  <p><strong>1. Keep Still:</strong> Prevent movement so venom does not travel fast in blood.</p>
                  <p><strong>2. Immobilize:</strong> Tie a loose splint or keep limb lowered below heart level.</p>
                  <p className="text-red-700 font-bold"><strong>⛔ DO NOT:</strong> Cut with blades, suck venom, or tie tight tourniquets. Reach hospital for Anti-Snake Venom (ASV).</p>
                </>
              )}
              {activeFirstAidTab === 'cpr' && (
                <>
                  <p><strong>1. Call 108:</strong> Put phone on speaker immediately.</p>
                  <p><strong>2. Check Response:</strong> Tap shoulders and ask loudly "Are you okay?".</p>
                  <p><strong>3. Hands-Only CPR:</strong> Push hard and fast in the center of the chest (100-120 compressions per minute).</p>
                </>
              )}
              {activeFirstAidTab === 'bleeding' && (
                <>
                  <p><strong>1. Direct Pressure:</strong> Press firmly on the wound with a clean cloth or towel.</p>
                  <p><strong>2. Elevate:</strong> If on arm or leg, raise above heart level if no fracture is suspected.</p>
                  <p><strong>3. Maintain Pressure:</strong> Do not remove the cloth even if soaked; place another cloth on top.</p>
                </>
              )}
              {activeFirstAidTab === 'heatstroke' && (
                <>
                  <p><strong>1. Move to Shade:</strong> Bring person into a cool, well-ventilated room or tree shade.</p>
                  <p><strong>2. Cool Down:</strong> Pour room-temperature water over body, fan vigorously.</p>
                  <p><strong>3. Fluids:</strong> Give sips of cool water or ORS ONLY if person is fully conscious.</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => {
              setCallPromptNumber(null);
              setEmergencyModalOpen(false);
            }}
            className="px-5 py-2 rounded-xl bg-slate-700 hover:bg-slate-800 text-white font-bold text-sm transition"
          >
            Close Emergency Panel
          </button>
        </div>
      </div>
    </div>
  );
};
