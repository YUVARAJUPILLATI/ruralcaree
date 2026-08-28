import React, { useState } from 'react';
import {
  Pill,
  Clock,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Sparkles,
  ShieldAlert,
  Calendar,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MedicineReminder } from '../types';

export const MedicineReminderPage: React.FC = () => {
  const { medicines, addMedicine, markMedicineDose, deleteMedicine, user, t } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeTimeFilter, setActiveTimeFilter] = useState<'All' | 'Morning' | 'Afternoon' | 'Evening' | 'Night'>('All');

  // Form State
  const [medicineName, setMedicineName] = useState('');
  const [dosage, setDosage] = useState('1 Tablet after food');
  const [frequency, setFrequency] = useState<MedicineReminder['frequency']>('Twice Daily');
  const [selectedTimes, setSelectedTimes] = useState<string[]>(['08:30', '20:30']);
  const [selectedPeriods, setSelectedPeriods] = useState<('Morning' | 'Afternoon' | 'Evening' | 'Night')[]>(['Morning', 'Night']);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0]);
  const [instructions, setInstructions] = useState('Take with full glass of water after meals');

  const todayStr = new Date().toISOString().split('T')[0];

  const handlePeriodToggle = (period: 'Morning' | 'Afternoon' | 'Evening' | 'Night', defaultTime: string) => {
    if (selectedPeriods.includes(period)) {
      setSelectedPeriods(selectedPeriods.filter((p) => p !== period));
      setSelectedTimes(selectedTimes.filter((t) => t !== defaultTime));
    } else {
      setSelectedPeriods([...selectedPeriods, period]);
      setSelectedTimes([...selectedTimes, defaultTime]);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicineName.trim()) return;

    addMedicine({
      userId: user?.id || 'usr-1',
      medicineName,
      dosage,
      frequency,
      timeSlots: selectedTimes.length > 0 ? selectedTimes : ['09:00'],
      timeOfDay: selectedPeriods.length > 0 ? selectedPeriods : ['Morning'],
      startDate,
      endDate,
      instructions,
      status: 'active',
    });

    setIsAddModalOpen(false);
    setMedicineName('');
    setDosage('1 Tablet after food');
  };

  // Filter medicines based on active period tab
  const filteredMedicines = medicines.filter((m) => {
    if (activeTimeFilter === 'All') return true;
    return m.timeOfDay.includes(activeTimeFilter);
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Pill className="w-8 h-8 text-amber-600" />
            {t('medicineReminders')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Organize doctor-prescribed medicines with dosage schedules and daily adherence logs.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Medicine Reminder</span>
        </button>
      </div>

      {/* Strict Safety Notice */}
      <div className="bg-amber-500/10 border border-amber-300/60 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-amber-900 uppercase">Important Reminder Policy: </span>
          RuralCare <strong className="underline">does not recommend or prescribe medications or alter dosages</strong>. It functions solely as a personal reminder schedule for medications already prescribed to you by a qualified doctor.
        </div>
      </div>

      {/* Time of Day Schedule Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <button
          onClick={() => setActiveTimeFilter('All')}
          className={`p-3 rounded-2xl text-xs font-bold transition border flex items-center justify-center gap-2 ${
            activeTimeFilter === 'All'
              ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <span>All Times</span>
        </button>

        <button
          onClick={() => setActiveTimeFilter('Morning')}
          className={`p-3 rounded-2xl text-xs font-bold transition border flex items-center justify-center gap-2 ${
            activeTimeFilter === 'Morning'
              ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Sunrise className="w-4 h-4 text-orange-500" />
          <span>Morning (ఉదయం)</span>
        </button>

        <button
          onClick={() => setActiveTimeFilter('Afternoon')}
          className={`p-3 rounded-2xl text-xs font-bold transition border flex items-center justify-center gap-2 ${
            activeTimeFilter === 'Afternoon'
              ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Sun className="w-4 h-4 text-amber-500" />
          <span>Afternoon (మధ్యాహ్నం)</span>
        </button>

        <button
          onClick={() => setActiveTimeFilter('Evening')}
          className={`p-3 rounded-2xl text-xs font-bold transition border flex items-center justify-center gap-2 ${
            activeTimeFilter === 'Evening'
              ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Sunset className="w-4 h-4 text-indigo-500" />
          <span>Evening (సాయంత్రం)</span>
        </button>

        <button
          onClick={() => setActiveTimeFilter('Night')}
          className={`p-3 rounded-2xl text-xs font-bold transition border flex items-center justify-center gap-2 ${
            activeTimeFilter === 'Night'
              ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Moon className="w-4 h-4 text-purple-500" />
          <span>Night (రాత్రి)</span>
        </button>
      </div>

      {/* Medicines List */}
      <div className="space-y-4">
        {filteredMedicines.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-slate-300 space-y-3">
            <Pill className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No medicine reminders found</h3>
            <p className="text-xs text-slate-600">
              You do not have any medicines registered for {activeTimeFilter}.
            </p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="mt-2 px-5 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold shadow"
            >
              Add Medicine
            </button>
          </div>
        ) : (
          filteredMedicines.map((med) => (
            <div
              key={med.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    <Pill className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">{med.medicineName}</h3>
                      <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-semibold">
                        {med.frequency}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{med.dosage}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => deleteMedicine(med.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                    title="Delete Reminder"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Slots & Today Status Tracker */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Today's Dose Schedule ({todayStr}):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {med.timeSlots.map((slot) => {
                    const status = med.takenDates?.[todayStr]?.[slot] || 'pending';
                    return (
                      <div
                        key={slot}
                        className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                          status === 'taken'
                            ? 'bg-emerald-50 border-emerald-300'
                            : status === 'skipped'
                            ? 'bg-slate-100 border-slate-300 opacity-60'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-600" />
                          <span className="font-mono font-bold text-xs text-slate-900">{slot}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          {status === 'taken' ? (
                            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Taken
                            </span>
                          ) : (
                            <>
                              <button
                                onClick={() => markMedicineDose(med.id, slot, 'taken')}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition shadow-sm"
                              >
                                {t('taken')}
                              </button>
                              <button
                                onClick={() => markMedicineDose(med.id, slot, 'skipped')}
                                className="px-2 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-semibold"
                              >
                                {t('skip')}
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Instructions & Course Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-100">
                {med.instructions && (
                  <div className="bg-slate-50 p-2.5 rounded-xl text-slate-600">
                    <span className="font-bold text-slate-800">Instructions: </span>
                    {med.instructions}
                  </div>
                )}
                <div className="bg-slate-50 p-2.5 rounded-xl text-slate-600 font-mono">
                  <span className="font-bold text-slate-800">Course Duration: </span>
                  {med.startDate} to {med.endDate}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Medicine Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2 text-amber-700">
                <Pill className="w-5 h-5" />
                <h2 className="font-black text-slate-900 text-lg">Add Medicine Reminder</h2>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Medicine Name *</label>
                <input
                  type="text"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder="e.g. Metformin 500mg, Paracetamol 650mg"
                  required
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Dosage Description</label>
                  <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="e.g. 1 Tablet after food"
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option value="Once Daily">Once Daily (రోజుకు 1 సారి)</option>
                    <option value="Twice Daily">Twice Daily (రోజుకు 2 సార్లు)</option>
                    <option value="Thrice Daily">Thrice Daily (రోజుకు 3 సార్లు)</option>
                    <option value="As Needed">As Needed (అవసరమైనప్పుడు)</option>
                  </select>
                </div>
              </div>

              {/* Time of Day Checkbox Selectors */}
              <div>
                <label className="font-bold text-slate-700 block mb-1.5">Scheduled Times of Day:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handlePeriodToggle('Morning', '08:30')}
                    className={`p-2.5 rounded-xl font-bold flex items-center gap-2 border transition ${
                      selectedPeriods.includes('Morning')
                        ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <Sunrise className="w-4 h-4 text-orange-500" />
                    <span>Morning (08:30 AM)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePeriodToggle('Afternoon', '13:30')}
                    className={`p-2.5 rounded-xl font-bold flex items-center gap-2 border transition ${
                      selectedPeriods.includes('Afternoon')
                        ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Afternoon (01:30 PM)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePeriodToggle('Evening', '18:30')}
                    className={`p-2.5 rounded-xl font-bold flex items-center gap-2 border transition ${
                      selectedPeriods.includes('Evening')
                        ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <Sunset className="w-4 h-4 text-indigo-500" />
                    <span>Evening (06:30 PM)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePeriodToggle('Night', '20:30')}
                    className={`p-2.5 rounded-xl font-bold flex items-center gap-2 border transition ${
                      selectedPeriods.includes('Night')
                        ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <Moon className="w-4 h-4 text-purple-500" />
                    <span>Night (08:30 PM)</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Special Instructions from Doctor</label>
                <textarea
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Always take after meals. Avoid cold water."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold shadow"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
