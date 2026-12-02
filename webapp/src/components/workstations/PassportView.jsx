import React, { useState, useEffect } from 'react';
import {
  Clock,
  Printer,
  Plus,
  FileText,
  X,
  Edit3,
  FileBarChart2,
  ShieldCheck,
} from 'lucide-react';

export default function PassportView({ onToast, credits, userProfile, onUpdateProfile, onNavigate }) {
  const defaultProcedures = [
    { name: 'Venipuncture & Central IV Line (IJV)', count: '140+', type: 'Independent', verified: true },
    { name: 'Lumbar Puncture (Diagnostic & Therapeutic)', count: '24', type: 'Independent', verified: true },
    { name: 'Endotracheal Intubation (ICU / Trauma)', count: '32', type: 'Supervised', verified: true },
    { name: 'Thoracocentesis / Pleural Fluid Tap', count: '14', type: 'Supervised', verified: true },
    { name: 'Bedside Point-of-Care Ultrasound (POCUS)', count: '45', type: 'Logged', verified: true },
  ];

  const [procedures, setProcedures] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_procedures');
      if (saved) return JSON.parse(saved);
    } catch (e) { console.error(e); }
    return defaultProcedures;
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_procedures', JSON.stringify(procedures));
    } catch (e) { console.error(e); }
  }, [procedures]);

  const [showLogModal, setShowLogModal] = useState(false);
  const [showCvModal, setShowCvModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newProcName, setNewProcName] = useState('');
  const [newProcRole, setNewProcRole] = useState('Independent');

  const [profileForm, setProfileForm] = useState({
    name: userProfile?.name || 'Dr. Aarav Sharma',
    role: userProfile?.role || 'JR-2 Resident · MAMC',
    college: userProfile?.college || 'Maulana Azad Medical College (MAMC), New Delhi',
    nmcNumber: userProfile?.nmcNumber || 'DMC/R/142981',
    abdmId: userProfile?.abdmId || 'aarav.sharma@hpid.abdm'
  });

  useEffect(() => {
    if (userProfile) {
      setProfileForm({
        name: userProfile.name || 'Dr. Aarav Sharma',
        role: userProfile.role || 'JR-2 Resident · MAMC',
        college: userProfile.college || 'Maulana Azad Medical College (MAMC), New Delhi',
        nmcNumber: userProfile.nmcNumber || 'DMC/R/142981',
        abdmId: userProfile.abdmId || 'aarav.sharma@hpid.abdm'
      });
    }
  }, [userProfile]);

  const handleAddProcedure = (e) => {
    e.preventDefault();
    if (!newProcName.trim()) return;
    setProcedures(prev => [{ name: newProcName.trim(), count: '1', type: newProcRole, verified: true }, ...prev]);
    setShowLogModal(false);
    setNewProcName('');
    onToast({
      type: 'success',
      title: 'Procedure Logged in e-Logbook',
      message: `Registered "${newProcName}" under supervisor Dr. S. K. Rao (DMC/R/08214).`
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const initials = profileForm.name
      .split(' ')
      .map(n => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    const updated = {
      ...userProfile,
      ...profileForm,
      initials: initials || 'MD'
    };

    onUpdateProfile(updated);
    setShowEditModal(false);
    onToast({
      type: 'success',
      title: 'Profile Updated',
      message: `Verified Medical Passport updated for ${updated.name}.`
    });
  };

  return (
    <div className="space-y-5">
      {/* Credential Smartcard Hero */}
      <div className="clinical-card relative overflow-hidden p-6">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-sky-500 to-violet-500" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-700 text-white font-black text-2xl flex items-center justify-center flex-shrink-0 border-2 border-emerald-400/50 shadow-md">
              {userProfile?.initials || 'AS'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                  {userProfile?.name || 'Dr. Aarav Sharma, MBBS'}
                </h2>
                <button
                  onClick={() => setShowEditModal(true)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/[0.08] text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  title="Edit Profile"
                >
                  <Edit3 size={14} />
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {userProfile?.role || 'Senior Resident (JR-2) · MAMC'} · {userProfile?.college}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck size={11} /> NMC: {userProfile?.nmcNumber || 'DMC/R/142981'}
                </span>
                <span className="text-[10px] font-mono font-bold bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/25 px-2.5 py-0.5 rounded-full">
                  ABDM: {userProfile?.abdmId || 'aarav.sharma@hpid.abdm'}
                </span>
                <span className="text-[10px] font-mono font-bold bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/25 px-2.5 py-0.5 rounded-full">
                  DigiLocker Synced
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="text-center px-3 border-r border-slate-200 dark:border-white/[0.08]">
              <p className="font-mono font-extrabold text-2xl text-emerald-600 dark:text-emerald-400">{userProfile?.score || 785}</p>
              <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">Career Score</p>
            </div>
            <div className="text-center px-3">
              <p className="font-mono font-extrabold text-2xl text-amber-600 dark:text-amber-400">{credits}</p>
              <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">Pulse Credits</p>
            </div>
            <div className="flex items-center gap-2">
              {onNavigate && (
                <button
                  onClick={() => onNavigate('scopes')}
                  className="px-3.5 py-2 bg-sky-500/12 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/25 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <FileBarChart2 size={14} />
                  <span>Scopes Report</span>
                </button>
              )}
              <button
                onClick={() => setShowCvModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Printer size={14} />
                <span>Export Verified CV</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 3-Node Timeline */}
        <div className="clinical-card p-5 space-y-4">
          <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Clock size={16} className="text-emerald-500" />
            <span>Verified Career Timeline (3 Milestones)</span>
          </h3>

          <div className="space-y-4 text-xs border-l-2 border-emerald-500/30 pl-4 ml-2">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <p className="font-bold text-slate-900 dark:text-slate-100">Postgraduate Residency (MD Internal Medicine)</p>
              <p className="text-slate-600 dark:text-slate-400">{userProfile?.college || 'MAMC & Lok Nayak Hospital, New Delhi'}</p>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold">2026 – Present · State Council Verified</span>
            </div>

            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-sky-500" />
              <p className="font-bold text-slate-900 dark:text-slate-100">Compulsory Rotatory Residential Internship (CRRI)</p>
              <p className="text-slate-600 dark:text-slate-400">Teaching Hospital &amp; Emergency Triage Center · 12 Rotations</p>
              <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-bold">2025 – 2026 · DigiLocker Verified</span>
            </div>

            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-400" />
              <p className="font-bold text-slate-900 dark:text-slate-100">MBBS with Distinction</p>
              <p className="text-slate-600 dark:text-slate-400">Gold Medal Pharmacology · 3x ICMR-STS Grantee</p>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 font-semibold">2020 – 2025 · DigiLocker Verified</span>
            </div>
          </div>
        </div>

        {/* Procedure Logbook */}
        <div className="clinical-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FileText size={16} className="text-sky-500" />
              <span>NMC Procedure Logbook ({procedures.length} Entries)</span>
            </h3>
            <button
              onClick={() => setShowLogModal(true)}
              className="px-2.5 py-1 text-xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white rounded-lg flex items-center gap-1 transition-colors border border-emerald-500/25"
            >
              <Plus size={13} />
              <span>Log Procedure</span>
            </button>
          </div>

          <div className="space-y-2">
            {procedures.map((p, i) => (
              <div
                key={i}
                className="p-2.5 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] rounded-xl flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-200">{p.name}</span>
                <span className="font-mono text-[10px] font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                  {p.count} · {p.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.07] pb-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Edit Medical Practitioner Profile</h3>
              <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Full Name (with Title)</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Designation &amp; Institution</label>
                <input
                  type="text"
                  value={profileForm.role}
                  onChange={e => setProfileForm({ ...profileForm, role: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Medical College / Hospital</label>
                <input
                  type="text"
                  value={profileForm.college}
                  onChange={e => setProfileForm({ ...profileForm, college: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-mono font-bold uppercase text-slate-400">NMC / State Reg No</label>
                  <input
                    type="text"
                    value={profileForm.nmcNumber}
                    onChange={e => setProfileForm({ ...profileForm, nmcNumber: e.target.value })}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono font-bold uppercase text-slate-400">ABDM Health ID</label>
                  <input
                    type="text"
                    value={profileForm.abdmId}
                    onChange={e => setProfileForm({ ...profileForm, abdmId: e.target.value })}
                    className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log Procedure Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.07] pb-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Log Clinical Procedure</h3>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddProcedure} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Procedure Title</label>
                <input
                  type="text"
                  placeholder="e.g. Arterial Cannulation, Ascitic Tap..."
                  value={newProcName}
                  onChange={e => setNewProcName(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Supervision Level</label>
                <select
                  value={newProcRole}
                  onChange={e => setNewProcRole(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                >
                  <option value="Independent">Independent</option>
                  <option value="Supervised">Supervised</option>
                  <option value="Observed">Observed</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-sm"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CV Preview Modal */}
      {showCvModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white text-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 text-xs font-sans">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Official Verified Medical CV</h3>
                <p className="text-[10px] text-emerald-700 font-mono">ERAS &amp; NMC Format · SHA-256 Verified</p>
              </div>
              <button onClick={() => setShowCvModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 uppercase">{userProfile?.name || 'DR. AARAV SHARMA, MBBS'}</h4>
                <p className="text-slate-600">{userProfile?.role || 'Junior Resident, MD Internal Medicine · MAMC New Delhi'}</p>
                <p className="text-[10px] text-slate-500 font-mono">NMC Reg: {userProfile?.nmcNumber || 'DMC/R/142981'} · ABDM ID: {userProfile?.abdmId || 'aarav.sharma@hpid.abdm'}</p>
              </div>

              <div>
                <h5 className="font-bold text-[11px] uppercase tracking-wider text-slate-400 border-b pb-1">Residency &amp; Training</h5>
                <p className="mt-1 font-semibold text-slate-800">MD Internal Medicine (2026–Present)</p>
                <p className="text-slate-600">{userProfile?.college || 'Maulana Azad Medical College & Lok Nayak Hospital, New Delhi'}</p>
              </div>

              <div>
                <h5 className="font-bold text-[11px] uppercase tracking-wider text-slate-400 border-b pb-1">Research &amp; Publications</h5>
                <p className="mt-1 text-slate-800">• Co-Investigator: Multi-Center Stroke Thrombolysis Registry (NIMHANS/MAMC)</p>
                <p className="text-slate-800">• 3x ICMR Short-Term Studentship (STS) Awardee</p>
              </div>

              <div>
                <h5 className="font-bold text-[11px] uppercase tracking-wider text-slate-400 border-b pb-1">Logged Clinical Procedures</h5>
                <p className="mt-1 text-slate-800">{procedures.length} verified procedures recorded in NMC e-Logbook.</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t">
              <button
                onClick={() => setShowCvModal(false)}
                className="px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm"
              >
                <Printer size={13} />
                <span>Print Dossier</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
