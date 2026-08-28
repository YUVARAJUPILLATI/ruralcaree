import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Languages,
  RotateCcw,
  AlertTriangle,
  Stethoscope,
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  Copy,
  Check,
  Building2,
  PhoneCall,
  Download,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { speechService } from '../services/speechService';
import { analyzeHealthQuery } from '../services/aiHealthAssistant';
import { VoiceWaveVisualizer } from '../components/VoiceWaveVisualizer';
import { ChatMessage, LanguageCode } from '../types';

export const AIAssistantPage: React.FC = () => {
  const {
    language,
    setLanguage,
    setActiveTab,
    setEmergencyModalOpen,
    createEscalation,
    accessibility,
    t,
  } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text:
        language === 'te'
          ? 'నమస్కారం! నేను మీ రూరల్ కేర్ హెల్త్ అసిస్టెంట్‌ని. మీకు ఏ ఆరోగ్య సమాచారం కావాలన్నా ఇక్కడ మాట్లాడవచ్చు లేదా టైప్ చేయవచ్చు. (గమనిక: ఇది సాధారణ సమాచారం మాత్రమే, వైద్య నిర్ధారణ కాదు).'
          : language === 'hi'
          ? 'नमस्ते! मैं आपका रूरलकेयर स्वास्थ्य सहायक हूँ। स्वास्थ्य से जुड़े सामान्य सवालों के लिए आप यहाँ बोलकर या लिखकर पूछ सकते हैं।'
          : 'Hello! I am your RuralCare Assistant. You can speak or type your general health questions here for simple guidance. (Note: Non-diagnostic only).',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: language,
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [escalatedMessageId, setEscalatedMessageId] = useState<string | null>(null);
  const [escalationModalOpen, setEscalationModalOpen] = useState(false);
  const [escalationReason, setEscalationReason] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    {
      en: 'What should I do if I have a fever?',
      te: 'నాకు జ్వరం వస్తే నేను ఏమి చేయాలి?',
      hi: 'यदि मुझे बुखार हो तो मुझे क्या करना चाहिए?',
    },
    {
      en: 'How can I prevent dehydration in summer?',
      te: 'ఎండకాలంలో డీహైడ్రేషన్ రాకుండా ఎలా జాగ్రత్తపడాలి?',
      hi: 'गर्मियों में निर्जलीकरण (Dehydration) से कैसे बचें?',
    },
    {
      en: 'Where is the nearest Primary Health Centre (PHC)?',
      te: 'సమీపంలోని ప్రాథమిక ఆరోగ్య కేంద్రం (PHC) ఎక్కడ ఉంది?',
      hi: 'निकटतम प्राथमिक स्वास्थ्य केंद्र (PHC) कहाँ है?',
    },
    {
      en: 'How can I prepare for my doctor appointment?',
      te: 'డాక్టర్ అపాయింట్‌మెంట్‌కు ఎలా సిద్ధం కావాలి?',
      hi: 'डॉक्टर की जांच के लिए कैसे तैयारी करें?',
    },
    {
      en: 'When should I seek immediate emergency help?',
      te: 'ఎలాంటి అత్యవసర లక్షణాలు ఉంటే వెంటనే 108 కు కాల్ చేయాలి?',
      hi: 'किन आपातकालीन लक्षणों में तुरंत 108 पर कॉल करना चाहिए?',
    },
  ];

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      speechService.stopListening();
      speechService.stopSpeaking();
    };
  }, []);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    setErrorMessage(null);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: language,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Analyze query using non-diagnostic engine
    setTimeout(() => {
      const response = analyzeHealthQuery(text, language);
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isEmergencyWarning: response.isEmergency,
        suggestedAction: response.suggestedAction,
        language: language,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Automatically readout speech if user accessibility allows
      if (accessibility.voiceAutoReadout) {
        handleSpeak(response.message);
      }
    }, 450);
  };

  const handleToggleVoice = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      return;
    }

    setErrorMessage(null);
    const started = speechService.startListening(
      language,
      (recognizedText, isFinal) => {
        setInputValue(recognizedText);
        if (isFinal) {
          setIsListening(false);
          handleSendMessage(recognizedText);
        }
      },
      (err) => {
        setIsListening(false);
        setErrorMessage(err);
      },
      () => {
        setIsListening(false);
      }
    );

    if (started) {
      setIsListening(true);
    }
  };

  const handleSpeak = (text: string) => {
    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    speechService.speak(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleClearChat = () => {
    speechService.stopSpeaking();
    speechService.stopListening();
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text:
          language === 'te'
            ? 'చర్చ క్లియర్ చేయబడింది. మీ కొత్త ప్రశ్నను అడగండి.'
            : 'Conversation cleared. How can I help you today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: language,
      },
    ]);
  };

  const handleTriggerEscalation = (symptomsText: string) => {
    setEscalationReason(symptomsText);
    setEscalationModalOpen(true);
  };

  const handleConfirmEscalation = () => {
    createEscalation(
      'Assistant Safety Escalation: Patient described symptoms requiring professional attention.',
      escalationReason,
      'Attention Required'
    );
    setEscalationModalOpen(false);
    setEscalatedMessageId('done');

    // Add confirmation message in chat
    const confirmMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      text:
        language === 'te'
          ? '✅ మీ వివరాలు డాక్టర్ అనితా శర్మ (CHC మెడికల్ ఆఫీసర్) కు పంపించబడ్డాయి. వారు మీ సమస్యను పరిశీలించి స్పందిస్తారు.'
          : '✅ Your triage case has been submitted to Dr. Anita Sharma (CHC Medical Officer). The healthcare professional will review your request.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: language,
    };
    setMessages((prev) => [...prev, confirmMsg]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-health-500 to-emerald-600 text-white flex items-center justify-center shadow-md">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                RuralCare Assistant
              </h1>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                Voice Enabled
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Non-diagnostic general health information & emergency routing in your language.
            </p>
          </div>
        </div>

        {/* Language selector & Clear buttons */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">
            <Languages className="w-4 h-4 text-health-600" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent focus:outline-none cursor-pointer font-bold"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
            title="Clear Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Safety Notice Warning Box */}
      <div className="bg-amber-500/10 border border-amber-300/60 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-amber-900 uppercase">Strict Safety Notice: </span>
          The RuralCare Assistant explains health concepts and preventive care. It <strong className="underline">cannot diagnose diseases, prescribe medication dosages, or replace doctors</strong>. For emergency symptoms like chest pain or severe breathlessness, call 108 immediately.
        </div>
      </div>

      {/* Chat Messages Stream Area */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 min-h-[420px] max-h-[580px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5 animate-fade-in`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[78%] rounded-3xl p-4 sm:p-5 shadow-sm text-sm sm:text-base leading-relaxed ${
                  isUser
                    ? 'bg-health-600 text-white rounded-br-none'
                    : msg.isEmergencyWarning
                    ? 'bg-emergency-50 border-2 border-emergency-500 text-emergency-950 rounded-bl-none'
                    : 'bg-slate-50 border border-slate-200/80 text-slate-900 rounded-bl-none'
                }`}
              >
                {/* Emergency Card Special Header */}
                {msg.isEmergencyWarning && (
                  <div className="flex items-center gap-2 text-emergency-700 font-black text-xs uppercase tracking-wider mb-2 pb-2 border-b border-emergency-200">
                    <AlertTriangle className="w-4 h-4 text-emergency-600 animate-pulse" />
                    <span>Emergency Warning Detected</span>
                  </div>
                )}

                {/* Message Body */}
                <div className="whitespace-pre-line font-normal">{msg.text}</div>

                {/* Assistant Action Buttons */}
                {!isUser && (
                  <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-2">
                    {/* Read Aloud Button */}
                    <button
                      onClick={() => handleSpeak(msg.text)}
                      className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition"
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-red-500" />
                          <span>Stop Audio</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-health-600" />
                          <span>Read Aloud</span>
                        </>
                      )}
                    </button>

                    {/* Emergency Call Button if emergency */}
                    {msg.isEmergencyWarning && (
                      <button
                        onClick={() => setEmergencyModalOpen(true)}
                        className="px-3 py-1 bg-emergency-600 hover:bg-emergency-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call 108 Now</span>
                      </button>
                    )}

                    {/* Find Facility Button */}
                    <button
                      onClick={() => setActiveTab('facility_locator')}
                      className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <Building2 className="w-3.5 h-3.5 text-teal-600" />
                      <span>Find Nearest PHC</span>
                    </button>

                    {/* Escalate to Healthcare Professional Button */}
                    <button
                      onClick={() => handleTriggerEscalation(msg.text)}
                      className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1 transition"
                    >
                      <Stethoscope className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Escalate to Doctor</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-slate-600 px-2 font-mono">{msg.timestamp}</span>
            </div>
          );
        })}

        {/* Listening live feedback */}
        {isListening && (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-400 rounded-2xl animate-fade-in flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center animate-pulse">
              <Mic className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-900">{t('listening')}</div>
              <VoiceWaveVisualizer isListening={true} color="bg-emerald-600" />
            </div>
            <button
              onClick={handleToggleVoice}
              className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg"
            >
              Stop & Send
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error / Fallback Notice if mic permission fails */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-2xl text-xs font-medium flex items-center justify-between animate-fade-in">
          <span>⚠️ {errorMessage}</span>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-red-900 font-bold underline ml-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Suggested Prompt Chips */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-health-600" />
          <span>Suggested Questions:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map((q, idx) => {
            const label =
              language === 'te' && q.te
                ? q.te
                : language === 'hi' && q.hi
                ? q.hi
                : q.en;
            return (
              <button
                key={idx}
                onClick={() => handleSendMessage(label)}
                className="text-xs bg-white hover:bg-health-50 text-slate-800 hover:text-health-900 border border-slate-200 hover:border-health-300 px-3 py-2 rounded-xl font-medium transition shadow-sm"
              >
                "{label}"
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Form Bar with Large Microphone Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="bg-white rounded-3xl p-2.5 sm:p-3 border-2 border-health-500 shadow-xl flex items-center gap-2"
      >
        {/* Prominent Microphone Button */}
        <button
          type="button"
          onClick={handleToggleVoice}
          className={`p-3 sm:p-3.5 rounded-2xl font-bold flex items-center justify-center transition ${
            isListening
              ? 'bg-red-600 text-white animate-pulse'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
          }`}
          title="Press to speak in your language"
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        {/* Text Input */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={isListening ? 'Listening to speech...' : t('typeMessage')}
          className="flex-1 px-3 py-2 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="p-3 sm:px-5 sm:py-3 bg-health-600 hover:bg-health-700 disabled:bg-slate-200 text-white rounded-2xl font-bold text-sm transition flex items-center gap-1.5 shadow"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">{t('send')}</span>
        </button>
      </form>

      {/* Escalation Modal */}
      {escalationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-indigo-700">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center font-bold">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Escalate to Doctor</h3>
                <p className="text-xs text-slate-600">Narsampet CHC Triage Queue</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Your health query and contact details will be queued for <strong>Dr. Anita Sharma (Medical Officer)</strong>. She will review your situation and provide advice in tomorrow's CHC OPD.
            </p>

            <div className="bg-slate-50 p-3 rounded-xl border text-xs text-slate-700 font-mono">
              {escalationReason.slice(0, 160)}...
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEscalationModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmEscalation}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Confirm Escalation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
