import React, { useState, useEffect } from 'react';
import {
  Target,
  Plus,
  Send,
  X,
  ChevronRight,
  HeartPulse,
  BookOpen,
  Microscope,
  Scissors,
  Dna,
  FileText,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';
import { getLocalClinicalGuidance } from '../../services/aiService';

const SPACE_ICON_MAP = {
  ai_ecg: HeartPulse,
  neet_pg: BookOpen,
  usmle_step2: Dna,
  icmr_sts: Microscope,
  laparo_club: Scissors,
  journal_club: FileText,
};

export default function GoalSpacesView({ onToast }) {
  const [selectedSpaceId, setSelectedSpaceId] = useState('ai_ecg');
  const [activeTab, setActiveTab] = useState('kanban');
  const [chatInput, setChatInput] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [spaces, setSpaces] = useState([
    {
      id: 'ai_ecg',
      title: 'AI ECG Multi-Center Study',
      category: 'Clinical AI Research',
      status: 'Active Sprint',
      statusColor: 'emerald',
      sprintText: 'Week 4 / 12 · Target: JAMA Cardiology',
      membersText: '4 researchers'
    },
    {
      id: 'neet_pg',
      title: 'NEET PG High-Yield 2027',
      category: 'PG Exam Preparation',
      status: 'On Track',
      statusColor: 'emerald',
      sprintText: 'Daily 20 spotters · Saturday Grand Viva Review',
      membersText: '+39 peers'
    },
    {
      id: 'usmle_step2',
      title: 'USMLE Step 2 CK Match 2027',
      category: 'US Residency Pathway',
      status: 'Gated Circle',
      statusColor: 'blue',
      sprintText: 'Verified Step 1 pass required · UWorld QBank blocks',
      membersText: '86 members'
    },
    {
      id: 'icmr_sts',
      title: 'ICMR-STS Protocol Drafting Hub',
      category: 'Research Grant Sprint',
      status: 'Protocol Ready',
      statusColor: 'purple',
      sprintText: 'Standardized STS submission templates & sample size formulas',
      membersText: '12 teams'
    },
    {
      id: 'laparo_club',
      title: 'Laparoscopic Surgery Simulation Club',
      category: 'Surgical Skills',
      status: 'Simulation Active',
      statusColor: 'amber',
      sprintText: 'Peg transfer & intracorporeal knot-tying timed trials',
      membersText: '18 residents'
    },
    {
      id: 'journal_club',
      title: 'Internal Medicine Evidence Journal Club',
      category: 'EBM Rounds',
      status: 'Bi-Weekly',
      statusColor: 'emerald',
      sprintText: 'Critical appraisal of NEJM & Lancet randomized trials',
      membersText: '54 doctors'
    }
  ]);

  const [newSpaceForm, setNewSpaceForm] = useState({
    title: '',
    category: 'Clinical Research',
    sprintText: ''
  });

  const defaultMessages = [
    {
      id: 1,
      sender: 'Dr. Vikram Nair (PI)',
      role: 'Lead',
      avatar: 'VN',
      text: 'Data curation for Cohort A is verified. @Aarav please confirm Batch B de-identification through the DICOM PHI scrubber before Thursday.',
      time: 'Today, 3:42 PM',
      isAi: false,
    },
    {
      id: 2,
      sender: 'Dr. Aarav Sharma (Resident)',
      role: 'You',
      avatar: 'AS',
      text: 'Ran DICOM tag de-identifier on 80 scans. Zero hospital MRNs or patient identifiers remain. Uploading to Vault now.',
      time: 'Today, 4:10 PM',
      isAi: false,
    },
    {
      id: 3,
      sender: 'PulseUp Research Copilot',
      role: 'Verified Reference Engine',
      avatar: 'AI',
      text: 'Automated Protocol Check: Batch B sample size (N=80) achieves 88.4% statistical power for detecting sensitivity delta >= 5% at alpha=0.05. STROBE checklist guidelines verified.',
      time: 'Today, 4:12 PM',
      isAi: true,
    }
  ];

  const defaultTasks = [
    { id: 1, title: 'IEC Ethics Clearance for Site 3 (CMC Vellore)', assignee: 'Dr. Marcus', status: 'todo', tag: 'Overdue', tagColor: 'rose' },
    { id: 2, title: 'Upload De-identified Echo Reports Batch B (80 patients)', assignee: 'Dr. Aarav', status: 'todo', tag: 'Due Friday', tagColor: 'amber' },
    { id: 3, title: 'ECG Waveform Annotation for Cohort A (134 tracings)', assignee: 'Dr. Priya', status: 'review', tag: 'Reviewing', tagColor: 'amber' },
    { id: 4, title: 'PRISMA-P Protocol Registration on PROSPERO', assignee: 'Dr. Vikram', status: 'done', tag: 'Done', tagColor: 'emerald' },
    { id: 5, title: 'Systematic Literature Search (PubMed & Cochrane)', assignee: 'Dr. Aarav', status: 'done', tag: 'Done', tagColor: 'emerald' },
    { id: 6, title: 'Institutional Ethics Clearance — KEM Hospital', assignee: 'Dr. Priya', status: 'done', tag: 'Done', tagColor: 'emerald' }
  ];

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_messages');
      if (saved) return JSON.parse(saved);
    } catch (e) { console.error(e); }
    return defaultMessages;
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_tasks');
      if (saved) return JSON.parse(saved);
    } catch (e) { console.error(e); }
    return defaultTasks;
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_tasks', JSON.stringify(tasks));
    } catch (e) { console.error(e); }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_messages', JSON.stringify(messages));
    } catch (e) { console.error(e); }
  }, [messages]);

  const moveTask = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    onToast({
      type: 'info',
      title: 'Task Transitioned',
      message: `Task moved to ${newStatus === 'done' ? 'Completed' : newStatus === 'review' ? 'In Review' : 'To Do'}.`
    });
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const promptText = chatInput.trim();
    const userMsg = {
      id: Date.now(),
      sender: 'Dr. Aarav Sharma (Resident)',
      role: 'You',
      avatar: 'AS',
      text: promptText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: false,
    };
    const structuredGuide = getLocalClinicalGuidance(promptText, 'research');
    const aiResponse = {
      id: Date.now() + 1,
      sender: 'PulseUp Clinical Reference',
      role: 'ICMR / NMC Knowledge Base',
      avatar: 'AI',
      text: structuredGuide,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: true,
    };
    setMessages(prev => [...prev, userMsg, aiResponse]);
    setChatInput('');
  };

  const handleCreateSpace = (e) => {
    e.preventDefault();
    if (!newSpaceForm.title.trim()) return;

    const newSpace = {
      id: 'space_' + Date.now(),
      title: newSpaceForm.title.trim(),
      category: newSpaceForm.category,
      status: 'Active',
      statusColor: 'emerald',
      sprintText: newSpaceForm.sprintText.trim() || 'New clinical goal space initialized',
      membersText: '1 member'
    };

    setSpaces(prev => [newSpace, ...prev]);
    setSelectedSpaceId(newSpace.id);
    setShowCreateModal(false);
    setNewSpaceForm({ title: '', category: 'Clinical Research', sprintText: '' });
    onToast({
      type: 'success',
      title: 'Goal Space Created',
      message: `"${newSpace.title}" workbench initialized.`
    });
  };

  const currentSpace = spaces.find(s => s.id === selectedSpaceId) || spaces[0];
  const CurrentSpaceIcon = SPACE_ICON_MAP[currentSpace.id] || Target;
  const todoTasks = tasks.filter(t => t.status === 'todo');
  const reviewTasks = tasks.filter(t => t.status === 'review');
  const doneTasks = tasks.filter(t => t.status === 'done');
  const completionPct = Math.round((doneTasks.length / tasks.length) * 100);

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="Multi-Center Sprint Cohorts"
        title="Goal Spaces & Sprint Acceleration"
        subtitle="Collaborative Kanban sprints, de-identified DICOM/CSV vault, and clinical protocol reference rooms for Indian medical teams."
        icon={Target}
        accent="emerald"
        stats={[
          { label: 'Active Spaces', value: spaces.length, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'Sprint Done', value: `${completionPct}%`, color: 'text-sky-600 dark:text-sky-400' },
        ]}
        actions={
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
          >
            <Plus size={14} />
            <span>Create Goal Space</span>
          </button>
        }
      />

      {/* 6 Goal Space Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {spaces.map((sp) => {
          const isSelected = selectedSpaceId === sp.id;
          const SpaceIcon = SPACE_ICON_MAP[sp.id] || Target;
          return (
            <div
              key={sp.id}
              onClick={() => {
                setSelectedSpaceId(sp.id);
                onToast({
                  type: 'info',
                  title: 'Switched Space',
                  message: `Viewing "${sp.title}" workbench.`
                });
              }}
              className={`clinical-card p-4 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'border-emerald-500 ring-1 ring-emerald-500/60 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]'
                  : 'hover:-translate-y-0.5'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/12 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <SpaceIcon size={16} />
                  </div>
                  <span className={`text-[9.5px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                    sp.statusColor === 'emerald'
                      ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                      : sp.statusColor === 'blue'
                      ? 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25'
                      : sp.statusColor === 'purple'
                      ? 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25'
                      : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25'
                  }`}>
                    {sp.status}
                  </span>
                </div>
                <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white mb-1">
                  {sp.title}
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {sp.sprintText}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-200/70 dark:border-white/[0.06] text-[10.5px] text-slate-500 dark:text-slate-400 font-mono">
                <span>{sp.membersText}</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-0.5">
                  <span>{isSelected ? 'Active' : 'Open'}</span>
                  <ChevronRight size={12} />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Workbench Section */}
      <div className="clinical-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/[0.07]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
              <CurrentSpaceIcon size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                  {currentSpace.category}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{currentSpace.membersText}</span>
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                {currentSpace.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {currentSpace.sprintText}
              </p>
            </div>
          </div>

          <div className="flex items-center p-1 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs font-medium flex-shrink-0">
            <button
              onClick={() => setActiveTab('kanban')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'kanban'
                  ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Kanban ({completionPct}%)
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'chat'
                  ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Discussion Thread
            </button>
            <button
              onClick={() => setActiveTab('files')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'files'
                  ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              File Vault (2)
            </button>
          </div>
        </div>

        {/* TAB 1: KANBAN BOARD */}
        {activeTab === 'kanban' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* To Do Column */}
            <div className="bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] rounded-xl p-4 flex flex-col min-h-[340px]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  To Do
                </span>
                <span className="bg-slate-200 dark:bg-white/[0.08] px-2 py-0.5 rounded text-[10px]">
                  {todoTasks.length}
                </span>
              </div>
              <div className="space-y-2.5 flex-1">
                {todoTasks.map(t => (
                  <div
                    key={t.id}
                    className="p-3.5 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl shadow-sm hover:border-sky-500/40 transition-all text-xs"
                  >
                    <p className="font-semibold text-slate-900 dark:text-slate-100 leading-snug">{t.title}</p>
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100 dark:border-white/[0.06] text-[10px] font-mono">
                      <span className="text-slate-500 dark:text-slate-400">{t.assignee}</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">{t.tag}</span>
                    </div>
                    <div className="mt-2.5 flex justify-end">
                      <button
                        onClick={() => moveTask(t.id, 'review')}
                        className="px-2.5 py-1 text-[10px] font-mono font-bold bg-slate-100 dark:bg-white/[0.06] hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 rounded-lg transition-colors"
                      >
                        Move to Review →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* In Review Column */}
            <div className="bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] rounded-xl p-4 flex flex-col min-h-[340px]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  In Review
                </span>
                <span className="bg-amber-500/12 px-2 py-0.5 rounded text-[10px]">
                  {reviewTasks.length}
                </span>
              </div>
              <div className="space-y-2.5 flex-1">
                {reviewTasks.map(t => (
                  <div
                    key={t.id}
                    className="p-3.5 bg-white dark:bg-[#0E1526] border border-amber-500/30 rounded-xl shadow-sm text-xs"
                  >
                    <p className="font-semibold text-slate-900 dark:text-slate-100 leading-snug">{t.title}</p>
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100 dark:border-white/[0.06] text-[10px] font-mono">
                      <span className="text-slate-500 dark:text-slate-400">{t.assignee}</span>
                      <span className="text-amber-600 dark:text-amber-400 font-semibold">{t.tag}</span>
                    </div>
                    <div className="mt-2.5 flex justify-between gap-1.5">
                      <button
                        onClick={() => moveTask(t.id, 'todo')}
                        className="px-2.5 py-1 text-[10px] font-mono font-semibold bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 rounded-lg"
                      >
                        ← Return
                      </button>
                      <button
                        onClick={() => moveTask(t.id, 'done')}
                        className="px-2.5 py-1 text-[10px] font-mono font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 rounded-lg"
                      >
                        Mark Done ✓
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed Column */}
            <div className="bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] rounded-xl p-4 flex flex-col min-h-[340px]">
              <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Completed
                </span>
                <span className="bg-emerald-500/12 px-2 py-0.5 rounded text-[10px]">
                  {doneTasks.length}
                </span>
              </div>
              <div className="space-y-2.5 flex-1">
                {doneTasks.map(t => (
                  <div
                    key={t.id}
                    className="p-3.5 bg-white dark:bg-[#0E1526] border border-emerald-500/20 rounded-xl shadow-sm text-xs opacity-90"
                  >
                    <p className="font-medium text-slate-800 dark:text-slate-200 leading-snug">{t.title}</p>
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-100 dark:border-white/[0.06] text-[10px] font-mono">
                      <span className="text-slate-500 dark:text-slate-400">{t.assignee}</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DISCUSSION & REFERENCE */}
        {activeTab === 'chat' && (
          <div className="bg-slate-50/70 dark:bg-black/20 border border-slate-200 dark:border-white/[0.07] rounded-xl p-4 flex flex-col h-[460px]">
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-2">
              {messages.map(m => (
                <div key={m.id} className="flex gap-3 items-start text-xs">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 ${
                    m.isAi
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                      : 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/25'
                  }`}>
                    {m.avatar}
                  </div>
                  <div className={`flex-1 p-3.5 rounded-2xl max-w-2xl whitespace-pre-line ${
                    m.isAi
                      ? 'bg-emerald-500/[0.06] border border-emerald-500/20'
                      : 'bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.07]'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{m.sender}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{m.time}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/[0.07] flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask clinical reference or message cohort (e.g., 'ICMR sample size formula')..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-3.5 py-2.5 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all"
              >
                <span>Send</span>
                <Send size={13} />
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: FILE VAULT */}
        {activeTab === 'files' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                De-Identified Clinical File Vault
              </h4>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                Zero PHI Verified
              </span>
            </div>

            <div
              onClick={() => onToast({ type: 'success', title: 'File Downloaded', message: 'DeIdentified_Stroke_Cohort_A.csv (250 Records, SHA-256 Verified).' })}
              className="p-3.5 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] rounded-xl flex items-center justify-between cursor-pointer hover:border-emerald-500/40 transition-colors text-xs"
            >
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-emerald-500" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">DeIdentified_Stroke_Cohort_A.csv</p>
                  <p className="text-[10px] font-mono text-slate-400">250 patient records · Cryptographically scrubbed · 4.8 MB</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 px-2.5 py-1 rounded-lg">
                Download
              </span>
            </div>

            <div
              onClick={() => onToast({ type: 'info', title: 'Opening Document', message: 'Protocol_Draft_v5.docx with STROBE Checklist opened in viewer.' })}
              className="p-3.5 bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] rounded-xl flex items-center justify-between cursor-pointer hover:border-sky-500/40 transition-colors text-xs"
            >
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-sky-500" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">Protocol_Draft_v5.docx</p>
                  <p className="text-[10px] font-mono text-slate-400">Includes STROBE checklist &amp; PRISMA flow chart · 4 active reviewers</p>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold bg-sky-500/12 text-sky-700 dark:text-sky-300 border border-sky-500/20 px-2.5 py-1 rounded-lg">
                Review
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Create Goal Space Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/[0.07] pb-3">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Create New Goal Space</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateSpace} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Goal Space Title</label>
                <input
                  type="text"
                  placeholder="e.g. Multi-Center Stroke Registry Cohort 2..."
                  value={newSpaceForm.title}
                  onChange={e => setNewSpaceForm({ ...newSpaceForm, title: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Category</label>
                <select
                  value={newSpaceForm.category}
                  onChange={e => setNewSpaceForm({ ...newSpaceForm, category: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                >
                  <option value="Clinical AI Research">Clinical AI Research</option>
                  <option value="PG Exam Preparation">PG Exam Preparation</option>
                  <option value="US Residency Pathway">US Residency Pathway</option>
                  <option value="Research Grant Sprint">Research Grant Sprint</option>
                  <option value="Surgical Skills">Surgical Skills</option>
                  <option value="EBM Rounds">EBM Rounds</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-400">Sprint Objective &amp; Timeline</label>
                <input
                  type="text"
                  placeholder="e.g. 8-week target for ICMR STS submission..."
                  value={newSpaceForm.sprintText}
                  onChange={e => setNewSpaceForm({ ...newSpaceForm, sprintText: e.target.value })}
                  className="w-full mt-1 p-2.5 bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-sm"
                >
                  Create Space
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
