import React, { useState } from 'react';
import {
  Stethoscope,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  PhoneCall,
  MapPin,
  FileText,
  MessageSquare,
  ShieldCheck,
  Send,
  Building2,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Escalation, Appointment } from '../types';

export const ProfessionalPortalPage: React.FC = () => {
  const {
    escalations,
    updateEscalation,
    appointments,
    updateAppointmentStatus,
    healthRecords,
    documents,
    t,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'escalations' | 'appointments' | 'patients'>('escalations');
  const [selectedEscalation, setSelectedEscalation] = useState<Escalation | null>(null);
  const [doctorResponseText, setDoctorResponseText] = useState('');
  const [appointmentNotesText, setAppointmentNotesText] = useState('');
  const [selectedAptId, setSelectedAptId] = useState<string | null>(null);

  const pendingEscalations = escalations.filter((e) => e.status !== 'Closed');
  const pendingApts = appointments.filter((a) => a.status === 'Requested' || a.status === 'Pending');

  const handleRespondToEscalation = (status: Escalation['status'] = 'Professional responded') => {
    if (!selectedEscalation) return;
    updateEscalation(selectedEscalation.id, status, doctorResponseText || 'Reviewed by Dr. Anita Sharma (CMO).');
    setSelectedEscalation(null);
    setDoctorResponseText('');
  };

  const handleConfirmAppointment = (id: string) => {
    updateAppointmentStatus(
      id,
      'Confirmed',
      appointmentNotesText || 'Confirmed for Narsampet CHC OPD. Please bring previous test reports.'
    );
    setSelectedAptId(null);
    setAppointmentNotesText('');
  };

  const handleRescheduleAppointment = (id: string) => {
    updateAppointmentStatus(
      id,
      'Confirmed',
      'Rescheduled to next OPD day (11:00 AM) due to emergency camp.'
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Doctor Header */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center font-black text-2xl text-white">
            🩺
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 px-3 py-0.5 rounded-full text-xs font-bold text-emerald-200 mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Government Medical Officer</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">Dr. Anita Sharma, MBBS, MD</h1>
            <p className="text-xs sm:text-sm text-teal-100 mt-0.5">
              Chief Medical Officer • Narsampet Community Health Centre (CHC), Warangal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-3 rounded-2xl text-center border border-white/10">
            <div className="text-xs text-teal-200">Active Triage</div>
            <div className="text-2xl font-black">{pendingEscalations.length}</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl text-center border border-white/10">
            <div className="text-xs text-teal-200">Pending Visits</div>
            <div className="text-2xl font-black">{pendingApts.length}</div>
          </div>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-950 flex items-center justify-between">
        <span>
          <strong>Clinical Note: </strong>
          The triage queue displays patient-reported symptom summaries without automated diagnostic claims. All clinical assessments and prescriptions remain under your licensed professional discretion.
        </span>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl w-full sm:w-auto self-start">
        <button
          onClick={() => setActiveTab('escalations')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'escalations' ? 'bg-white text-teal-800 shadow' : 'text-slate-600'
          }`}
        >
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>Patient Escalation Queue ({pendingEscalations.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('appointments')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'appointments' ? 'bg-white text-teal-800 shadow' : 'text-slate-600'
          }`}
        >
          <Calendar className="w-4 h-4 text-blue-500" />
          <span>Appointment Requests ({appointments.length})</span>
        </button>
      </div>

      {/* 1. ESCALATION TRIAGE QUEUE */}
      {activeTab === 'escalations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Patient Symptom Escalation Queue</span>
            </h2>
            <span className="text-xs text-slate-600">Sorted by triage urgency</span>
          </div>

          <div className="space-y-3">
            {escalations.map((esc) => {
              const isUrgent = esc.priority === 'Urgent';
              const isAttention = esc.priority === 'Attention Required';

              return (
                <div
                  key={esc.id}
                  className={`bg-white rounded-3xl p-6 border shadow-sm space-y-4 transition ${
                    isUrgent
                      ? 'border-2 border-emergency-500 bg-red-50/20'
                      : isAttention
                      ? 'border-amber-300'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                          isUrgent
                            ? 'bg-emergency-100 text-emergency-700'
                            : isAttention
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900">{esc.userName}</h3>
                          <span
                            className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                              isUrgent
                                ? 'bg-emergency-600 text-white animate-pulse'
                                : isAttention
                                ? 'bg-amber-500 text-white'
                                : 'bg-slate-200 text-slate-800'
                            }`}
                          >
                            {esc.priority}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{esc.userVillage}</span>
                          <span>•</span>
                          <span>📞 {esc.userPhone}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-600 font-mono">Submitted: {esc.createdAt}</div>
                      <div className="text-xs font-bold text-teal-700 mt-0.5">Status: {esc.status}</div>
                    </div>
                  </div>

                  {/* Symptom summary */}
                  <div className="space-y-1.5 text-xs">
                    <div className="font-bold text-slate-700">Patient Query Summary:</div>
                    <p className="text-slate-800 bg-slate-50 p-3 rounded-2xl border leading-relaxed">
                      {esc.reason}
                    </p>
                  </div>

                  {esc.responseNotes && (
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-xs text-emerald-950">
                      <span className="font-bold">Doctor's Response: </span>
                      {esc.responseNotes}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <a
                      href={`tel:${esc.userPhone}`}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-teal-600" />
                      <span>Call Patient</span>
                    </a>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedEscalation(esc)}
                        className="px-4 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow transition"
                      >
                        Respond / Add Triage Advice
                      </button>
                      {esc.status !== 'Closed' && (
                        <button
                          onClick={() => updateEscalation(esc.id, 'Closed', 'Case reviewed and closed in OPD.')}
                          className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold"
                        >
                          Mark Closed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. APPOINTMENT MANAGEMENT */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Patient Appointment Requests</h2>

          <div className="space-y-3">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">{apt.userName}</h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          apt.status === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Phone: {apt.userPhone} • Type: <span className="font-semibold">{apt.type}</span>
                    </p>
                  </div>

                  <div className="font-mono text-xs text-slate-700 text-left sm:text-right">
                    📅 {apt.date} • ⏰ {apt.timeSlot}
                  </div>
                </div>

                <div className="text-xs bg-slate-50 p-3 rounded-2xl">
                  <span className="font-bold text-slate-700 block mb-0.5">Reason for Visit:</span>
                  <p className="text-slate-800">{apt.reason}</p>
                </div>

                {apt.doctorNotes && (
                  <div className="text-xs bg-teal-50 p-3 rounded-2xl border border-teal-200 text-teal-950">
                    <span className="font-bold block mb-0.5">Clinical Note Added:</span>
                    <p>{apt.doctorNotes}</p>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2 border-t">
                  {apt.status === 'Requested' && (
                    <>
                      <button
                        onClick={() => handleConfirmAppointment(apt.id)}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Accept & Confirm</span>
                      </button>
                      <button
                        onClick={() => handleRescheduleAppointment(apt.id)}
                        className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl text-xs font-bold"
                      >
                        Reschedule
                      </button>
                    </>
                  )}
                  {apt.status === 'Confirmed' && (
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Appointment Confirmed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Response Modal */}
      {selectedEscalation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">Provide Clinical Triage Response</h3>
              <button onClick={() => setSelectedEscalation(null)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <div className="text-xs space-y-1 bg-slate-50 p-3 rounded-2xl">
              <div><strong>Patient:</strong> {selectedEscalation.userName} ({selectedEscalation.userVillage})</div>
              <div><strong>Reported Symptoms:</strong> {selectedEscalation.reason}</div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Clinical Guidance / Next Step Advice for Patient:
              </label>
              <textarea
                rows={4}
                value={doctorResponseText}
                onChange={(e) => setDoctorResponseText(e.target.value)}
                placeholder="e.g. Please visit tomorrow's CHC OPD at 10:00 AM with your fasting blood sugar slip. Avoid strenuous field work until checked."
                className="w-full p-3 rounded-2xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setSelectedEscalation(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleRespondToEscalation()}
                className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
