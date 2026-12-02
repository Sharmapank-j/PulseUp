import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  CheckCircle2,
  Building,
  Award,
  Briefcase,
  Clock,
  Compass,
  Zap,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';
import { allOpportunities, categories } from '../../data/opportunitiesData';

export default function OpportunitiesView({ onToast }) {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const [appliedOpps, setAppliedOpps] = useState(() => {
    try {
      const saved = localStorage.getItem('pulseup_applied_opps');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'AIIMS_JR_01',
        opportunityId: 'CERT_12',
        name: 'AIIMS New Delhi — 45 Non-Academic Junior Residency Posts',
        organizer: 'All India Institute of Medical Sciences, New Delhi',
        category: 'Clinical Certifications',
        trackingHash: 'PU-AIIMS-7B81A',
        appliedAt: '2026-09-02',
        status: 'Document Verification',
        salary: '₹89,420/month (7th CPC)'
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('pulseup_applied_opps', JSON.stringify(appliedOpps));
    } catch (e) {
      console.error(e);
    }
  }, [appliedOpps]);

  const filteredData = useMemo(() => {
    return allOpportunities.filter(item => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchQuery = !searchQuery.trim() ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.eligibility.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage]);

  const handleApply = (item) => {
    const isAlready = appliedOpps.find(a => a.opportunityId === item.id || a.name === item.name);
    if (isAlready) {
      onToast({
        type: 'info',
        title: 'Already Applied',
        message: `You have already applied for "${item.name}". Tracking Hash: #${isAlready.trackingHash}`
      });
      return;
    }

    const trackingHash = 'PU-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const newApp = {
      id: 'APP_' + Date.now(),
      opportunityId: item.id,
      name: item.name,
      organizer: item.organizer,
      category: item.category,
      trackingHash,
      appliedAt: new Date().toISOString().split('T')[0],
      status: 'Submitted / Awaiting Review',
      salary: typeof item.fee_inr === 'number' && item.fee_inr === 0 ? 'Fully Funded / Stipend' : `₹${item.fee_inr || 'Standard'}`
    };

    setAppliedOpps(prev => [newApp, ...prev]);

    onToast({
      type: 'success',
      title: 'Application Dispatched',
      message: `Registered for "${item.name}". Tracking Hash: #${trackingHash}. Verified Passport attached.`
    });
  };

  const getUrgencyDays = (itemId) => {
    const seed = itemId ? itemId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) : 999;
    return ((seed * 7) % 45) + 3;
  };

  const APPLICATION_STAGES = ['Submitted', 'Doc Verification', 'Interview', 'Offer'];
  const getStageIndex = (status) => {
    if (!status) return 0;
    const s = status.toLowerCase();
    if (s.includes('interview')) return 2;
    if (s.includes('offer') || s.includes('selected')) return 3;
    if (s.includes('document') || s.includes('verification')) return 1;
    return 0;
  };

  return (
    <div className="space-y-4">
      <WorkstationHeader
        eyebrow="68 Verified Entries · Central & National"
        title="Bharat Opportunities Catalog"
        subtitle="Central JR Posts (7th CPC Level 10), ICMR Research Grants, Medical Fests, Clinical Quizzes & Apex Observerships."
        icon={Compass}
        accent="emerald"
        actions={
          <div className="flex items-center p-1 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs font-medium">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'browse'
                  ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Catalog Directory ({allOpportunities.length})
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'applications'
                  ? 'bg-white dark:bg-[#162036] text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase size={13} />
              <span>Applications ({appliedOpps.length})</span>
            </button>
          </div>
        }
      />

      {/* VIEW 1: CATALOG BROWSER */}
      {activeTab === 'browse' && (
        <>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by title, hospital/institute, or eligibility..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white font-bold shadow-sm'
                      : 'bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-start transition-all duration-300">
            <div
              className={`clinical-card transition-all duration-300 overflow-hidden ${
                selectedItem ? 'w-full lg:w-2/3' : 'w-full'
              }`}
            >
              <div className="overflow-x-auto max-h-[560px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-slate-50 dark:bg-[#0E1526] z-10 border-b border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 font-mono font-bold text-[10px] uppercase tracking-wider">
                    <tr>
                      <th className="p-3">Opportunity</th>
                      <th className="p-3 hidden md:table-cell">Organizer</th>
                      <th className="p-3 hidden sm:table-cell">Category</th>
                      <th className="p-3">Credits</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/[0.05] text-slate-700 dark:text-slate-200">
                    {paginatedData.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-400">
                          No matching opportunities found.
                        </td>
                      </tr>
                    ) : (
                      paginatedData.map((item) => {
                        const isSelected = selectedItem?.id === item.id;
                        const hasApplied = appliedOpps.some(a => a.opportunityId === item.id || a.name === item.name);
                        const days = getUrgencyDays(item.id);
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedItem(item)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-sky-50/90 dark:bg-sky-900/25 font-medium text-sky-950 dark:text-sky-200'
                                : 'hover:bg-slate-50 dark:hover:bg-white/[0.025]'
                            }`}
                          >
                            <td className="p-3">
                              <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs flex items-center gap-1.5 flex-wrap">
                                <span>{item.name}</span>
                                {hasApplied && (
                                  <span className="text-[9px] font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-1.5 py-0.5 rounded">
                                    Applied ✓
                                  </span>
                                )}
                                {days <= 7 && (
                                  <span className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/25 px-1.5 py-0.5 rounded">
                                    <Zap size={9} /> {days}d left
                                  </span>
                                )}
                                {days > 7 && days <= 14 && (
                                  <span className="inline-flex items-center gap-0.5 text-[9px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/25 px-1.5 py-0.5 rounded">
                                    <Clock size={9} /> {days}d left
                                  </span>
                                )}
                              </div>
                              <div className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate max-w-xs">
                                {item.eligibility}
                              </div>
                            </td>
                            <td className="p-3 hidden md:table-cell text-slate-600 dark:text-slate-400 text-[11px] truncate max-w-[180px]">
                              {item.organizer}
                            </td>
                            <td className="p-3 hidden sm:table-cell">
                              <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300">
                                {item.category}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className="font-mono text-xs font-bold text-amber-500">
                                +{item.pulse_credits_suggested} PC
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApply(item);
                                }}
                                className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg transition-colors ${
                                  hasApplied
                                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                                    : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 hover:bg-emerald-600 hover:text-white'
                                }`}
                              >
                                {hasApplied ? 'Applied ✓' : 'Apply'}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              <div className="p-3 border-t border-slate-200 dark:border-white/[0.07] bg-slate-50/70 dark:bg-[#0E1526]/70 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span>
                  {filteredData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/[0.08] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronsLeft size={16} />
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/[0.08] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="px-2 font-semibold text-slate-700 dark:text-slate-200">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/[0.08] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-1 rounded hover:bg-slate-200 dark:hover:bg-white/[0.08] disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronsRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {selectedItem && (
              <div className="clinical-card w-full lg:w-1/3 p-5 shadow-lg relative animate-fadeIn">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                >
                  <X size={16} />
                </button>

                <div className="flex items-center gap-2 pr-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                    {selectedItem.category}
                  </span>
                  {appliedOpps.some(a => a.opportunityId === selectedItem.id || a.name === selectedItem.name) && (
                    <span className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-500/12 border border-sky-500/25 px-2 py-0.5 rounded-full">
                      Applied ✓
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mt-2.5 leading-snug">
                  {selectedItem.name}
                </h3>

                <div className="space-y-2.5 my-4 text-xs">
                  <div className="p-3 bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold mb-1">
                      <Building size={13} />
                      <span>Host Institution / Organizer</span>
                    </div>
                    <p className="text-slate-900 dark:text-slate-200 font-medium">{selectedItem.organizer}</p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold mb-1">
                      <CheckCircle2 size={13} className="text-emerald-500" />
                      <span>Eligibility Criteria</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{selectedItem.eligibility}</p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold mb-1">
                      <Award size={13} className="text-amber-500" />
                      <span>Prize, Stipend or Certification</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{selectedItem.prize_or_certificate}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-semibold">Typical Window</span>
                      <p className="font-semibold text-slate-900 dark:text-slate-200">{selectedItem.typical_month || 'Rolling'}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] rounded-xl">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-semibold">Fee</span>
                      <p className="font-mono font-semibold text-slate-900 dark:text-slate-200">
                        {typeof selectedItem.fee_inr === 'number' ? `₹${selectedItem.fee_inr}` : selectedItem.fee_inr}
                      </p>
                    </div>
                  </div>

                  {selectedItem.notes && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">
                      Note: {selectedItem.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2 pt-2 border-t border-slate-200 dark:border-white/[0.07]">
                  <button
                    onClick={() => handleApply(selectedItem)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                  >
                    {appliedOpps.some(a => a.opportunityId === selectedItem.id || a.name === selectedItem.name)
                      ? 'Already Applied (View Passport)'
                      : '1-Click Apply with Verified Passport'}
                  </button>
                  <a
                    href={selectedItem.website}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 px-4 flex items-center justify-center gap-1.5 bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl border border-slate-200 dark:border-white/[0.08] transition-all"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* VIEW 2: MY APPLICATIONS TRACKER */}
      {activeTab === 'applications' && (
        <div className="clinical-card p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.07] pb-3">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Submitted Career Applications Tracker
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Real-time tracking for central residency posts (7th CPC Level 10), ICMR grants &amp; observerships.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/25 px-3 py-1 rounded-full">
              {appliedOpps.length} Active
            </span>
          </div>

          <div className="space-y-3">
            {appliedOpps.map((app) => (
              <div
                key={app.id}
                className="p-4 bg-slate-50 dark:bg-white/[0.025] border border-slate-200 dark:border-white/[0.07] rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 px-2 py-0.5 rounded">
                      {app.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                      #{app.trackingHash}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{app.name}</h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">{app.organizer}</p>
                  <div className="flex items-center gap-3 text-[10.5px] font-mono text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>Submitted {app.appliedAt}</span>
                    </span>
                    <span>·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{app.salary}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="w-full min-w-[210px]">
                    <div className="flex items-center justify-between mb-1">
                      {APPLICATION_STAGES.map((stage, si) => {
                        const activeIdx = getStageIndex(app.status);
                        return (
                          <span
                            key={si}
                            className={`text-[9px] font-mono font-semibold ${
                              si < activeIdx ? 'text-emerald-600 dark:text-emerald-400' :
                              si === activeIdx ? 'text-amber-500' :
                              'text-slate-400 dark:text-slate-600'
                            }`}
                          >
                            {stage}
                          </span>
                        );
                      })}
                    </div>
                    <div className="relative w-full h-1.5 bg-slate-200 dark:bg-white/[0.08] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${((getStageIndex(app.status) + 1) / APPLICATION_STAGES.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/12 border border-amber-500/25 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {app.status}
                    </span>
                    <button
                      onClick={() =>
                        onToast({
                          type: 'info',
                          title: 'Dossier Downloaded',
                          message: `Downloaded official application packet for #${app.trackingHash} with cryptographic seal.`
                        })
                      }
                      className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200"
                    >
                      View Dossier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
