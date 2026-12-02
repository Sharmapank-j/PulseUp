import React, { useState } from 'react';
import {
  FlaskConical,
  ShieldCheck,
  Award,
  Search,
  Lock,
  Plus,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';

export default function ResearchHubView({ onToast, onAddCredits }) {
  const [journalQuery, setJournalQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState(3);
  const [bounties, setBounties] = useState([
    {
      id: 1,
      title: 'Kaplan-Meier Survival Analysis in R',
      desc: 'Evaluate 90-day modified Rankin Scale (mRS) outcomes in thrombolyzed patients. Deliverable: reproducible R script + high-res forest plot.',
      credits: 250,
      claimed: false,
    },
    {
      id: 2,
      title: 'Medical Line-Editing & Vancouver Citation Scrub',
      desc: 'Introduction & Discussion sections (3,200 words) requiring native English academic proofing and verification against Lancet guidelines.',
      credits: 120,
      claimed: false,
    }
  ]);

  const milestones = [
    { label: 'Protocol', sub: 'CTRI Reg.', detail: 'Protocol locked & registered under CTRI/2026/08/001234', done: true },
    { label: 'IEC Cleared', sub: 'MAMC + KEM', detail: 'Institutional Ethics Clearance co-signed by MAMC & KEM boards', done: true },
    { label: 'Data Collection', sub: '214 / 250', detail: '214 of 250 stroke thrombolysis cases scrubbed & validated', done: true },
    { label: 'Analysis', sub: 'R + SPSS', detail: 'Survival regression & subgroup confidence intervals in progress', done: false, active: true },
    { label: 'Manuscript', sub: 'Draft v1', detail: 'CRediT contributor sign-off & STROBE Item 13 checklist verification', done: false },
    { label: 'Submitted', sub: 'Lancet RH', detail: 'Editorial Manager bundle & SHA-256 authorship certificate', done: false },
  ];

  const journals = [
    { name: 'Lancet Regional Health — Southeast Asia', if: '8.5', q: 'Scopus Q1', speed: '28d review', status: 'NMC Approved', risk: 'safe' },
    { name: 'Stroke — American Heart Association', if: '7.7', q: 'MEDLINE Q1', speed: '35d review', status: 'NMC Approved', risk: 'safe' },
    { name: 'International Journal of Stroke', if: '6.0', q: 'WSO Q1', speed: '21d review', status: 'NMC Approved', risk: 'safe' },
    { name: 'International Journal of Emerging Medical Sciences', if: 'Fake 4.2', q: 'Not Indexed', speed: '48h instant', status: 'Predatory Alert', risk: 'danger' },
  ];

  const filteredJournals = journals.filter(j =>
    j.name.toLowerCase().includes(journalQuery.toLowerCase())
  );

  const handleClaim = (bounty) => {
    setBounties(prev => prev.map(b => b.id === bounty.id ? { ...b, claimed: true } : b));
    onAddCredits(bounty.credits);
    onToast({
      type: 'success',
      title: 'Bounty Claimed',
      message: `Allocated +${bounty.credits} Pulse Credits for "${bounty.title}". Milestone escrow unlocked.`
    });
  };

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="Multi-Center Clinical Registry"
        title="Multi-Center Stroke Thrombolysis Registry"
        subtitle="PI: Dr. Vikram Nair (NIMHANS) · Target Journal: Lancet Regional Health — Southeast Asia (IF 8.5)"
        icon={FlaskConical}
        accent="blue"
        stats={[
          { label: 'Progress', value: '68%', color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Milestones', value: '3 / 5', color: 'text-sky-600 dark:text-sky-400' },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] font-mono font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <CheckCircle2 size={13} /> CTRI/2026/08/001234
            </span>
            <span className="text-[11px] font-mono font-bold bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/25 px-3 py-1.5 rounded-xl">
              IEC Cleared
            </span>
          </div>
        }
      >
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-300">Sprint Delivery Completion</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">68% · 214 / 250 Cohort Extracted</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full" style={{ width: '68%' }} />
          </div>
        </div>
      </WorkstationHeader>

      {/* Interactive Manuscript Milestone Timeline */}
      <div className="clinical-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Manuscript Pipeline Milestones</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Click any milestone stage to inspect compliance checklist &amp; deliverables
            </p>
          </div>
          <span className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-300 bg-sky-500/12 border border-sky-500/25 px-2.5 py-0.5 rounded-full">
            Stage {selectedStage + 1} / {milestones.length}
          </span>
        </div>

        <div className="relative pt-1">
          <div className="hidden sm:block absolute top-5 left-4 right-4 h-0.5 bg-slate-200 dark:bg-white/[0.08]" />
          <div className="hidden sm:block absolute top-5 left-4 h-0.5 bg-emerald-500 transition-all" style={{ width: '56%' }} />

          <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
            {milestones.map((ms, i) => {
              const isSelected = selectedStage === i;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSelectedStage(i);
                    onToast({ type: 'info', title: `Stage ${i + 1}: ${ms.label}`, message: ms.detail });
                  }}
                  className="flex flex-col items-center gap-1.5 group focus:outline-none"
                >
                  <div className={`relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                    ms.done
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : ms.active
                      ? 'bg-white dark:bg-[#0C1220] border-sky-500 text-sky-600 dark:text-sky-400 ring-4 ring-sky-500/20'
                      : 'bg-white dark:bg-[#0C1220] border-slate-300 dark:border-white/20 text-slate-400'
                  } ${isSelected ? 'scale-110' : 'group-hover:scale-105'}`}>
                    {ms.done ? '✓' : i + 1}
                  </div>
                  <p className={`text-[10.5px] font-bold leading-tight ${
                    ms.done ? 'text-emerald-700 dark:text-emerald-400' : ms.active ? 'text-sky-600 dark:text-sky-400' : 'text-slate-500'
                  }`}>{ms.label}</p>
                  <p className="text-[9.5px] font-mono text-slate-400">{ms.sub}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] text-xs flex items-center justify-between gap-2">
          <span className="text-slate-700 dark:text-slate-300">
            <strong className="font-mono text-emerald-600 dark:text-emerald-400 mr-1.5">[{milestones[selectedStage].label}]</strong>
            {milestones[selectedStage].detail}
          </span>
        </div>
      </div>

      {/* CRediT Authorship Matrix Table */}
      <div className="clinical-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              CRediT Authorship Matrix (Cryptographically Sealed)
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Contributor Roles Taxonomy mapped under ICMJE guidelines with SHA-256 multi-sig consensus.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToast({ type: 'info', title: 'CRediT Role Assigned', message: 'Added collaborator: Dr. Marcus Vance with Writing - Review role.' })}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/[0.08] transition-colors flex items-center gap-1.5"
            >
              <Plus size={14} />
              <span>Add Contributor</span>
            </button>
            <button
              onClick={() => onToast({ type: 'success', title: 'Authorship Locked', message: 'Authorship order locked with SHA-256 multi-sig consensus.' })}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 flex items-center gap-1.5"
            >
              <Lock size={13} />
              <span>Order Locked</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200/80 dark:border-white/[0.07] rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/[0.07] text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
              <tr>
                <th className="p-3">Contributor</th>
                <th className="p-3">CRediT Roles</th>
                <th className="p-3">Milestone Progress</th>
                <th className="p-3">Rank</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
              <tr className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="p-3">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Dr. Vikram Nair</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">NIMHANS Bengaluru</div>
                </td>
                <td className="p-3">
                  <span className="text-[10px] font-semibold bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20 px-2.5 py-0.5 rounded-full">
                    Conceptualization · Supervision
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }} />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">100%</span>
                  </div>
                </td>
                <td className="p-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">1st (Lead)</td>
                <td className="p-3 text-right">
                  <span className="text-[10px] font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                    Signed
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="p-3">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Dr. Aarav Sharma</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">MAMC New Delhi</div>
                </td>
                <td className="p-3">
                  <span className="text-[10px] font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 px-2.5 py-0.5 rounded-full">
                    Data Curation · Investigation
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '85.6%' }} />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">85.6%</span>
                  </div>
                </td>
                <td className="p-3 font-mono font-bold text-sky-600 dark:text-sky-400">2nd</td>
                <td className="p-3 text-right">
                  <span className="text-[10px] font-semibold bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/25 px-2.5 py-0.5 rounded-full">
                    In Progress
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02]">
                <td className="p-3">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">Dr. Priya Verma</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">KEM Hospital Mumbai</div>
                </td>
                <td className="p-3">
                  <span className="text-[10px] font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
                    Formal Analysis · Software
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '45%' }} />
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">45%</span>
                  </div>
                </td>
                <td className="p-3 font-mono font-bold text-slate-500 dark:text-slate-400">3rd</td>
                <td className="p-3 text-right">
                  <span className="text-[10px] font-semibold bg-slate-200 dark:bg-white/[0.08] text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-full">
                    Queued
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bounties & Anti-Predatory Journal Shield */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Award size={16} className="text-amber-500" />
              <span>Biostatistics &amp; Proofing Bounties</span>
            </h3>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-semibold">Peer Reward Engine</span>
          </div>

          <div className="space-y-2.5">
            {bounties.map(b => (
              <div
                key={b.id}
                className="p-4 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] rounded-xl flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{b.title}</h4>
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400 text-xs">+{b.credits} PC</span>
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{b.desc}</p>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => handleClaim(b)}
                    disabled={b.claimed}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                      b.claimed
                        ? 'bg-slate-200 dark:bg-white/[0.08] text-slate-400 cursor-not-allowed'
                        : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 hover:bg-emerald-600 hover:text-white'
                    }`}
                  >
                    {b.claimed ? 'Claimed ✓' : 'Claim Bounty'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-600 dark:text-emerald-400" />
              <span>Anti-Predatory Journal Shield</span>
            </h3>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-mono font-bold bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
              UGC-CARE Whitelist
            </span>
          </div>

          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Check journal name or ISSN..."
              value={journalQuery}
              onChange={(e) => setJournalQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-2">
            {filteredJournals.map((j, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/70 dark:border-white/[0.06] rounded-xl flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100 text-xs">{j.name}</p>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{j.q} · {j.speed}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <span className="font-mono font-bold text-[10.5px] text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                    IF {j.if}
                  </span>
                  <span className={`text-[9.5px] font-mono font-bold ${j.risk === 'danger' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                    {j.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-700 dark:text-rose-300 text-[11px]">
            <AlertTriangle size={14} className="flex-shrink-0 text-rose-500" />
            <span>4 predatory journals targeting Indian thesis papers flagged this week under NMC 2023 regulations.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
