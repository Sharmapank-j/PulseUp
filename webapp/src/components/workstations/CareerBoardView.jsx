import React from 'react';
import {
  TrendingUp,
  FlaskConical,
  Award,
  Stethoscope,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Target,
  FileBarChart2,
  HeartPulse,
  BookOpen,
  MessageSquare,
} from 'lucide-react';
import KpiCard from '../common/KpiCard';
import CareerScoreRadar from '../charts/CareerScoreRadar';
import OpportunityBarChart from '../charts/OpportunityBarChart';

export default function CareerBoardView({ onNavigate, isDarkMode, onToast, dutyStatus = 'on_duty', userProfile }) {
  const doctorName = userProfile?.name || 'Dr. Aarav Sharma';
  const doctorRole = userProfile?.role || 'Senior Residency Command Cockpit';
  const doctorCollege = userProfile?.college || 'Maulana Azad Medical College, New Delhi';
  const nmcNumber = userProfile?.nmcNumber || 'DMC/R/142981';

  const currentHour = new Date().getHours();
  const timeGreeting = currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening';

  const dutyLabels = {
    on_duty: 'Ward Duty (08:00–14:00)',
    night_call: 'Night Call (20:00–08:00)',
    in_ot: 'In OT / Procedures',
    research: 'Research Block',
    off_call: 'Post-Duty Rest',
  };
  const activeDutyLabel = dutyLabels[dutyStatus] || dutyLabels.on_duty;

  const scorePercent = 785 / 1000;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scorePercent * circumference;

  return (
    <div className="space-y-5">
      {/* ─── Asymmetric Clinical Command Hero Console ─── */}
      <div className="clinical-card relative overflow-hidden p-5 sm:p-6">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500 opacity-85" />
        <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {/* Institutional & Telemetry Chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[10.5px] font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>MAMC Emergency Ward 4B</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-[10.5px] font-mono font-semibold">
                <ShieldCheck size={12} className="text-sky-500" />
                <span>NMC {nmcNumber}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 text-[10.5px] font-mono">
                <Clock size={11} />
                <span>{activeDutyLabel}</span>
              </span>
            </div>

            {/* Greeting & Title */}
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
                <span>{timeGreeting}, {doctorName}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {doctorRole} · {doctorCollege}
              </p>
            </div>

            {/* Actionable Quick-Jump Strip */}
            <div className="flex items-center gap-2 flex-wrap pt-0.5">
              <button
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/25 text-violet-700 dark:text-violet-300 text-[11px] font-mono font-bold transition-all"
              >
                <FlaskConical size={12} />
                <span>2 Active Sprints</span>
                <ArrowRight size={11} />
              </button>

              <button
                onClick={() => onNavigate('mentorship')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-mono font-bold transition-all"
              >
                <MessageSquare size={12} />
                <span>1 SBAR Voice Memo</span>
                <ArrowRight size={11} />
              </button>

              <button
                onClick={() => onNavigate('opportunities')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-bold transition-all"
              >
                <Compass size={12} />
                <span>68 Bharat Opps</span>
                <ArrowRight size={11} />
              </button>

              <button
                onClick={() => onNavigate('scopes')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/12 hover:bg-emerald-500/22 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-bold transition-all"
              >
                <FileBarChart2 size={12} />
                <span>Scopes Report</span>
                <ArrowRight size={11} />
              </button>
            </div>
          </div>

          {/* Precision Circular Career Score Gauge */}
          <div className="flex items-center gap-4 bg-slate-50/90 dark:bg-[#090E1A]/90 border border-emerald-500/25 rounded-2xl p-4 shadow-sm flex-shrink-0 w-full sm:w-auto justify-between sm:justify-start">
            <div
              onClick={() =>
                onToast({
                  type: 'info',
                  title: 'Career Score Telemetry (785/1000)',
                  message: 'Research Index: 82 · Clinical Procedures: 88 · Mentorship: 72 · AETCOM: 81.5. Top 4% nationally among Indian Senior Residents.',
                })
              }
              className="flex items-center gap-4 cursor-pointer group"
              title="Click to view score weights"
            >
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    className="text-slate-200 dark:text-white/10"
                    strokeWidth="6"
                    stroke="currentColor"
                    fill="transparent"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    className="text-emerald-500"
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono font-extrabold text-xl text-slate-900 dark:text-white leading-none group-hover:text-emerald-500 transition-colors">
                    785
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 font-bold mt-0.5">/1000</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Career Telemetry
                </p>
                <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                  <span>Top 4% Nationally</span>
                  <TrendingUp size={12} />
                </p>
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                  Phase IV Resident Tier
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 4-Card Clinical Diagnostic Telemetry Strip ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiCard
          title="Research Index"
          value="82 / 100"
          subtext="2 multi-center papers active"
          trend="up"
          trendValue="+4.2%"
          icon={FlaskConical}
          color="purple"
          sparkline={[62, 66, 70, 74, 78, 80, 82]}
          onClick={() => onNavigate('research')}
        />
        <KpiCard
          title="Clinical Competency"
          value="88 / 100"
          subtext="133 verified procedures logged"
          trend="up"
          trendValue="+6.1%"
          icon={Stethoscope}
          color="emerald"
          sparkline={[71, 74, 79, 82, 84, 86, 88]}
          onClick={() => onNavigate('scopes')}
        />
        <KpiCard
          title="Mentorship Standing"
          value="72 / 100"
          subtext="SLA 4.9/5.0 · SBAR Compliant"
          trend="up"
          trendValue="+1.8%"
          icon={Award}
          color="amber"
          sparkline={[60, 62, 65, 67, 68, 71, 72]}
          onClick={() => onNavigate('mentorship')}
        />
        <KpiCard
          title="AETCOM Bioethics"
          value="22 / 27"
          subtext="81.5% modules signed by HOD"
          trend="up"
          trendValue="On Track"
          icon={CheckCircle2}
          color="blue"
          sparkline={[14, 16, 18, 19, 20, 21, 22]}
          onClick={() => onNavigate('aetcom')}
        />
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="clinical-card p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                5-Axis Clinical Competency vs National Median
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                NMC CBME benchmarked against Indian JR-2 cohorts
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
              Verified
            </span>
          </div>
          <CareerScoreRadar isDarkMode={isDarkMode} />
        </div>

        <div className="clinical-card p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Bharat Medical Opportunities Distribution
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                68 apex entries indexed across 5 national categories
              </p>
            </div>
            <button
              onClick={() => onNavigate('opportunities')}
              className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>Catalog</span>
              <ArrowRight size={12} />
            </button>
          </div>
          <OpportunityBarChart isDarkMode={isDarkMode} />
        </div>
      </div>

      {/* Goal Spaces Quick Dock */}
      <div className="clinical-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target size={16} className="text-emerald-500" />
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Goal Spaces Collaborative Dock
            </h3>
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 hidden sm:inline">
              [6 COHORTS]
            </span>
          </div>
          <button
            onClick={() => onNavigate('goalspaces')}
            className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 group"
          >
            <span>Open Workbench</span>
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div
            onClick={() => onNavigate('goalspaces')}
            className="p-3.5 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl cursor-pointer hover:border-emerald-500/45 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <HeartPulse size={16} />
              </div>
              <span className="text-[9.5px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Active Sprint
              </span>
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              AI ECG Multi-Center Study
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
              Week 4 / 12 · 4 co-investigators · AIIMS + MAMC
            </p>
          </div>

          <div
            onClick={() => onNavigate('goalspaces')}
            className="p-3.5 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl cursor-pointer hover:border-sky-500/45 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-8 h-8 rounded-lg bg-sky-500/12 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <BookOpen size={16} />
              </div>
              <span className="text-[9.5px] font-mono font-bold text-sky-700 dark:text-sky-300 bg-sky-500/12 border border-sky-500/20 px-2 py-0.5 rounded-full">
                Daily 20
              </span>
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
              NEET PG High-Yield 2027
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
              Grand Viva Prep · +39 peer residents active
            </p>
          </div>

          <div
            onClick={() => onNavigate('goalspaces')}
            className="p-3.5 bg-slate-50/70 dark:bg-white/[0.02] border border-dashed border-slate-300 dark:border-white/15 rounded-xl cursor-pointer hover:border-emerald-500/60 transition-all flex flex-col items-center justify-center text-center group"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/12 text-emerald-500 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Target size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              Explore All 6 Goal Spaces
            </h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              USMLE Step 1/2 · ICMR-STS · Laparo Club
            </p>
          </div>
        </div>
      </div>

      {/* Active Sprints & Bharat Opportunity Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FlaskConical size={16} className="text-violet-500" />
              <span>Active Research Sprints</span>
            </h3>
            <button
              onClick={() => onNavigate('research')}
              className="text-xs font-mono font-bold text-violet-600 dark:text-violet-400 hover:underline"
            >
              View Hub →
            </button>
          </div>

          <div
            onClick={() => onNavigate('research')}
            className="p-3.5 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl cursor-pointer hover:border-violet-500/45 transition-all group"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  Multi-Center Stroke Thrombolysis Registry
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  CRediT: Data Curation &amp; Investigation → Target: Lancet Reg Health
                </p>
              </div>
              <span className="text-[9.5px] font-mono font-bold bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full flex-shrink-0">
                48d left
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full" style={{ width: '85.6%' }} />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 font-mono">
              <span>Cohort Extracted</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">214 / 250 (85.6%)</span>
            </div>
          </div>

          <div
            onClick={() => onNavigate('research')}
            className="p-3.5 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl cursor-pointer hover:border-sky-500/45 transition-all group"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  AI ECG Arrhythmia Detection in Rural PHCs
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  CRediT: Writing – Original Draft → Target: JAMA Cardiology
                </p>
              </div>
              <span className="text-[9.5px] font-mono font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded-full flex-shrink-0">
                On Track
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-sky-500 to-cyan-500 h-full rounded-full" style={{ width: '60%' }} />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 font-mono">
              <span>Validation Stage</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">60.0% Complete</span>
            </div>
          </div>
        </div>

        <div className="clinical-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Compass size={16} className="text-sky-500" />
              <span>Bharat Opportunity Radar</span>
            </h3>
            <button
              onClick={() => onNavigate('opportunities')}
              className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 hover:underline"
            >
              Browse 68 Opps →
            </button>
          </div>

          <div
            onClick={() => onNavigate('opportunities')}
            className="p-3 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl flex items-center justify-between cursor-pointer hover:border-sky-500/45 transition-all group"
          >
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                AIIMS Delhi — 45 Non-Academic JR Posts
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Casualty &amp; Trauma Surgery · 7th CPC (₹89,420/mo)
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
              Level 10
            </span>
          </div>

          <div
            onClick={() => onNavigate('opportunities')}
            className="p-3 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl flex items-center justify-between cursor-pointer hover:border-sky-500/45 transition-all group"
          >
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                ICMR-STS Research Grant 2026
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                ₹10,000/mo Stipend · Cardiology &amp; Neuro tracks
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-sky-700 dark:text-sky-300 bg-sky-500/12 border border-sky-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
              Open Now
            </span>
          </div>

          <div
            onClick={() => onNavigate('campus')}
            className="p-3 bg-slate-50/90 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.07] rounded-xl flex items-center justify-between cursor-pointer hover:border-emerald-500/45 transition-all group"
          >
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                AIIMS Pulse 2026 Suture Workshop
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Sep 15–22 · New Delhi · QR Delegate Pass Issued
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
              Registered
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip: AETCOM Nudge + Daily Credits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          onClick={() => onNavigate('aetcom')}
          className="clinical-card p-5 flex items-start gap-4 cursor-pointer hover:border-violet-500/45 transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-violet-500/12 border border-violet-500/25 flex items-center justify-center flex-shrink-0 text-violet-600 dark:text-violet-400 group-hover:scale-105 transition-transform">
            <Stethoscope size={19} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="font-display font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                AETCOM NMC Clearance Log
              </h4>
              <span className="text-[9.5px] font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-500/12 border border-amber-500/25 px-2 py-0.5 rounded-full flex-shrink-0">
                5 Modules Left
              </span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-2.5 leading-relaxed">
              22 / 27 modules signed. Complete End-of-Life DNR &amp; Clinical Audit modules to unlock final NMC clearance.
            </p>
            <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full" style={{ width: '81.5%' }} />
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 font-mono">
              81.5% complete · Phase IV Resident Active
            </p>
          </div>
        </div>

        <div className="clinical-card p-5 flex items-center gap-5">
          <div className="relative flex-shrink-0">
            <svg width="74" height="74" viewBox="0 0 74 74">
              <circle cx="37" cy="37" r="29" fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/10" strokeWidth="7" />
              <circle
                cx="37"
                cy="37"
                r="29"
                fill="none"
                stroke="#10B981"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 29 * 0.68} ${2 * Math.PI * 29 * 0.32}`}
                transform="rotate(-90 37 37)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono font-extrabold text-base text-emerald-600 dark:text-emerald-400 leading-none">136</span>
              <span className="text-[9px] text-slate-500 font-mono font-bold">PC</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h4 className="font-display font-bold text-xs text-slate-900 dark:text-slate-100">Daily Pulse Credits</h4>
              <span className="text-[9.5px] font-mono text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-500/12 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                68% GOAL
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2 font-mono">136 / 200 PC earned today</p>
            <div className="space-y-1 text-[10px] font-mono text-slate-600 dark:text-slate-400">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 size={11} className="text-emerald-500" />
                <span>Med-Q Spotter Sprint</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-auto">+50 PC</span>
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 size={11} className="text-emerald-500" />
                <span>AETCOM SPIKES Simulation</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-auto">+50 PC</span>
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 size={11} className="text-emerald-500" />
                <span>Research Line-Edit Review</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-auto">+36 PC</span>
              </p>
              <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-500">
                <Clock size={11} />
                <span>Peer Review Escrow Slot</span>
                <span className="ml-auto font-medium">+64 PC pending</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
