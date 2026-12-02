import React, { useState, useMemo, useEffect } from 'react';
import {
  FileBarChart2,
  ShieldCheck,
  Cpu,
  Stethoscope,
  Compass,
  CheckCircle2,
  Download,
  Printer,
  Layers,
  Lock,
  Smartphone,
  Cloud,
  BookOpen,
  ArrowUpRight,
  Search,
  Activity,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';
import { allOpportunities, getCategoryStats } from '../../data/opportunitiesData';
import {
  CLOUD_PRESETS,
  GEMINI_MODELS,
  aiStorage,
  PULSEUP_AI_CONFIG_EVENT,
} from '../../services/aiService';

const DEFAULT_PROCEDURES = [
  { name: 'Venipuncture & Central IV Line (IJV)', count: '140+', type: 'Independent', verified: true },
  { name: 'Lumbar Puncture (Diagnostic & Therapeutic)', count: '24', type: 'Independent', verified: true },
  { name: 'Endotracheal Intubation (ICU / Trauma)', count: '32', type: 'Supervised', verified: true },
  { name: 'Thoracocentesis / Pleural Fluid Tap', count: '14', type: 'Supervised', verified: true },
  { name: 'Bedside Point-of-Care Ultrasound (POCUS)', count: '45', type: 'Logged', verified: true },
];

const WORKSTATION_SCOPES = [
  { id: 'dashboard', name: 'Daily Career Cockpit', domain: 'Telemetry & KSA Analytics', regulatory: 'NMC Phase IV Readiness', state: 'Operational' },
  { id: 'chatbot', name: 'medimind.ai Copilot', domain: 'Gemini 3.8 Flash + AgentX Edge', regulatory: 'Educational Career Aid', state: 'Operational' },
  { id: 'research', name: 'Research & Publishing Hub', domain: 'CRediT Matrix & Journal Shield', regulatory: 'ICMJE + UGC-CARE Rules', state: 'Operational' },
  { id: 'goalspaces', name: 'Goal Spaces Workbench', domain: 'Multi-Center Kanban & Vault', regulatory: 'HIPAA / STROBE Safe Harbor', state: 'Operational' },
  { id: 'aetcom', name: 'AETCOM Bioethics Hub', domain: 'SPIKES & Reflective Journal', regulatory: 'NMC CBME 22/27 Verified', state: 'Operational' },
  { id: 'mentorship', name: 'Async Mentorship Triage', domain: 'SBAR Escrow & Audio Memos', regulatory: '48–72h Consultant SLA', state: 'Operational' },
  { id: 'campus', name: 'Campus Pulse & Med-Q', domain: 'Live Clinical Spotter Arena', regulatory: 'Nelson / Harrison Cited', state: 'Operational' },
  { id: 'opportunities', name: 'Bharat Opportunities Engine', domain: '68 Cataloged Entries', regulatory: '7th CPC / WFME / ICMR-STS', state: 'Operational' },
  { id: 'identity', name: 'Verified Medical Passport', domain: 'e-Logbook & ERAS/NMC CV', regulatory: 'NMC Reg + ABDM HPR ID', state: 'Operational' },
  { id: 'scopes', name: 'Scopes & Architecture Report', domain: 'Competency, AI & QA Scope', regulatory: '96/96 Verification Gates', state: 'Operational' },
];

const VERIFICATION_MATRICES = [
  { suite: 'Prototype E2E & DOM Engine', file: 'tests/test_runner.js', checks: 46, coverage: 'Design tokens, 8 prototype screens, offline JS safety, 4 personas' },
  { suite: 'Adversarial Dataset Fuzzing', file: 'tests/adversarial_fuzz_harness.js', checks: 43, coverage: '10 fuzz vectors across 68 seed records, RFC URLs, ICMR & USMLE contracts' },
  { suite: 'AI Routing & Gemini 3.8 Harness', file: 'tests/test_ai_harness.js', checks: 7, coverage: 'Gemini 3.8 Flash migration, cleanApiKey, AgentX preset, CORS & 400/429 diagnostics' },
];

export default function ScopesReportView({ onToast, onNavigate, userProfile, credits = 340 }) {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'clinical' | 'ai' | 'qa'
  const [filterText, setFilterText] = useState('');
  const [aiConfig, setAiConfig] = useState(() => ({
    provider: aiStorage.get('pulseup_ai_provider', 'none'),
    geminiModel: aiStorage.get('pulseup_gemini_model', 'gemini-3.8-flash'),
    customModel: aiStorage.get('pulseup_custom_model', ''),
    hasGeminiKey: Boolean(aiStorage.get('pulseup_gemini_key', '')),
    customUrl: aiStorage.get('pulseup_custom_url', ''),
  }));

  const [procedures, setProcedures] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_procedures');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_PROCEDURES;
  });

  useEffect(() => {
    const syncConfig = () => {
      setAiConfig({
        provider: aiStorage.get('pulseup_ai_provider', 'none'),
        geminiModel: aiStorage.get('pulseup_gemini_model', 'gemini-3.8-flash'),
        customModel: aiStorage.get('pulseup_custom_model', ''),
        hasGeminiKey: Boolean(aiStorage.get('pulseup_gemini_key', '')),
        customUrl: aiStorage.get('pulseup_custom_url', ''),
      });
      try {
        const saved = localStorage.getItem('pulseup_procedures');
        if (saved) setProcedures(JSON.parse(saved));
      } catch {}
    };
    window.addEventListener(PULSEUP_AI_CONFIG_EVENT, syncConfig);
    return () => window.removeEventListener(PULSEUP_AI_CONFIG_EVENT, syncConfig);
  }, []);

  const catStats = useMemo(() => getCategoryStats(), []);
  const totalVerificationChecks = useMemo(
    () => VERIFICATION_MATRICES.reduce((acc, s) => acc + s.checks, 0),
    []
  );

  const independentCount = procedures.filter(p => p.type === 'Independent').length;
  const supervisedCount = procedures.filter(p => p.type === 'Supervised').length;
  const observedCount = procedures.filter(p => p.type !== 'Independent' && p.type !== 'Supervised').length;

  const filteredWorkstations = useMemo(() => {
    if (!filterText.trim()) return WORKSTATION_SCOPES;
    const q = filterText.toLowerCase();
    return WORKSTATION_SCOPES.filter(
      w =>
        w.name.toLowerCase().includes(q) ||
        w.domain.toLowerCase().includes(q) ||
        w.regulatory.toLowerCase().includes(q)
    );
  }, [filterText]);

  const handleDownloadMarkdownReport = () => {
    const today = new Date().toISOString().split('T')[0];
    const activeEngine =
      aiConfig.provider === 'gemini'
        ? `Direct Google Gemini (${aiConfig.geminiModel})`
        : aiConfig.provider === 'custom'
        ? `Custom / Edge Endpoint (${aiConfig.customModel || aiConfig.customUrl || 'Configured'})`
        : 'Local Verified Clinical Knowledge Base';

    const md = [
      `# PulseUp Clinical & System Scopes Report`,
      `Generated: ${today}`,
      `Practitioner: ${userProfile?.name || 'Dr. Aarav Sharma'} (${userProfile?.role || 'Resident'})`,
      `Registration: ${userProfile?.nmcNumber || 'DMC/R/142981'} | ABDM: ${userProfile?.abdmId || 'aarav.sharma@hpid.abdm'}`,
      ``,
      `## 1. Clinical Practice & Procedural Privileges Scope`,
      `- Career Telemetry Score: ${userProfile?.score || 785} / 1000`,
      `- Pulse Credits Balance: ${credits} PC`,
      `- NMC AETCOM Progress: 22 / 27 modules (81.5%)`,
      `- Logged Procedural Entries: ${procedures.length} (${independentCount} Independent, ${supervisedCount} Supervised, ${observedCount} Logged/Observed)`,
      ...procedures.map(p => `  - **${p.name}**: ${p.count} (${p.type}${p.verified ? ', Verified' : ''})`),
      ``,
      `## 2. AI Engine & Inference Gateways Scope`,
      `- Active Inference Mode: ${activeEngine}`,
      `- Tier 1 Cloud Direct Client-to-Provider: ${GEMINI_MODELS.map(m => m.id).join(', ')} (Direct HTTPS Fetch, zero serverless proxy middleware)`,
      `- Tier 2 Edge / Cloud Presets: ${CLOUD_PRESETS.map(p => `${p.name} (${p.defaultModel})`).join('; ')}`,
      `- Tier 3 Offline Reference Bank: Instant curated ICMR/NMC/USMLE reference synthesis without simulated interval streaming`,
      ``,
      `## 3. Bharat Opportunities Database Scope (${allOpportunities.length} Verified Entries)`,
      ...Object.entries(catStats).map(([cat, count]) => `- ${cat}: ${count} verified records`),
      ``,
      `## 4. Automated Verification Scope (${totalVerificationChecks} Assertions)`,
      ...VERIFICATION_MATRICES.map(m => `- ${m.suite} (\`${m.file}\`): ${m.checks} assertions — ${m.coverage}`),
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pulseup_scopes_report_${today}.md`;
    a.click();
    URL.revokeObjectURL(url);

    onToast?.({
      type: 'success',
      title: 'Scopes Report Exported',
      message: 'Downloaded live Clinical & System Scopes Report in Markdown format.',
    });
  };

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="NMC CBME · AI Architecture · Verification Audit"
        title="Clinical Practice & System Scopes Report"
        subtitle="Unified ledger covering verified procedural scope, regulatory compliance across 10 workstations, direct client-to-provider & AgentX edge AI routing, and automated QA gates."
        icon={FileBarChart2}
        accent="blue"
        stats={[
          { label: 'Workstations', value: WORKSTATION_SCOPES.length, color: 'text-sky-600 dark:text-sky-400' },
          { label: 'Bharat Opps', value: allOpportunities.length, color: 'text-emerald-600 dark:text-emerald-400' },
          { label: 'QA Checks', value: totalVerificationChecks, color: 'text-violet-600 dark:text-violet-400' },
        ]}
        actions={
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={handleDownloadMarkdownReport}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Download size={13} />
              <span>Export .MD Report</span>
            </button>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <Printer size={13} />
              <span>Print Dossier</span>
            </button>
          </div>
        }
      >
        {/* Interactive Scope Section Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center p-1 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs">
            {[
              { id: 'all', label: 'Complete Scope Overview' },
              { id: 'clinical', label: 'Clinical & NMC Scope' },
              { id: 'ai', label: 'AI Cloud & AgentX Edge' },
              { id: 'qa', label: 'Database & QA Gates' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filterText}
              onChange={e => setFilterText(e.target.value)}
              placeholder="Filter workstation scopes…"
              className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>
      </WorkstationHeader>

      {/* SECTION 1: CLINICAL PRACTICE & REGULATORY SCOPE */}
      {(activeTab === 'all' || activeTab === 'clinical') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="clinical-card p-5 lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Stethoscope size={16} className="text-emerald-500" />
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  Clinical Procedural Scope & Privileges ({procedures.length} Logged)
                </h3>
              </div>
              <button
                onClick={() => onNavigate?.('identity')}
                className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <span>Manage e-Logbook</span>
                <ArrowUpRight size={12} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-300 font-bold">Independent</p>
                <p className="text-xl font-mono font-extrabold text-slate-900 dark:text-white mt-0.5">{independentCount}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Unsupervised clearance</p>
              </div>
              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20">
                <p className="text-[10px] font-mono uppercase text-sky-700 dark:text-sky-300 font-bold">Supervised</p>
                <p className="text-xl font-mono font-extrabold text-slate-900 dark:text-white mt-0.5">{supervisedCount}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Attending co-signed</p>
              </div>
              <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <p className="text-[10px] font-mono uppercase text-violet-700 dark:text-violet-300 font-bold">Logged / POCUS</p>
                <p className="text-xl font-mono font-extrabold text-slate-900 dark:text-white mt-0.5">{observedCount}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Diagnostic portfolio</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-white/[0.06] border border-slate-200/80 dark:border-white/[0.07] rounded-xl overflow-hidden">
              {procedures.map((proc, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2.5 bg-slate-50/50 dark:bg-white/[0.015] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{proc.name}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300">{proc.count}</span>
                    <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                      proc.type === 'Independent'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                        : proc.type === 'Supervised'
                        ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25'
                        : 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25'
                    }`}>
                      {proc.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="clinical-card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-sky-500" />
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Regulatory & Identity Boundary
              </h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">NMC / State Council Registry</p>
                <p className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">{userProfile?.nmcNumber || 'DMC/R/142981'}</p>
                <span className="inline-block mt-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Verified Standing</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">ABDM Health Professional ID</p>
                <p className="font-mono font-bold text-slate-900 dark:text-white mt-0.5 truncate">{userProfile?.abdmId || 'aarav.sharma@hpid.abdm'}</p>
                <span className="inline-block mt-1 text-[10px] text-sky-600 dark:text-sky-400 font-semibold">DigiLocker Synced</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">AETCOM CBME Completion</p>
                  <span className="font-mono font-bold text-violet-600 dark:text-violet-400">22 / 27</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 dark:bg-white/[0.08] rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-violet-500 rounded-full" style={{ width: '81.5%' }} />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5">
                  SPIKES, Emergency Consent Doctrine &lt;Samira Kohli (2008)&gt; active
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: AI ENGINE & EDGE GATEWAYS SCOPE */}
      {(activeTab === 'all' || activeTab === 'ai') && (
        <div className="clinical-card p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu size={16} className="text-emerald-500" />
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  medimind.ai Inference Architecture Scope (Zero Borrowed Proxy)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Pure client-to-provider direct HTTPS inference, AgentX Android Edge on-device runtime, and honest offline reference guidance.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.('chatbot')}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5 self-start sm:self-auto hover:bg-emerald-500/20 transition-colors"
            >
              <Activity size={13} />
              <span>
                Active: {aiConfig.provider === 'gemini' ? aiConfig.geminiModel : aiConfig.provider === 'custom' ? (aiConfig.customModel || 'Cloud/Edge') : 'Local Knowledge Base'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* Tier 1: Gemini 3.8 Direct Cloud */}
            <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200 dark:border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                  <Cloud size={14} /> Tier 1: Direct Cloud API
                </span>
                <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${
                  aiConfig.hasGeminiKey
                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25'
                    : 'bg-slate-200/70 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 border-transparent'
                }`}>
                  {aiConfig.hasGeminiKey ? 'Key Configured' : 'BYO Key Ready'}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Direct browser <code className="font-mono text-[10px]">fetch()</code> using user-supplied credentials only. Legacy Gemini 1.5/2.x models auto-migrate to <strong>Gemini 3.8 Flash</strong>.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {GEMINI_MODELS.map(m => (
                  <span key={m.id} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300">
                    {m.id}
                  </span>
                ))}
              </div>
            </div>

            {/* Tier 2: AgentX Android Edge */}
            <div className="p-4 rounded-xl bg-emerald-500/[0.05] dark:bg-emerald-500/[0.06] border border-emerald-500/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <Smartphone size={14} /> Tier 2: AgentX Android Edge
                </span>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Port 8080
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                On-device GGUF inference via Ktor CIO runtime (<code className="font-mono text-[10px]">adb forward</code> USB or Wi-Fi LAN) supporting SSE stream accumulation &amp; <code className="font-mono text-[10px]">&lt;think&gt;</code> clinical reasoning blocks.
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {['medimind-v2-q5_k_m', 'biomistral-7b', 'deepseek-r1-1.5b'].map(m => (
                  <span key={m} className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-white dark:bg-black/30 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Tier 3: Offline Knowledge Base */}
            <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200 dark:border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <BookOpen size={14} className="text-violet-500" /> Tier 3: Local Knowledge Base
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-violet-500/12 text-violet-700 dark:text-violet-300 border border-violet-500/25">
                  Instant · Honest
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                Zero synthetic interval loading. Delivers immediate verified ICMR-STS, AETCOM SPIKES, Acid-Base Winter&apos;s Formula, and NEET PG reference guidance offline.
              </p>
              <div className="flex items-center gap-1.5 pt-1 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                <Lock size={11} className="text-emerald-500" />
                <span>Netlify Serverless Proxy: Removed Permanently</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: WORKSTATION MATRIX & BHARAT DATASET & QA */}
      {(activeTab === 'all' || activeTab === 'qa') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Workstation Scope Table */}
          <div className="clinical-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Layers size={16} className="text-sky-500" />
                <span>Workstation Architecture Scope ({filteredWorkstations.length})</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Click row to open</span>
            </div>

            <div className="overflow-x-auto border border-slate-200/80 dark:border-white/[0.07] rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/[0.07] text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="p-2.5">Workstation</th>
                    <th className="p-2.5 hidden sm:table-cell">Core Capability</th>
                    <th className="p-2.5">Compliance Boundary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05]">
                  {filteredWorkstations.map(ws => (
                    <tr
                      key={ws.id}
                      onClick={() => onNavigate?.(ws.id)}
                      className="cursor-pointer hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="p-2.5 font-semibold text-slate-900 dark:text-slate-100">{ws.name}</td>
                      <td className="p-2.5 hidden sm:table-cell text-slate-600 dark:text-slate-400 text-[11px]">{ws.domain}</td>
                      <td className="p-2.5">
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          {ws.regulatory}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dataset & Verification Matrix */}
          <div className="space-y-4">
            {/* Bharat Opportunities Category Scope */}
            <div className="clinical-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass size={16} className="text-emerald-500" />
                  <span>Research Dataset Coverage ({allOpportunities.length} Verified)</span>
                </h3>
                <button
                  onClick={() => onNavigate?.('opportunities')}
                  className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  Open Catalog →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(catStats).map(([category, count]) => (
                  <div
                    key={category}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs"
                  >
                    <span className="text-slate-700 dark:text-slate-300 font-medium truncate pr-2">{category}</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md flex-shrink-0">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Automated QA Gates */}
            <div className="clinical-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck size={16} className="text-violet-500" />
                  <span>Automated Quality & Verification Scope</span>
                </h3>
                <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                  {totalVerificationChecks} Assertions
                </span>
              </div>

              <div className="space-y-2">
                {VERIFICATION_MATRICES.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{m.suite}</span>
                      <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                        {m.checks} checks
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{m.file}</p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{m.coverage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
