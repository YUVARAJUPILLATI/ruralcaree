import React, { useState } from 'react';
import {
  HeartPulse,
  Sparkles,
  MapPin,
  Calendar,
  Pill,
  FileText,
  AlertTriangle,
  Clock,
  PhoneCall,
  Navigation,
  CheckCircle2,
  XCircle,
  RotateCcw,
  UserCheck,
  ShieldAlert,
  ArrowRight,
  Plus,
  Stethoscope,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DashboardPage: React.FC = () => {
  const {
    user,
    appointments,
    medicines,
    facilities,
    healthRecords,
    setActiveTab,
    setEmergencyModalOpen,
    markMedicineDose,
    t,
  } = useApp();

  const [filterType, setFilterType] = useState<string>('all');

  // Time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('goodMorning');
    if (hour < 17) return t('goodAfternoon');
    return t('goodEvening');
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const upcomingApts = appointments.filter((a) => a.status !== 'Cancelled' && a.status !== 'Completed');
  const nearbySlice = facilities.slice(0, 3);

  // Quick Action Tiles
  const quickActions = [
    {
      id: 'ai_assistant',
      title: t('askAssistant'),
      desc: 'Ask general health queries with voice',
      icon: Sparkles,
      color: 'bg-emerald-600 text-white',
      border: 'border-emerald-200',
    },
    {
      id: 'facility_locator',
      title: t('findHealthcare'),
      desc: 'Find PHCs, CHCs & 24x7 Hospitals',
      icon: MapPin,
      color: 'bg-teal-600 text-white',
      border: 'border-teal-200',
    },
    {
      id: 'appointments',
      title: t('bookAppointment'),
      desc: 'Book doctor visit or teleconsultation',
      icon: Calendar,
      color: 'bg-blue-600 text-white',
      border: 'border-blue-200',
    },
    {
      id: 'medicines',
      title: t('medicineReminders'),
      desc: 'Manage your daily medicine schedule',
      icon: Pill,
      color: 'bg-amber-600 text-white',
      border: 'border-amber-200',
    },
    {
      id: 'health_records',
      title: t('healthRecords'),
      desc: 'View prescriptions & lab test slips',
      icon: FileText,
      color: 'bg-indigo-600 text-white',
      border: 'border-indigo-200',
    },
    {
      id: 'emergency',
      title: t('emergencyHelp'),
      desc: '1-Touch 108 Ambulance Call & SOS',
      icon: AlertTriangle,
      color: 'bg-red-600 text-white',
      border: 'border-red-200',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Dashboard Greeting Header */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-800 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3.5 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {user?.village || 'Narsampet'}, {user?.district || 'Warangal'} • Rural Health Zone
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            {getGreeting()}, {user?.name || 'Ramesh Goud'}!
          </h1>
          <p className="text-xs sm:text-sm text-teal-100 max-w-xl">
            Welcome to your digital health dashboard. Manage your daily medicines, view doctor appointments, or ask questions in your language.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('ai_assistant')}
            className="flex-1 md:flex-initial px-5 py-3.5 bg-white text-teal-950 hover:bg-slate-100 rounded-2xl font-black text-xs sm:text-sm shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 border-2 border-white/80"
          >
            <Sparkles className="w-5 h-5 text-emerald-600 animate-pulse" />
            <span className="text-teal-950 font-black">{t('askAssistant')}</span>
          </button>
          <button
            onClick={() => setEmergencyModalOpen(true)}
            className="flex-1 md:flex-initial px-5 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2 border-2 border-red-500"
          >
            <AlertTriangle className="w-5 h-5 text-white" />
            <span>{t('emergencyHelp')}</span>
          </button>
        </div>
      </div>

      {/* Quick Action Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-health-600" />
            {t('quickActions')}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => {
                  if (action.id === 'emergency') {
                    setEmergencyModalOpen(true);
                  } else {
                    setActiveTab(action.id);
                  }
                }}
                className={`bg-white hover:bg-slate-50 p-4 rounded-2xl border ${action.border} shadow-sm hover:shadow-md transition text-left flex flex-col justify-between group h-36`}
              >
                <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                    {action.title}
                  </h3>
                  <p className="text-[10px] text-slate-600 line-clamp-2 mt-0.5">
                    {action.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Today's Medicines & Upcoming Appointments */}
        <div className="lg:col-span-8 space-y-8">
          {/* Today's Medicine Reminders */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Pill className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{t('todaysMedicines')}</h3>
                  <p className="text-xs text-slate-600">Track and mark your prescribed daily doses</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('medicines')}
                className="text-xs font-bold text-health-700 hover:text-health-800 flex items-center gap-1"
              >
                <span>View Full Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {medicines.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <Pill className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-medium text-slate-600">No active medicine reminders scheduled.</p>
                <button
                  onClick={() => setActiveTab('medicines')}
                  className="mt-3 px-4 py-1.5 bg-health-600 text-white rounded-xl text-xs font-bold"
                >
                  Add Medicine
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {medicines.map((med) => {
                  return med.timeSlots.map((slot) => {
                    const status = med.takenDates?.[todayStr]?.[slot] || 'pending';
                    return (
                      <div
                        key={`${med.id}-${slot}`}
                        className={`p-4 rounded-2xl border transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          status === 'taken'
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : status === 'skipped'
                            ? 'bg-slate-100 border-slate-200 opacity-60'
                            : 'bg-white border-slate-200 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-800 flex items-center justify-center font-mono font-bold text-xs flex-shrink-0">
                            {slot}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-slate-900">{med.medicineName}</h4>
                              <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-semibold">
                                {med.frequency}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 mt-0.5">{med.dosage}</p>
                            {med.instructions && (
                              <p className="text-[11px] text-slate-600 italic mt-0.5">
                                ℹ️ {med.instructions}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 self-end sm:self-center">
                          {status === 'taken' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-xl">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              Dose Taken
                            </span>
                          ) : (
                            <>
                              <button
                                onClick={() => markMedicineDose(med.id, slot, 'taken')}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm transition"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{t('taken')}</span>
                              </button>
                              <button
                                onClick={() => markMedicineDose(med.id, slot, 'snoozed')}
                                className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl text-xs font-semibold transition"
                              >
                                {t('snooze')}
                              </button>
                              <button
                                onClick={() => markMedicineDose(med.id, slot, 'skipped')}
                                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold transition"
                              >
                                {t('skip')}
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  });
                })}
              </div>
            )}
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{t('upcomingAppointments')}</h3>
                  <p className="text-xs text-slate-600">Your scheduled doctor visits and checkups</p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('appointments')}
                className="text-xs font-bold text-health-700 hover:text-health-800 flex items-center gap-1"
              >
                <span>Book / Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {upcomingApts.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <Calendar className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-medium text-slate-600">No upcoming appointments scheduled.</p>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className="mt-3 px-4 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
                >
                  Book Appointment
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {upcomingApts.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900">{apt.facilityName}</h4>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              apt.status === 'Confirmed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : apt.status === 'Requested'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {apt.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {apt.professionalName ? `${apt.professionalName} • ` : ''}{apt.department} ({apt.type})
                        </p>
                      </div>

                      <div className="text-left sm:text-right font-mono text-xs text-health-800 font-bold">
                        📅 {apt.date} • ⏰ {apt.timeSlot}
                      </div>
                    </div>

                    {apt.doctorNotes && (
                      <div className="bg-white p-2.5 rounded-xl text-xs text-slate-700 border border-slate-200">
                        <span className="font-bold text-health-800">Doctor Note: </span>
                        {apt.doctorNotes}
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-200">
                      <button
                        onClick={() => setActiveTab('facility_locator')}
                        className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-bold flex items-center gap-1 transition"
                      >
                        <Navigation className="w-3.5 h-3.5 text-health-600" />
                        <span>{t('directions')}</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('appointments')}
                        className="px-3 py-1 bg-health-600 hover:bg-health-700 text-white rounded-lg text-xs font-bold transition"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Personal Health Summary & Nearby Facilities Snapshot */}
        <div className="lg:col-span-4 space-y-8">
          {/* Personal Health Summary */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{t('healthSummary')}</h3>
              </div>
              <button
                onClick={() => setActiveTab('health_records')}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                Edit Records
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium">{t('bloodGroup')}</span>
                <span className="font-bold text-slate-900 bg-red-100 text-red-800 px-2 py-0.5 rounded-md">
                  {user?.bloodGroup || 'O+'}
                </span>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl space-y-1">
                <div className="text-slate-600 font-medium">{t('allergies')}</div>
                <div className="flex flex-wrap gap-1">
                  {user?.allergies && user.allergies.length > 0 ? (
                    user.allergies.map((all, i) => (
                      <span key={i} className="bg-amber-100 text-amber-900 font-semibold px-2 py-0.5 rounded text-[11px]">
                        ⚠️ {all}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-600 italic">No recorded allergies</span>
                  )}
                </div>
              </div>

              <div className="p-2.5 bg-slate-50 rounded-xl space-y-1">
                <div className="text-slate-600 font-medium">{t('chronicConditions')}</div>
                <div className="flex flex-wrap gap-1">
                  {user?.chronicConditions && user.chronicConditions.length > 0 ? (
                    user.chronicConditions.map((cond, i) => (
                      <span key={i} className="bg-blue-100 text-blue-900 font-semibold px-2 py-0.5 rounded text-[11px]">
                        • {cond}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-600 italic">None reported</span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-700 inline mr-1" />
              Information provided directly by user for organization. Not a clinical diagnosis.
            </div>
          </div>

          {/* Nearby Healthcare Facilities Snapshot */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{t('nearbyFacilities')}</h3>
              </div>
              <button
                onClick={() => setActiveTab('facility_locator')}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                Full Map
              </button>
            </div>

            <div className="space-y-3">
              {nearbySlice.map((fac) => (
                <div key={fac.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-tight">{fac.name}</h4>
                      <p className="text-[10px] text-slate-600 mt-0.5">{fac.type}</p>
                    </div>
                    <span className="text-[10px] font-bold font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-health-800">
                      {fac.distanceKm} km
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span
                      className={`text-[10px] font-bold ${
                        fac.isOpen24x7 ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {fac.isOpen24x7 ? '● 24x7 Open' : '● OPD Open'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${fac.phone}`}
                        className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-[11px] font-bold text-slate-700 flex items-center gap-1"
                      >
                        <PhoneCall className="w-3 h-3 text-health-600" />
                        <span>{t('call')}</span>
                      </a>
                      <button
                        onClick={() => setActiveTab('facility_locator')}
                        className="px-2 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded text-[11px] font-bold"
                      >
                        Route
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
