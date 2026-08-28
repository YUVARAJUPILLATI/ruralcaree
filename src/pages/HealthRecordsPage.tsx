import React, { useState } from 'react';
import {
  FileHeart,
  Plus,
  Upload,
  FileText,
  Trash2,
  Eye,
  Download,
  ShieldCheck,
  Calendar,
  UserCheck,
  AlertTriangle,
  X,
  FileCheck,
  Activity,
  Heart,
  Syringe,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HealthDocument, HealthRecord } from '../types';

export const HealthRecordsPage: React.FC = () => {
  const {
    user,
    healthRecords,
    documents,
    addHealthRecord,
    uploadDocument,
    deleteDocument,
    t,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'documents' | 'history' | 'vitals'>('documents');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAddRecordModalOpen, setIsAddRecordModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<HealthDocument | null>(null);

  // Upload Form State
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState<HealthDocument['category']>('Prescription');
  const [docFacility, setDocFacility] = useState('Narsampet CHC');
  const [docNotes, setDocNotes] = useState('');

  // Record Form State
  const [recTitle, setRecTitle] = useState('');
  const [recCategory, setRecCategory] = useState<HealthRecord['category']>('Vitals');
  const [recDesc, setRecDesc] = useState('');
  const [recDate, setRecDate] = useState(new Date().toISOString().split('T')[0]);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    uploadDocument({
      userId: user?.id || 'usr-1',
      fileName: docName.endsWith('.pdf') ? docName : `${docName}.pdf`,
      fileType: 'PDF Medical Scan',
      fileSize: '1.4 MB',
      category: docCategory,
      doctorOrFacility: docFacility,
      notes: docNotes,
      fileUrl: '#',
    });

    setIsUploadModalOpen(false);
    setDocName('');
    setDocNotes('');
  };

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recTitle.trim()) return;

    addHealthRecord({
      userId: user?.id || 'usr-1',
      title: recTitle,
      category: recCategory,
      description: recDesc,
      date: recDate,
      recordedBy: 'Self / Local PHC',
    });

    setIsAddRecordModalOpen(false);
    setRecTitle('');
    setRecDesc('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <FileHeart className="w-8 h-8 text-indigo-600" />
            {t('healthRecords')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Secure digital vault for storing your medical slips, prescriptions, lab reports, and vitals history.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow transition"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
          <button
            onClick={() => setIsAddRecordModalOpen(true)}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-indigo-950">
        <ShieldCheck className="w-5 h-5 text-indigo-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-indigo-900 uppercase">Personal Health Archive: </span>
          Documents and entries here are securely organized for your personal access and doctor visits. The system <strong className="underline">does not interpret scans or generate automated clinical diagnoses</strong>.
        </div>
      </div>

      {/* Profile Health Badges Summary Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3 bg-slate-50 rounded-2xl">
          <span className="text-[11px] font-bold text-slate-600 uppercase block">Citizen Name</span>
          <span className="text-sm font-bold text-slate-900">{user?.name}</span>
          <span className="text-xs text-slate-600 block">{user?.age} yrs • {user?.gender}</span>
        </div>

        <div className="p-3 bg-red-50 rounded-2xl">
          <span className="text-[11px] font-bold text-red-700 uppercase block">Blood Group</span>
          <span className="text-lg font-black text-red-900 font-mono">{user?.bloodGroup || 'O+'}</span>
          <span className="text-xs text-red-700 block">Verified at Camp</span>
        </div>

        <div className="p-3 bg-amber-50 rounded-2xl">
          <span className="text-[11px] font-bold text-amber-800 uppercase block">Recorded Allergies</span>
          <div className="text-xs font-bold text-amber-950 mt-1">
            {user?.allergies && user.allergies.length > 0 ? user.allergies.join(', ') : 'None'}
          </div>
        </div>

        <div className="p-3 bg-teal-50 rounded-2xl">
          <span className="text-[11px] font-bold text-teal-800 uppercase block">Village / Mandal</span>
          <span className="text-sm font-bold text-teal-950">{user?.village}</span>
          <span className="text-xs text-teal-700 block">{user?.district}, Telangana</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl w-full sm:w-auto self-start">
        <button
          onClick={() => setActiveTab('documents')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'documents' ? 'bg-white text-indigo-700 shadow' : 'text-slate-600'
          }`}
        >
          Prescription & Document Scans ({documents.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-5 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'history' ? 'bg-white text-indigo-700 shadow' : 'text-slate-600'
          }`}
        >
          Vitals & Medical History ({healthRecords.length})
        </button>
      </div>

      {/* DOCUMENTS TAB CONTENT */}
      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3 group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                      doc.category === 'Prescription'
                        ? 'bg-emerald-100 text-emerald-800'
                        : doc.category === 'Lab Report'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}
                  >
                    {doc.category}
                  </span>
                  <span className="text-[10px] text-slate-600 font-mono">{doc.uploadDate}</span>
                </div>

                <div className="flex items-start gap-3 mt-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                      {doc.fileName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{doc.doctorOrFacility}</p>
                  </div>
                </div>

                {doc.notes && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-xl mt-2 line-clamp-2">
                    {doc.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[10px] text-slate-600 font-mono">{doc.fileSize}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                    title="Preview Document"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={() => deleteDocument(doc.id)}
                    className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition"
                    title="Delete File"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* HEALTH HISTORY / VITALS TAB */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Health Log Entries
          </h3>

          <div className="space-y-3">
            {healthRecords.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                      {rec.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{rec.title}</h4>
                  </div>
                  <span className="text-xs font-mono text-slate-600">{rec.date}</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{rec.description}</p>
                {rec.recordedBy && (
                  <div className="text-[10px] text-slate-600">Recorded by: {rec.recordedBy}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">Upload Medical Document</h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Document Title / File Name *</label>
                <input
                  type="text"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. Narsampet_CHC_Prescription_Aug2026"
                  required
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option value="Prescription">Prescription</option>
                    <option value="Lab Report">Lab Report</option>
                    <option value="Discharge Summary">Discharge Summary</option>
                    <option value="Vaccination Certificate">Vaccine Certificate</option>
                    <option value="Other">Other Document</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Clinic / Doctor</label>
                  <input
                    type="text"
                    value={docFacility}
                    onChange={(e) => setDocFacility(e.target.value)}
                    placeholder="e.g. Narsampet CHC"
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Upload File (Simulated)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:bg-slate-50 transition cursor-pointer">
                  <Upload className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-700 font-bold">Choose or drag medical PDF / JPG</p>
                  <p className="text-[10px] text-slate-600 mt-1">Supports PDF, PNG, JPG up to 15MB</p>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Doctor's Notes / Summary</label>
                <textarea
                  rows={2}
                  value={docNotes}
                  onChange={(e) => setDocNotes(e.target.value)}
                  placeholder="Key medicines or test readings mentioned on slip..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow"
                >
                  Save Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Entry Modal */}
      {isAddRecordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">Add Health Entry</h3>
              <button onClick={() => setIsAddRecordModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleRecordSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Title *</label>
                <input
                  type="text"
                  value={recTitle}
                  onChange={(e) => setRecTitle(e.target.value)}
                  placeholder="e.g. Blood Pressure & Fasting Glucose"
                  required
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={recCategory}
                    onChange={(e) => setRecCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-medium"
                  >
                    <option value="Vitals">Vitals</option>
                    <option value="Vaccination">Vaccination</option>
                    <option value="Allergy">Allergy</option>
                    <option value="Medical History">Medical History</option>
                    <option value="Procedure">Procedure</option>
                    <option value="Note">Note</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Date</label>
                  <input
                    type="date"
                    value={recDate}
                    onChange={(e) => setRecDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Details / Readings</label>
                <textarea
                  rows={3}
                  value={recDesc}
                  onChange={(e) => setRecDesc(e.target.value)}
                  placeholder="e.g. BP: 120/80 mmHg, Fasting Sugar: 125 mg/dL..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsAddRecordModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold shadow"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-sm truncate max-w-[280px]">
                  {previewDoc.fileName}
                </h3>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            {/* Simulated Medical Document Slip */}
            <div className="bg-slate-50 border border-slate-300 rounded-2xl p-5 space-y-4 font-mono text-xs">
              <div className="text-center border-b pb-2">
                <div className="font-bold text-sm text-slate-900 uppercase">
                  {previewDoc.doctorOrFacility}
                </div>
                <div className="text-[10px] text-slate-600">Government Health Network Record</div>
              </div>

              <div className="flex justify-between text-[11px]">
                <span>Patient: {user?.name}</span>
                <span>Date: {previewDoc.uploadDate}</span>
              </div>

              <div className="bg-white p-3 rounded-xl border space-y-1">
                <span className="font-bold text-slate-900 block font-sans">Document Summary:</span>
                <p className="text-slate-700 font-sans">{previewDoc.notes || 'Routine checkup slip archived.'}</p>
              </div>

              <div className="text-[10px] text-slate-600 italic text-center pt-2">
                🔒 Verified Patient Document Copy • RuralCare Vault
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-600">{previewDoc.fileSize}</span>
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
