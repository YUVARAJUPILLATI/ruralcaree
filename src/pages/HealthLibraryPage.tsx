import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  VolumeX,
  Languages,
  Bookmark,
  Share2,
  ShieldAlert,
  AlertTriangle,
  HeartPulse,
  Sparkles,
  CheckCircle,
  Clock,
  ArrowRight,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_ARTICLES } from '../data/mockData';
import { Article, LanguageCode } from '../types';
import { speechService } from '../services/speechService';
import { SUPPORTED_LANGUAGES } from '../data/languages';

export const HealthLibraryPage: React.FC = () => {
  const { language, setLanguage, setEmergencyModalOpen, setActiveTab, t } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [savedArticles, setSavedArticles] = useState<string[]>([]);
  const [sharedNotice, setSharedNotice] = useState(false);

  const categories = [
    'All',
    'Common Illnesses',
    'Emergency & First Aid',
    'Maternal & Child',
    'Chronic Health',
    'Nutrition & Hygiene',
    'Elderly Care',
  ];

  const filteredArticles = MOCK_ARTICLES.filter((art) => {
    const title = art.title[language] || art.title['en'] || '';
    const summary = art.summary[language] || art.summary['en'] || '';
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch =
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleReadAloud = (article: Article) => {
    if (isSpeaking) {
      speechService.stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const title = article.title[language] || article.title['en'] || '';
    const explanation = article.explanation[language] || article.explanation['en'] || '';
    const textToRead = `${title}. ${explanation}`;

    speechService.speak(
      textToRead,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleToggleSave = (id: string) => {
    if (savedArticles.includes(id)) {
      setSavedArticles(savedArticles.filter((a) => a !== id));
    } else {
      setSavedArticles([...savedArticles, id]);
    }
  };

  const handleShare = () => {
    setSharedNotice(true);
    setTimeout(() => setSharedNotice(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-8 h-8 text-emerald-600" />
              {t('healthInfo')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Verified general health information, home care tips, prevention, and emergency warning signs in your language.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold self-start md:self-auto">
            <Languages className="w-4 h-4 text-emerald-600" />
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
        </div>

        {/* Search & Category Filter */}
        <div className="relative pt-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search health topics (Fever, ORS, Snakebite, Dehydration, Maternal Care, First Aid)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50/50"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition border ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredArticles.map((art) => {
          const title = art.title[language] || art.title['en'];
          const summary = art.summary[language] || art.summary['en'];
          const isSaved = savedArticles.includes(art.id);

          return (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-400 transition cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                    {art.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition leading-snug">
                  {title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReadAloud(art);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Listen</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleSave(art.id);
                    }}
                    className={`p-1.5 rounded-lg border transition ${
                      isSaved
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-slate-50 text-slate-400 hover:text-slate-700 border-slate-200'
                    }`}
                    title="Bookmark Article"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Article Detail Full-Screen Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-slate-200 space-y-6 my-6 max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                  {selectedArticle.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-2 leading-tight">
                  {selectedArticle.title[language] || selectedArticle.title['en']}
                </h2>
                <div className="flex items-center gap-3 text-xs text-slate-600 mt-1">
                  <span>⏱️ {selectedArticle.readTime}</span>
                  <span>•</span>
                  <span>Safety Verified</span>
                </div>
              </div>
              <button
                onClick={() => {
                  speechService.stopSpeaking();
                  setSelectedArticle(null);
                }}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Read Aloud & Share Bar */}
            <div className="flex items-center justify-between bg-emerald-50/70 p-3 rounded-2xl border border-emerald-200">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleReadAloud(selectedArticle)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span>Stop Reading</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      <span>Listen Aloud (వాయిస్)</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{sharedNotice ? 'Link Copied!' : 'Share'}</span>
                </button>
              </div>
            </div>

            {/* 1. Simple Explanation */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-emerald-600" />
                Simple Explanation
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border">
                {selectedArticle.explanation[language] || selectedArticle.explanation['en']}
              </p>
            </div>

            {/* 2. Prevention & Home Comfort Tips */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Prevention & Home Care Tips
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-4 rounded-2xl border">
                {(
                  selectedArticle.preventionTips[language] || selectedArticle.preventionTips['en'] || []
                ).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. When to Seek Professional Help */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-600" />
                When to Consult a Medical Officer
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 bg-blue-50/50 p-4 rounded-2xl border border-blue-200">
                {(
                  selectedArticle.whenToSeekDoctor[language] ||
                  selectedArticle.whenToSeekDoctor['en'] ||
                  []
                ).map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Emergency Warning Signs */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-emergency-800 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-emergency-600 animate-pulse" />
                Red-Flag Emergency Danger Signs
              </h3>
              <div className="space-y-2 text-xs sm:text-sm bg-emergency-50 p-4 rounded-2xl border-2 border-emergency-400 text-emergency-950">
                {(
                  selectedArticle.emergencyWarnings[language] ||
                  selectedArticle.emergencyWarnings['en'] ||
                  []
                ).map((warn, idx) => (
                  <div key={idx} className="font-semibold">
                    {warn}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-3 border-t">
              <button
                onClick={() => setEmergencyModalOpen(true)}
                className="px-4 py-2 bg-emergency-600 hover:bg-emergency-700 text-white rounded-xl text-xs font-bold"
              >
                Emergency Helplines (108)
              </button>
              <button
                onClick={() => {
                  speechService.stopSpeaking();
                  setSelectedArticle(null);
                }}
                className="px-5 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
