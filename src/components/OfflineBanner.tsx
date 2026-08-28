import React from 'react';
import { WifiOff, RefreshCw, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfflineBanner: React.FC = () => {
  const { isOnline, accessibility, setAccessibility, t } = useApp();

  if (isOnline && !accessibility.lowBandwidthMode) {
    return null;
  }

  return (
    <div className="bg-slate-900 text-white px-4 py-2 text-xs md:text-sm font-medium flex items-center justify-between gap-3 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          {!isOnline ? (
            <WifiOff className="w-4 h-4 text-amber-400 flex-shrink-0 animate-pulse" />
          ) : (
            <Zap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          )}
          <span>
            {!isOnline
              ? t('offlineNotice')
              : '⚡ Low-Bandwidth / 2G Rural Network Mode Active (Compressed Images & Cached Assets)'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {accessibility.lowBandwidthMode && isOnline && (
            <button
              onClick={() => setAccessibility({ lowBandwidthMode: false })}
              className="text-xs bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded text-slate-300 transition"
            >
              Switch to High Quality
            </button>
          )}
          {!isOnline && (
            <button
              onClick={() => window.location.reload()}
              className="flex items-center gap-1 text-xs bg-amber-600 hover:bg-amber-500 px-2.5 py-1 rounded font-semibold transition"
            >
              <RefreshCw className="w-3 h-3" />
              {t('retry')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
