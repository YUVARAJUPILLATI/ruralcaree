import React from 'react';
import {
  MessageSquareHeart,
  Building2,
  CalendarCheck2,
  Pill,
  FileHeart,
  AlertOctagon,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speechService';

export const SimpleModeGrid: React.FC = () => {
  const { setActiveTab, setEmergencyModalOpen, language, accessibility, t } = useApp();

  const handleTileClick = (action: string, audioTitle: string) => {
    if (accessibility.voiceAutoReadout) {
      speechService.speak(audioTitle, language);
    }

    if (action === 'emergency') {
      setEmergencyModalOpen(true);
    } else {
      setActiveTab(action);
    }
  };

  const tiles = [
    {
      id: 'ai_assistant',
      title: t('simpleAsk'),
      icon: MessageSquareHeart,
      bg: 'bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white',
      borderColor: 'border-emerald-700',
      description: 'Speak or ask questions with AI Voice Assistant',
    },
    {
      id: 'facility_locator',
      title: t('simpleFind'),
      icon: Building2,
      bg: 'bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white',
      borderColor: 'border-teal-700',
      description: 'Find nearest PHC, CHC, Doctors & Pharmacies',
    },
    {
      id: 'appointments',
      title: t('simpleAppt'),
      icon: CalendarCheck2,
      bg: 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white',
      borderColor: 'border-blue-700',
      description: 'Book doctor visit or check your scheduled date',
    },
    {
      id: 'medicines',
      title: t('simpleMed'),
      icon: Pill,
      bg: 'bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white',
      borderColor: 'border-amber-700',
      description: 'Check today’s medicines: Morning, Afternoon, Night',
    },
    {
      id: 'health_records',
      title: t('simpleRecords'),
      icon: FileHeart,
      bg: 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white',
      borderColor: 'border-indigo-700',
      description: 'View prescriptions, test slips & vaccine records',
    },
    {
      id: 'emergency',
      title: t('simpleEmerg'),
      icon: AlertOctagon,
      bg: 'bg-emergency-600 hover:bg-emergency-700 active:bg-emergency-800 text-white emergency-pulse',
      borderColor: 'border-emergency-700',
      description: '1-Touch 108 Ambulance Call & Family Emergency Alert',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 px-4 py-1.5 rounded-full text-sm font-bold mb-3">
          <Volume2 className="w-4 h-4 text-emerald-700 animate-pulse" />
          <span>Simple High-Touch Mode • Touch any big button below</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
          {t('tagline')}
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-xl mx-auto">
          Large icons with voice readout for easy accessibility.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              onClick={() => handleTileClick(tile.id, tile.title)}
              className={`${tile.bg} p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center gap-4 transition transform hover:scale-[1.03] active:scale-[0.98] border-4 ${tile.borderColor} min-h-[220px] focus:outline-none focus:ring-4 focus:ring-amber-400`}
            >
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center shadow-inner">
                <Icon className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                  {tile.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 font-medium mt-1">
                  {tile.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
