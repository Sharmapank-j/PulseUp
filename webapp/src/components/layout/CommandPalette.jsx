import React, { useState, useEffect } from 'react';
import {
  Search,
  LayoutDashboard,
  FlaskConical,
  Target,
  Stethoscope,
  MessageSquare,
  Award,
  Compass,
  CreditCard,
  ExternalLink,
  Bot,
  FileBarChart2,
} from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onSelectScreen }) {
  const [query, setQuery] = useState('');

  const commands = [
    { id: 'dashboard', title: 'Daily Career Board', sub: 'Overview, career score, sprint milestones & radar', icon: LayoutDashboard, category: 'Screens' },
    { id: 'chatbot', title: 'medimind.ai (Fullscreen AI Copilot)', sub: 'Clinical AI intelligence, Gemini 3.8 Flash, AgentX Edge & Local Knowledge', icon: Bot, category: 'Screens' },
    { id: 'research', title: 'Research & Publishing Hub', sub: 'CRediT authorship matrix, bounties, journal risk shield', icon: FlaskConical, category: 'Screens' },
    { id: 'goalspaces', title: 'Goal Spaces Workbench', sub: 'Kanban sprints, team discussion, AI copilot, file vault', icon: Target, category: 'Screens' },
    { id: 'aetcom', title: 'AETCOM Bioethics Hub', sub: 'NMC CBME module logbook, SPIKES bedside simulator', icon: Stethoscope, category: 'Screens' },
    { id: 'mentorship', title: 'Async Mentorship Triage', sub: 'SBAR ticket queue, voice memos, verified consultant directory', icon: MessageSquare, category: 'Screens' },
    { id: 'campus', title: 'Campus Pulse & Med-Q', sub: 'National clinical quiz arena, medical fests & competitions', icon: Award, category: 'Screens' },
    { id: 'opportunities', title: 'Bharat Opportunities Engine', sub: 'Central JR posts, ICMR grants, TMC observerships, rural bond', icon: Compass, category: 'Screens' },
    { id: 'identity', title: 'Verified Medical Passport', sub: 'NMC/ABDM credentials, procedure logbook, printable ERAS CV', icon: CreditCard, category: 'Screens' },
    { id: 'scopes', title: 'Clinical & System Scopes Report', sub: 'Procedural scope, AI gateway audit, 68-event dataset & 96-check QA matrix', icon: FileBarChart2, category: 'Screens' },
  ];

  const filtered = query.trim()
    ? commands.filter(c =>
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.sub.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(prev => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(false);
      }}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-24 px-4 animate-fadeIn"
    >
      <div className="w-full max-w-xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[70vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/[0.07] bg-slate-50/70 dark:bg-white/[0.02]">
          <Search size={18} className="text-emerald-500" />
          <input
            autoFocus
            type="text"
            placeholder="Search clinical workstations, opportunities, scopes report..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 font-sans"
          />
          <kbd className="text-[10px] font-mono bg-slate-200 dark:bg-white/[0.1] px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="p-2 overflow-y-auto space-y-1">
          <p className="px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Clinical Workstations ({filtered.length})
          </p>
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No matching clinical items found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectScreen(item.id);
                    onClose(false);
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {item.sub}
                    </p>
                  </div>
                  <ExternalLink size={13} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
