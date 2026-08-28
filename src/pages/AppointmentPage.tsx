import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Stethoscope,
  Plus,
  X,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Navigation,
  RotateCcw,
  CalendarCheck2,
  FileText,
  User,
  Filter,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Appointment, LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES } from '../data/languages';

export const AppointmentPage: React.FC = () => {
  const {
    appointments,
    facilities,
    user,
    language,
    addAppointment,
    cancelAppointment,
    setActiveTab,
    t,
  } = useApp();

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // Book Form State
  const [facilityId, setFacilityId] = useState<string>(facilities[0]?.id || 'fac-1');
  const [department, setDepartment] = useState('General Medicine');
  const [doctorName, setDoctorName] = useState('Dr. Anita Sharma');
  const [date, setDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 10:30 AM');
  const [type, setType] = useState<Appointment['type']>('In-person');
  const [reason, setReason] = useState('');
  const [prefLang, setPrefLang] = useState<LanguageCode>(language);

  const filteredAppointments = appointments.filter((apt) => {
    if (filterStatus === 'All') return true;
    return apt.status === filterStatus;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const facilityObj = facilities.find((f) => f.id === facilityId) || facilities[0];

    addAppointment({
      userId: user?.id || 'usr-1',
      userName: user?.name || 'Ramesh Goud',
      userPhone: user?.phone || '+91 98480 12345',
      facilityId: facilityObj.id,
      facilityName: facilityObj.name,
      professionalName: doctorName,
      department,
      date,
      timeSlot,
      type,
      reason: reason || 'General health evaluation & follow-up check',
      preferredLanguage: prefLang,
      status: 'Requested',
    });

    setIsBookModalOpen(false);
    setReason('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <CalendarCheck2 className="w-8 h-8 text-blue-600" />
            {t('appointments')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Schedule and manage in-person OPD visits and teleconsultations with rural medical officers.
          </p>
        </div>

        <button
          onClick={() => setIsBookModalOpen(true)}
          className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Book New Appointment</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Confirmed', 'Requested', 'Completed', 'Cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
              filterStatus === status
                ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-slate-300 space-y-3">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No appointments found</h3>
            <p className="text-xs text-slate-600">
              You do not have any appointments in the "{filterStatus}" category.
            </p>
            <button
              onClick={() => setIsBookModalOpen(true)}
              className="mt-2 px-5 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow"
            >
              Book an Appointment
            </button>
          </div>
        ) : (
          filteredAppointments.map((apt) => (
            <div
              key={apt.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">{apt.facilityName}</h3>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          apt.status === 'Confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : apt.status === 'Requested'
                            ? 'bg-amber-100 text-amber-800'
                            : apt.status === 'Completed'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {apt.professionalName ? `${apt.professionalName} • ` : ''}
                      {apt.department} • <span className="font-semibold text-slate-700">{apt.type}</span>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-blue-900 font-mono flex items-center gap-1.5 sm:justify-end">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{apt.date}</span>
                  </div>
                  <div className="text-xs text-slate-600 font-mono mt-0.5 flex items-center gap-1.5 sm:justify-end">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{apt.timeSlot}</span>
                  </div>
                </div>
              </div>

              {/* Details & Doctor notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-2xl">
                  <span className="font-bold text-slate-700 block mb-0.5">Reason for Consultation:</span>
                  <p className="text-slate-600">{apt.reason}</p>
                </div>

                {apt.doctorNotes ? (
                  <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-950">
                    <span className="font-bold text-emerald-900 block mb-0.5">Doctor Instructions:</span>
                    <p>{apt.doctorNotes}</p>
                  </div>
                ) : (
                  <div className="bg-slate-50 p-3 rounded-2xl text-slate-600">
                    <span className="font-bold text-slate-700 block mb-0.5">Preparation Note:</span>
                    <p>Please arrive 15 minutes before the slot with your Aadhaar card and previous prescription slips.</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="text-[11px] text-slate-600">
                  Requested on: <span className="font-mono">{apt.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('facility_locator')}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                  >
                    <Navigation className="w-3.5 h-3.5 text-health-600" />
                    <span>Directions</span>
                  </button>

                  {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                    <button
                      onClick={() => cancelAppointment(apt.id)}
                      className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Book Appointment Modal */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2 text-blue-700">
                <Calendar className="w-5 h-5" />
                <h2 className="font-black text-slate-900 text-lg">Book Healthcare Appointment</h2>
              </div>
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Select Facility *</label>
                <select
                  value={facilityId}
                  onChange={(e) => setFacilityId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  {facilities.map((fac) => (
                    <option key={fac.id} value={fac.id}>
                      {fac.name} ({fac.type}) - {fac.distanceKm}km
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option>General Medicine</option>
                    <option>Maternal & Child Health</option>
                    <option>Pediatrics</option>
                    <option>Orthopedics</option>
                    <option>Laboratory / Diagnostic</option>
                    <option>Immunization Clinic</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Consultation Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option value="In-person">In-person (OPD)</option>
                    <option value="Teleconsultation">Teleconsultation Call</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="General consultation">General consultation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Time Slot *</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option>09:30 AM - 10:00 AM</option>
                    <option>10:00 AM - 10:30 AM</option>
                    <option>11:00 AM - 11:30 AM</option>
                    <option>02:00 PM - 02:30 PM</option>
                    <option>03:30 PM - 04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Preferred Language for Consultation</label>
                <select
                  value={prefLang}
                  onChange={(e) => setPrefLang(e.target.value as LanguageCode)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName} ({l.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Reason for Visit / Symptoms Description</label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Routine blood sugar review and prescription refill..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow"
                >
                  Submit Appointment Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
