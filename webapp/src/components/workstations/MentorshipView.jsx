import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Play,
  Pause,
  Star,
  Plus,
  X,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';

export default function MentorshipView({ onToast }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioSeconds, setAudioSeconds] = useState(15);
  const [showSbarModal, setShowSbarModal] = useState(false);
  const [sbarForm, setSbarForm] = useState({ s: '', b: '', a: '', r: '', mentor: 'Prof. Dr. Priya Ramaswamy' });

  const totalAudioSeconds = 108; // 1:48

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setAudioSeconds(prev => {
        if (prev + 1 >= totalAudioSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const formatSecs = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const playbackRatio = audioSeconds / totalAudioSeconds;

  const mentors = [
    { name: 'Prof. Dr. Priya Ramaswamy', role: 'Chief of Neurosurgery · Manipal Hospitals', rating: '4.9', reviews: 127, sla: '48h SLA', fee: 150 },
    { name: 'Dr. Anand Mehta, DM', role: 'Cardiologist · AIIMS Delhi', rating: '4.8', reviews: 84, sla: '72h SLA', fee: 100 },
    { name: 'Dr. Sunita Krishnan, MD', role: 'Pediatric Intensivist · KMC Manipal', rating: '4.9', reviews: 62, sla: '48h SLA', fee: 75 },
  ];

  const handleToggleAudio = () => {
    setIsPlaying(!isPlaying);
    onToast({
      type: 'info',
      title: !isPlaying ? 'Playing Voice Memo' : 'Playback Paused',
      message: !isPlaying ? 'Playing 1:48 clinical advice audio memo from Prof. Dr. Priya Ramaswamy.' : 'Audio memo paused.'
    });
  };

  const handleSbarSubmit = (e) => {
    e.preventDefault();
    if (!sbarForm.s.trim()) {
      onToast({ type: 'error', title: 'Missing Situation', message: 'Please enter the core Situation question.' });
      return;
    }
    setShowSbarModal(false);
    onToast({
      type: 'success',
      title: 'SBAR Ticket Dispatched',
      message: `Escrow locked (150 PC) · Query submitted to ${sbarForm.mentor} under 48h SLA.`
    });
  };

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="Async Clinical Triage"
        title="Async Mentorship Triage (SBAR Protocol)"
        subtitle="SLA-governed voice memos, structured Situation-Background-Assessment-Recommendation tickets, and verified Indian faculty."
        icon={MessageSquare}
        accent="amber"
        stats={[
          { label: 'Active Queue', value: '1', color: 'text-amber-600 dark:text-amber-400' },
          { label: 'Mean SLA', value: '31h', color: 'text-emerald-600 dark:text-emerald-400' },
        ]}
        actions={
          <button
            onClick={() => setShowSbarModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Plus size={14} />
            <span>Open SBAR Ticket</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active Tickets Queue */}
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare size={16} className="text-emerald-500" />
              <span>Active Tickets</span>
            </h3>
            <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300 font-bold bg-amber-500/12 border border-amber-500/25 px-2.5 py-0.5 rounded-full">
              1 Unread Memo
            </span>
          </div>

          <div className="p-4 bg-slate-50/90 dark:bg-white/[0.025] border-l-4 border-l-amber-500 border border-slate-200/80 dark:border-white/[0.07] rounded-xl space-y-3">
            <div className="flex justify-between items-start gap-2">
              <div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                  Oxford Neurosurgery Fellowship SOP Review
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                  Prof. Dr. Priya Ramaswamy · 150 PC Escrowed
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                Responded
              </span>
            </div>

            {/* Interactive Audio Waveform Player */}
            <div className="p-3 bg-white dark:bg-[#0C1220] border border-slate-200 dark:border-white/[0.08] rounded-xl flex items-center gap-3">
              <button
                onClick={handleToggleAudio}
                className="w-8 h-8 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold flex items-center justify-center flex-shrink-0 hover:scale-105 transition-all shadow-sm"
                aria-label={isPlaying ? 'Pause audio memo' : 'Play audio memo'}
              >
                {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
              </button>

              <div className="flex-1 flex items-center gap-1 h-7">
                {[12, 18, 8, 22, 14, 20, 10, 16, 24, 12, 18, 8, 14, 22, 11, 17, 13, 19, 10, 15].map((h, i, arr) => {
                  const barFraction = i / arr.length;
                  const isPlayed = barFraction <= playbackRatio;
                  return (
                    <div
                      key={i}
                      onClick={() => setAudioSeconds(Math.round(barFraction * totalAudioSeconds))}
                      className={`flex-1 rounded-full cursor-pointer transition-all ${
                        isPlayed
                          ? 'bg-emerald-500'
                          : isPlaying
                          ? 'bg-slate-300 dark:bg-white/[0.25]'
                          : 'bg-slate-200 dark:bg-white/[0.15]'
                      }`}
                      style={{ height: `${h}px` }}
                    />
                  );
                })}
              </div>

              <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 flex-shrink-0">
                {formatSecs(audioSeconds)} / 1:48
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px]">
              <span className="text-slate-500 dark:text-slate-400 font-mono">SLA Fulfilled in 31 Hours</span>
              <button
                onClick={() => onToast({ type: 'success', title: 'Feedback Submitted', message: '5-star rating submitted and 150 PC escrow released.' })}
                className="px-3 py-1.5 text-[11px] font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors border border-emerald-500/25"
              >
                Rate &amp; Release Escrow
              </button>
            </div>
          </div>
        </div>

        {/* Mentor Directory */}
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Verified Consultant Mentors
            </h3>
            <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">NMC Registered</span>
          </div>

          <div className="space-y-2.5">
            {mentors.map((m, i) => (
              <div
                key={i}
                onClick={() => {
                  setSbarForm(f => ({ ...f, mentor: m.name }));
                  setShowSbarModal(true);
                }}
                className="p-3.5 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl flex items-center justify-between cursor-pointer hover:border-emerald-500/45 transition-all text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100 text-xs">{m.name}</p>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400">{m.role}</p>
                  <div className="flex gap-2 mt-1.5 text-[10px] font-mono">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">{m.sla}</span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold">{m.fee} PC Escrow</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {m.rating} <Star size={12} className="fill-amber-400 text-amber-400" />
                  </span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{m.reviews} reviews</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SBAR Ticket Modal */}
      {showSbarModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-3">
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Open Clinical SBAR Ticket</h3>
                <p className="text-[11px] font-mono text-slate-400">Recipient: {sbarForm.mentor}</p>
              </div>
              <button onClick={() => setShowSbarModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSbarSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">S — Situation (Core Query)</label>
                <input
                  type="text"
                  placeholder="e.g. Guidance needed on matching Neurosurgery fellowship in UK..."
                  value={sbarForm.s}
                  onChange={e => setSbarForm({ ...sbarForm, s: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-sky-500">B — Background (Clinical/Academic)</label>
                <textarea
                  rows={2}
                  placeholder="e.g. 2nd year resident at MAMC. 2 published papers in indexed journals..."
                  value={sbarForm.b}
                  onChange={e => setSbarForm({ ...sbarForm, b: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-amber-500">A — Assessment (Your Analysis)</label>
                <input
                  type="text"
                  placeholder="e.g. Considering applying for GMC sponsored route or MRCS Part B..."
                  value={sbarForm.a}
                  onChange={e => setSbarForm({ ...sbarForm, a: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-violet-500">R — Recommendation (Guidance Requested)</label>
                <input
                  type="text"
                  placeholder="e.g. Please critique my SOP draft and suggest 2 UK hospitals..."
                  value={sbarForm.r}
                  onChange={e => setSbarForm({ ...sbarForm, r: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowSbarModal(false)}
                  className="px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-sm"
                >
                  Lock Escrow &amp; Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
