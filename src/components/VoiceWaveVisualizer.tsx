import React from 'react';

interface VoiceWaveVisualizerProps {
  isListening: boolean;
  color?: string;
}

export const VoiceWaveVisualizer: React.FC<VoiceWaveVisualizerProps> = ({ isListening, color = 'bg-health-500' }) => {
  if (!isListening) return null;

  return (
    <div className="flex items-center justify-center gap-1.5 py-2">
      <div className={`w-1.5 h-6 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.1s' }} />
      <div className={`w-1.5 h-10 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.3s' }} />
      <div className={`w-1.5 h-8 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.2s' }} />
      <div className={`w-1.5 h-12 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.4s' }} />
      <div className={`w-1.5 h-7 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.15s' }} />
      <div className={`w-1.5 h-11 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.35s' }} />
      <div className={`w-1.5 h-5 rounded-full ${color} animate-pulse`} style={{ animationDelay: '0.25s' }} />
    </div>
  );
};
