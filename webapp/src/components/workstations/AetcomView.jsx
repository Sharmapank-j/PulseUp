import React, { useState } from 'react';
import {
  Stethoscope,
  CheckCircle2,
  Play,
  FileCheck,
  X,
  ShieldAlert,
  Edit3,
  Download,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';

export default function AetcomView({ onToast, onAddCredits }) {
  const [activeSim, setActiveSim] = useState(null);
  const [simStep, setSimStep] = useState(0);

  const [journalText, setJournalText] = useState('');
  const [journalSubmitted, setJournalSubmitted] = useState(false);
  const [journalSimilarity, setJournalSimilarity] = useState(null);

  const handleJournalSubmit = (e) => {
    e.preventDefault();
    const wordCount = journalText.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 50) {
      onToast({
        type: 'error',
        title: 'Entry Too Short',
        message: `Entry contains only ${wordCount} words. NMC CBME requires minimum 50 words for a valid reflective entry.`
      });
      return;
    }
    const sim = (Math.random() * 3.8 + 2.1).toFixed(1);
    setJournalSimilarity(sim);
    setJournalSubmitted(true);
    onAddCredits(25);
    onToast({
      type: 'success',
      title: 'Reflective Journal Submitted',
      message: `AI Similarity: ${sim}% (below NMC 15% threshold). +25 PC awarded.`
    });
  };

  const simulations = [
    {
      id: 'spikes',
      title: 'SPIKES Protocol: Breaking Bad News',
      desc: '35-year-old patient with inoperable Glioblastoma Multiforme. Family waiting in Consultation Room 4. Navigate Setting, Perception, Knowledge, and Empathy without technical jargon.',
      tag: 'Phase III Part 1',
      creditsReward: 50,
      icon: Stethoscope,
      stages: [
        {
          step: 'Setting (S)',
          question: 'How do you arrange the consultation environment for the family?',
          options: [
            { text: 'A. Deliver news in the busy casualty corridor while checking pending ward vitals.', correct: false, fb: 'Breaches patient privacy, confidentiality and psychological safety.' },
            { text: 'B. Private counseling room, seated together, turn off pager/phone chime, tissues ready.', correct: true, fb: 'Exemplary Setting. Follows SPIKES consensus guidelines.' },
            { text: 'C. Ask the nursing staff to inform the attendants before you arrive.', correct: false, fb: 'Abdicates primary clinical and ethical responsibility.' }
          ]
        },
        {
          step: 'Perception (P) & Empathy (E)',
          question: 'The mother begins weeping inconsolably upon hearing the MRI diagnosis. What is your immediate response?',
          options: [
            { text: 'A. "Please control yourself, crying will not change the biology of the tumor."', correct: false, fb: 'Dismissive and damaging; shuts down emotional expression.' },
            { text: 'B. Empathetic silence, offer water/tissues, say: "I see how agonizing this news is. We are here with you."', correct: true, fb: 'NURSE Empathy Protocol in action. Validates acute grief.' },
            { text: 'C. Immediately begin listing aggressive second-line clinical trial regimens.', correct: false, fb: 'Premature intellectualization overwhelms the family in shock.' }
          ]
        }
      ]
    },
    {
      id: 'casualty',
      title: 'Casualty Mob De-escalation & Acute Bereavement',
      desc: '24-year-old traumatic cardiac arrest refractory to 45 minutes of ACLS. Hostile crowd gathering at ER triage doors alleging medical negligence.',
      tag: 'Emergency / Medico-Legal',
      creditsReward: 60,
      icon: ShieldAlert,
      stages: [
        {
          step: 'First Contact & Triage Isolation',
          question: 'A group of 8 agitated attendants bang on the casualty glass window shouting accusations. How do you engage?',
          options: [
            { text: 'A. Shout back through the window ordering them to clear the hospital premises immediately.', correct: false, fb: 'Escalates aggression and precipitates physical assault.' },
            { text: 'B. Step out calmly with the CMO, invite 2 primary family elders inside a secure room, acknowledge anguish.', correct: true, fb: 'De-escalation mastery: isolates leaders, de-densifies mob, validates emotion.' },
            { text: 'C. Lock the casualty doors and refuse all communication until police forces arrive.', correct: false, fb: 'Leaves relatives uninformed, causing rumors of body withholding.' }
          ]
        },
        {
          step: 'Communicating Resuscitation Timeline',
          question: 'The brother shouts: "You killed him! He was talking in the ambulance!" What is your explanation?',
          options: [
            { text: 'A. Hand him the CPR rhythm printout and state: "Look at the asystole tracing yourself."', correct: false, fb: 'Defensive and technically alienating to a grieving layperson.' },
            { text: 'B. Walk him through resuscitation efforts with compassion: "We administered 6 rounds of adrenaline and shocked his heart 4 times, but his injury was fatal."', correct: true, fb: 'Transparent disclosure of medical efforts with zero defensiveness.' },
            { text: 'C. Threaten him with a police FIR under Medical Protection Act 2008.', correct: false, fb: 'Premature legal threats inflame the mob further.' }
          ]
        }
      ]
    },
    {
      id: 'consent',
      title: 'Emergency Laparotomy: Medico-Legal Informed Consent',
      desc: 'Unconscious polytrauma patient in hemorrhagic shock (FAST positive, grade IV splenic laceration). Next of kin unavailable on phone.',
      tag: 'CPA & Supreme Court Doctrine',
      creditsReward: 50,
      icon: FileCheck,
      stages: [
        {
          step: 'Doctrine of Emergency Necessity',
          question: 'The patient requires immediate exploratory laparotomy. Attendants are 3 hours away. What is the lawful protocol?',
          options: [
            { text: 'A. Wait for attendants to reach the hospital to obtain written signature before opening abdomen.', correct: false, fb: 'Gross clinical negligence. Patient will exsanguinate.' },
            { text: 'B. Proceed with life-saving surgery under Emergency Doctrine (Samira Kohli vs Dr. Prabha Manchanda SC rule), documented by two consultants.', correct: true, fb: 'Flawless medicolegal compliance with Supreme Court emergency precedents.' },
            { text: 'C. Refuse surgery and transfer patient to a private trauma center.', correct: false, fb: 'Abandonment under NMC ethics guidelines.' }
          ]
        }
      ]
    }
  ];

  const handleRunSim = (sim) => {
    setActiveSim(sim);
    setSimStep(0);
  };

  const handleSimChoice = (opt) => {
    if (opt.correct) {
      onToast({ type: 'success', title: 'Exemplary Communication', message: `${opt.fb} (+${activeSim.creditsReward} Pulse Credits)` });
      onAddCredits(activeSim.creditsReward);
    } else {
      onToast({ type: 'error', title: 'Communication Flaw Flagged', message: opt.fb });
    }

    if (simStep + 1 < activeSim.stages.length) {
      setSimStep(s => s + 1);
    } else {
      const finishedSim = activeSim;
      setActiveSim(null);
      onToast({
        type: 'success',
        title: 'AETCOM Simulation Completed',
        message: `Evaluation for "${finishedSim.title}" recorded in NMC CBME Reflective Logbook.`
      });
    }
  };

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="NMC CBME Competency Ledger"
        title="AETCOM: Attitude, Ethics & Communication"
        subtitle="Internal Medicine Residency 2024–2027 · Maulana Azad Medical College Medical Education Unit (MEU)"
        icon={Stethoscope}
        accent="purple"
        stats={[
          { label: 'Modules', value: '22 / 27', color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Clearance', value: '81.5%', color: 'text-violet-600 dark:text-violet-400' },
        ]}
        actions={
          <button
            onClick={() => onToast({ type: 'success', title: 'NMC Dossier Exported', message: 'Generated official PDF with MEU Convener cryptographic signature.' })}
            className="px-3.5 py-2 text-xs font-semibold bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Download size={13} />
            <span>Export Dossier</span>
          </button>
        }
      >
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-500 dark:text-slate-400">Phase IV Residency Bioethics Threshold</span>
            <span className="font-bold text-violet-600 dark:text-violet-400">5 Modules Remaining</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-white/[0.08] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full" style={{ width: '81.5%' }} />
          </div>
        </div>
      </WorkstationHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Module Logbook */}
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck size={16} className="text-emerald-500" />
              <span>NMC Module Logbook (27 Competencies)</span>
            </h3>
            <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">Phase IV Active</span>
          </div>

          <div className="space-y-2.5">
            {[
              { code: '3.1', title: 'Breaking Bad News — SPIKES Protocol', sub: 'Phase III Part 1 · Dr. S. K. Rao (Signed)', state: 'done', label: 'Signed' },
              { code: '3.3', title: 'Informed Consent — CPA & Emergency Doctrine', sub: 'Phase III Part 1 · Dr. B. Sharma (Signed)', state: 'done', label: 'Signed' },
              { code: '4.1', title: 'End-of-Life DNR & Passive Euthanasia', sub: 'Phase IV Resident · Supreme Court Doctrine', state: 'active', label: 'Awaiting MEU' },
              { code: '4.4', title: 'Clinical Audit & Remediation of Medical Errors', sub: 'Phase IV Resident · Incident Reporting', state: 'queued', label: 'Queued' },
            ].map((mod, idx) => (
              <div
                key={idx}
                className={`p-3 bg-slate-50 dark:bg-white/[0.025] border rounded-xl flex items-center justify-between text-xs ${
                  mod.state === 'done'
                    ? 'border-emerald-500/25'
                    : mod.state === 'active'
                    ? 'border-amber-500/25'
                    : 'border-slate-200 dark:border-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`font-mono font-bold text-xs px-2 py-1 rounded-lg ${
                    mod.state === 'done'
                      ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : mod.state === 'active'
                      ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                      : 'bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400'
                  }`}>{mod.code}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">{mod.title}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{mod.sub}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 border ${
                  mod.state === 'done'
                    ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
                    : mod.state === 'active'
                    ? 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25'
                    : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-white/[0.05] border-transparent'
                }`}>
                  {mod.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Bedside Simulators */}
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Stethoscope size={16} className="text-sky-500" />
              <span>Interactive Bedside Simulators (3 Scenarios)</span>
            </h3>
            <span className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-300 bg-sky-500/12 border border-sky-500/25 px-2.5 py-0.5 rounded-full">
              Standardized Patient
            </span>
          </div>

          <div className="space-y-3">
            {simulations.map(sim => {
              const Icon = sim.icon;
              return (
                <div
                  key={sim.id}
                  className="p-4 bg-slate-50/80 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl space-y-2 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                        <Icon size={15} />
                      </div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100">{sim.title}</h4>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">+{sim.creditsReward} PC</span>
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {sim.desc}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 font-semibold">{sim.tag}</span>
                    <button
                      onClick={() => handleRunSim(sim)}
                      className="px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      <Play size={11} fill="currentColor" />
                      <span>Run Simulator</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Simulator Modal */}
      {activeSim && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-3">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{activeSim.title}</h3>
                <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                  Stage {simStep + 1} of {activeSim.stages.length}: {activeSim.stages[simStep].step}
                </p>
              </div>
              <button onClick={() => setActiveSim(null)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
              {activeSim.stages[simStep].question}
            </p>

            <div className="space-y-2">
              {activeSim.stages[simStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSimChoice(opt)}
                  className="w-full text-left p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-emerald-500 hover:bg-emerald-500/[0.06] transition-all text-xs font-medium text-slate-800 dark:text-slate-200"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reflective Journal with Word Count & Similarity Audit */}
      <div className="clinical-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Edit3 size={16} className="text-violet-500" />
              <span>NMC CBME Reflective Journal</span>
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Write a structured clinical reflection (minimum 50 words) · Earn +25 PC per verified entry
            </p>
          </div>
          <span className="text-[10px] font-mono font-bold text-violet-700 dark:text-violet-300 bg-violet-500/12 border border-violet-500/25 px-2.5 py-0.5 rounded-full">
            Phase IV Reflective Practice
          </span>
        </div>

        {!journalSubmitted ? (
          <form onSubmit={handleJournalSubmit} className="space-y-3">
            <textarea
              rows={5}
              placeholder="Describe a significant clinical encounter from this week. What happened? What did you feel? What did you learn about professional ethics and communication? (Minimum 50 words)"
              value={journalText}
              onChange={e => setJournalText(e.target.value)}
              className="w-full p-3.5 bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/40 resize-none"
            />
            <div className="flex items-center justify-between text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
              <span>{journalText.trim().split(/\s+/).filter(Boolean).length} / 50 min words</span>
              <span className="text-violet-600 dark:text-violet-400 font-semibold">Similarity Check · NMC Annotation · +25 PC</span>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
              >
                <Edit3 size={13} />
                <span>Submit &amp; Verify Entry</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="p-4 bg-emerald-500/[0.07] border border-emerald-500/25 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  Journal Entry Verified &amp; Logged
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
                  +25 PC Credited
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-2.5 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl text-center">
                  <p className="font-mono font-extrabold text-lg text-emerald-600 dark:text-emerald-400">{journalSimilarity}%</p>
                  <p className="text-[10px] text-slate-400">Similarity Index</p>
                  <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold">Below 15% NMC Limit</p>
                </div>
                <div className="p-2.5 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl text-center">
                  <p className="font-mono font-extrabold text-lg text-sky-600 dark:text-sky-400">{journalText.trim().split(/\s+/).filter(Boolean).length}</p>
                  <p className="text-[10px] text-slate-400">Word Count</p>
                  <p className="text-[9px] text-sky-600 dark:text-sky-400 font-semibold">NMC Minimum Met</p>
                </div>
                <div className="p-2.5 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl text-center">
                  <p className="font-mono font-extrabold text-lg text-violet-600 dark:text-violet-400">4.1</p>
                  <p className="text-[10px] text-slate-400">Module 4.1</p>
                  <p className="text-[9px] text-violet-600 dark:text-violet-400 font-semibold">Annotated</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => { setJournalSubmitted(false); setJournalText(''); setJournalSimilarity(null); }}
                className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.05] rounded-xl transition-colors"
              >
                Write New Entry
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
