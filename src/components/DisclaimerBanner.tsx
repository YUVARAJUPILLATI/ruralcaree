import React from 'react';
import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DisclaimerBanner: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="bg-amber-500/10 border-b border-amber-300/40 text-amber-950 px-4 py-2 text-xs md:text-sm font-medium flex items-center justify-between gap-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center gap-2.5">
        <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0" />
        <p className="leading-snug">
          <span className="font-bold text-amber-900 uppercase tracking-wide">Medical Disclaimer: </span>
          {t('disclaimerBanner')}
        </p>
      </div>
    </div>
  );
};
