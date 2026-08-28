import React, { useState } from 'react';
import {
  Shield,
  Users,
  Building2,
  Calendar,
  AlertTriangle,
  FileText,
  Activity,
  Plus,
  Trash2,
  CheckCircle,
  Search,
  PieChart,
  BarChart3,
  TrendingUp,
  Globe,
  Stethoscope,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_USERS, MOCK_PROFESSIONALS } from '../data/mockData';
import { HealthcareFacility } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const { facilities, appointments, escalations, t } = useApp();

  const [activeTab, setActiveTab] = useState<'analytics' | 'facilities' | 'professionals' | 'users'>('analytics');
  const [facilitySearch, setFacilitySearch] = useState('');
  const [isAddFacilityModalOpen, setIsAddFacilityModalOpen] = useState(false);

  // Stats Counters
  const totalUsers = 1420;
  const activeFacilitiesCount = facilities.length;
  const totalAppointments = appointments.length + 84;
  const emergencyCount = 38;
  const activeEscalationsCount = escalations.length;

  const districtAnalytics = [
    { district: 'Warangal Rural', users: 480, percentage: 34, color: 'bg-emerald-500' },
    { district: 'Mancherial', users: 310, percentage: 22, color: 'bg-teal-500' },
    { district: 'Mahabubabad', users: 240, percentage: 17, color: 'bg-blue-500' },
    { district: 'Karimnagar', users: 210, percentage: 15, color: 'bg-indigo-500' },
    { district: 'Other Districts', users: 180, percentage: 12, color: 'bg-slate-400' },
  ];

  const languageUsage = [
    { lang: 'Telugu (తెలుగు)', pct: 58, color: 'bg-emerald-600' },
    { lang: 'Hindi (हिन्दी)', pct: 21, color: 'bg-teal-600' },
    { lang: 'Tamil (தமிழ்)', pct: 8, color: 'bg-blue-600' },
    { lang: 'Kannada (ಕನ್ನಡ)', pct: 6, color: 'bg-amber-600' },
    { lang: 'English & Others', pct: 7, color: 'bg-purple-600' },
  ];

  const searchedTopics = [
    { topic: 'Fever & Monsoon Malaria Prevention', count: 432 },
    { topic: 'Dehydration & Homemade ORS Guide', count: 388 },
    { topic: 'Snakebite Emergency & ASV Stock', count: 295 },
    { topic: 'Maternal ANC Checkups & Nutrition', count: 260 },
    { topic: 'Diabetes & Sugar Care at Home', count: 210 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-2xl shadow-lg">
            🛡️
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-indigo-500/20 px-3 py-0.5 rounded-full text-xs font-bold text-indigo-300 mb-1 border border-indigo-400/20">
              <Shield className="w-3.5 h-3.5" />
              <span>District Health Administration Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">Rural Health Governance Panel</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Live district telemedicine metrics, PHC/CHC network oversight, and triage safety logs.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs bg-emerald-500/20 text-emerald-300 font-bold px-3 py-1.5 rounded-xl border border-emerald-500/30 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            System Live & Monitored
          </span>
        </div>
      </div>

      {/* Metric Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-bold uppercase">Rural Citizens</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{totalUsers}</div>
          <div className="text-[11px] text-emerald-700 font-semibold">+18% this month</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-bold uppercase">Facilities</span>
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{activeFacilitiesCount}</div>
          <div className="text-[11px] text-teal-700 font-semibold">100% Geo-Mapped</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-bold uppercase">Appointments</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{totalAppointments}</div>
          <div className="text-[11px] text-blue-700 font-semibold">94% Confirmation Rate</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-bold uppercase">108 Dispatches</span>
            <AlertTriangle className="w-4 h-4 text-emergency-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{emergencyCount}</div>
          <div className="text-[11px] text-red-700 font-semibold">Avg 11 min response</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-bold uppercase">Triage Cases</span>
            <Activity className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{activeEscalationsCount}</div>
          <div className="text-[11px] text-indigo-700 font-semibold">Zero Auto-Diagnoses</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl w-full sm:w-auto self-start">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'analytics' ? 'bg-white text-indigo-900 shadow' : 'text-slate-600'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-indigo-600" />
          <span>System Analytics & Trends</span>
        </button>
        <button
          onClick={() => setActiveTab('facilities')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'facilities' ? 'bg-white text-indigo-900 shadow' : 'text-slate-600'
          }`}
        >
          <Building2 className="w-4 h-4 text-teal-600" />
          <span>Facility Directory ({facilities.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('professionals')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'professionals' ? 'bg-white text-indigo-900 shadow' : 'text-slate-600'
          }`}
        >
          <Stethoscope className="w-4 h-4 text-blue-600" />
          <span>Doctors & ASHA Staff ({MOCK_PROFESSIONALS.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'users' ? 'bg-white text-indigo-900 shadow' : 'text-slate-600'
          }`}
        >
          <Users className="w-4 h-4 text-emerald-600" />
          <span>Citizens Directory ({MOCK_USERS.length})</span>
        </button>
      </div>

      {/* 1. ANALYTICS CHARTS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Adoption by District */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-600" />
                  <span>Citizen Adoption by District</span>
                </h3>
                <span className="text-xs text-slate-600 font-mono">1,420 Enrolled</span>
              </div>

              <div className="space-y-3 pt-2">
                {districtAnalytics.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{item.district}</span>
                      <span className="font-mono">{item.users} users ({item.percentage}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Language Distribution */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-600" />
                  <span>Regional Language Preference</span>
                </h3>
                <span className="text-xs text-slate-600 font-mono">9 Languages Active</span>
              </div>

              <div className="space-y-3 pt-2">
                {languageUsage.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{item.lang}</span>
                      <span className="font-mono">{item.pct}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Most Searched Health Topics */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-600" />
              <span>Most Consulted Rural Health Topics & Queries</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {searchedTopics.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <div className="text-xs font-bold text-slate-900">{item.topic}</div>
                  <div className="text-xs text-teal-700 font-mono font-bold">
                    {item.count} voice & text queries
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. FACILITY DIRECTORY TAB */}
      {activeTab === 'facilities' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={facilitySearch}
                onChange={(e) => setFacilitySearch(e.target.value)}
                placeholder="Search facilities..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b">
                <tr>
                  <th className="p-3">Facility Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {facilities.map((fac) => (
                  <tr key={fac.id} className="hover:bg-slate-50 transition">
                    <td className="p-3 font-bold text-slate-900">{fac.name}</td>
                    <td className="p-3">
                      <span className="bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full font-semibold">
                        {fac.type}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600">{fac.village}, {fac.district}</td>
                    <td className="p-3 font-mono text-slate-700">{fac.phone}</td>
                    <td className="p-3">
                      <span className="text-emerald-700 font-bold">● Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. PROFESSIONALS DIRECTORY TAB */}
      {activeTab === 'professionals' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase">Registered Rural Health Personnel</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_PROFESSIONALS.map((pro) => (
              <div key={pro.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{pro.name}</h4>
                    <p className="text-xs text-teal-800 font-semibold">{pro.title}</p>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
                <p className="text-xs text-slate-600">{pro.facilityName}</p>
                <div className="text-xs text-slate-700 font-mono">📞 {pro.phone} • Languages: {pro.languages.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. USERS TAB */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase">Enrolled Citizens</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MOCK_USERS.map((usr) => (
              <div key={usr.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">{usr.name}</span>
                  <span className="font-mono bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-bold">
                    {usr.bloodGroup || 'O+'}
                  </span>
                </div>
                <div className="text-slate-600">
                  {usr.age} yrs • {usr.gender} • {usr.village}, {usr.district}
                </div>
                <div className="text-slate-700 font-mono">📞 {usr.phone}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
