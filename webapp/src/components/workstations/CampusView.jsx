import React, { useState, useEffect } from 'react';
import {
  Play,
  Trophy,
  CheckCircle2,
  Printer,
  ChevronDown,
  ChevronUp,
  Award,
  MapPin,
  Calendar,
} from 'lucide-react';
import WorkstationHeader from '../common/WorkstationHeader';

export default function CampusView({ onToast, onAddCredits }) {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showScorecard, setShowScorecard] = useState(false);
  const [countdown, setCountdown] = useState({ d: 8, h: 14, m: 27, s: 43 });
  const [showHistory, setShowHistory] = useState(false);
  const [registeredFests, setRegisteredFests] = useState(['aiims_pulse']);
  const [quizHistory, setQuizHistory] = useState([
    { date: '2026-09-09', specialty: 'Pediatrics, Cardiology', score: 150, total: 5, percentile: '94.2%' },
    { date: '2026-09-07', specialty: 'Pharmacology, Obstetrics', score: 100, total: 5, percentile: '88.7%' },
    { date: '2026-09-04', specialty: 'Trauma Surgery, Medicine', score: 200, total: 5, percentile: '98.1%' },
  ]);

  const fests = [
    {
      id: 'aiims_pulse',
      banner: 'AIIMS PULSE 2026',
      title: "South Asia's Largest Medical Festival",
      location: 'AIIMS New Delhi',
      date: 'Sep 15–22',
      highlight: '500+ Medical Colleges · Suture & Trauma Labs',
      fee: '₹1,200',
      gradient: 'from-violet-900 via-indigo-900 to-[#0C1220]',
      accent: 'text-emerald-600 dark:text-emerald-400',
      toastMsg: 'Suture & Trauma workshop confirmed. QR Delegate pass issued.',
    },
    {
      id: 'afmc_silhouettes',
      banner: 'AFMC SILHOUETTES',
      title: 'Armed Forces Medical College, Pune',
      location: 'Pune, Maharashtra',
      date: 'Feb 2027',
      highlight: 'Combat Casualty Care & Forensic Mock Trials',
      fee: '₹800',
      gradient: 'from-sky-900 via-cyan-900 to-[#0C1220]',
      accent: 'text-sky-600 dark:text-sky-400',
      toastMsg: 'Military Medicine simulation registration confirmed.',
    },
    {
      id: 'cmc_pegasus',
      banner: 'CMC PEGASUS',
      title: 'Christian Medical College, Vellore',
      location: 'Vellore, Tamil Nadu',
      date: 'Nov 2026',
      highlight: 'Ultrasound Skills Lab & Microbiology Olympiad',
      fee: '₹950',
      gradient: 'from-emerald-900 via-teal-900 to-[#0C1220]',
      accent: 'text-amber-600 dark:text-amber-400',
      toastMsg: 'Abstract submission for CMC Vellore Pegasus 2026 registered.',
    },
    {
      id: 'jipmer_spandan',
      banner: 'JIPMER SPANDAN',
      title: 'JIPMER Puducherry (INI Apex)',
      location: 'Puducherry',
      date: 'Dec 2026',
      highlight: 'Clinical Quiz Circuit & Anatomy Dissection',
      fee: '₹700',
      gradient: 'from-rose-900 via-orange-900 to-[#0C1220]',
      accent: 'text-sky-600 dark:text-sky-400',
      toastMsg: 'JIPMER Spandan clinical circuit pass registered.',
    },
  ];

  const quizQuestions = [
    {
      specialty: 'Pediatrics',
      q: "A 2-day-old term neonate presents with bilious vomiting and progressive abdominal distension. Abdominal radiograph demonstrates the classic 'double bubble' sign with absent distal bowel gas. What is the definitive diagnosis?",
      options: [
        { text: 'A. Infantile Hypertrophic Pyloric Stenosis', correct: false },
        { text: 'B. Congenital Duodenal Atresia (Trisomy 21 Association)', correct: true },
        { text: 'C. Hirschsprung Disease', correct: false },
        { text: 'D. Midgut Malrotation with Volvulus', correct: false },
      ],
      rationale: "Duodenal atresia results from failure of duodenal recanalization in early gestation. Bilious vomiting with the classic 'double bubble' sign (dilated stomach and proximal duodenum) is pathognomonic. Over 30% of infants have Trisomy 21. — Nelson Textbook of Pediatrics, 21st Ed."
    },
    {
      specialty: 'Cardiology',
      q: "A 58-year-old male with acute inferior wall STEMI presents with BP 82/50 mmHg, clear lung fields, and marked jugular venous distension. ECG reveals 2mm ST elevation in right-sided lead V4R. What is the immediate life-saving intervention?",
      options: [
        { text: 'A. Intravenous Furosemide 40 mg bolus', correct: false },
        { text: 'B. Sublingual Nitroglycerin 0.4 mg tablet', correct: false },
        { text: 'C. Rapid Intravenous Normal Saline fluid loading (1,000 mL)', correct: true },
        { text: 'D. Immediate Intravenous Metoprolol infusion', correct: false },
      ],
      rationale: "Right Ventricular Infarction is critically preload-dependent. Administration of nitrates or diuretics dramatically drops RV filling pressure and can cause catastrophic hemodynamic collapse. Aggressive crystalloid volume loading is mandatory. — Harrison's Principles of Internal Medicine, 21st Ed."
    },
    {
      specialty: 'Trauma Surgery',
      q: "A 28-year-old polytrauma victim exhibits tracheal deviation to the right, hyperresonance and absent breath sounds on the left hemithorax, and profound cyanosis (BP 70/40 mmHg). According to ATLS 10th Edition guidelines, where should immediate needle decompression be performed?",
      options: [
        { text: 'A. 2nd Intercostal Space, Mid-Clavicular Line (or 4th/5th ICS anterior axillary line)', correct: true },
        { text: 'B. 6th Intercostal Space, Posterior Axillary Line', correct: false },
        { text: 'C. Subxiphoid space angled 45 degrees toward the left shoulder', correct: false },
        { text: 'D. 1st Intercostal Space adjacent to the sternal angle', correct: false },
      ],
      rationale: "Tension pneumothorax requires immediate needle decompression before chest tube thoracostomy. ATLS 10th Edition recommends 2nd ICS in the mid-clavicular line in pediatric patients and accepts the 4th/5th ICS anterior to the mid-axillary line in muscular or obese adults. — ATLS Student Manual, 10th Ed."
    },
    {
      specialty: 'Pharmacology',
      q: "A farmer is brought to casualty following accidental inhalation of an organophosphate insecticide. He has pinpoint pupils, hypersalivation, severe wheezing with bilateral coarse crepitations, and HR 48 bpm. What clinical endpoint indicates adequate initial atropinization?",
      options: [
        { text: 'A. Dilatation of pupils (mydriasis) to 6 mm', correct: false },
        { text: 'B. Increase in heart rate above 120 bpm', correct: false },
        { text: 'C. Complete clearing of tracheobronchial secretions and pulmonary crackles', correct: true },
        { text: 'D. Cessation of muscle fasciculations', correct: false },
      ],
      rationale: "The primary cause of death in organophosphate poisoning is respiratory failure from copious bronchorrhea and bronchospasm. The primary therapeutic endpoint for atropine is clearing of chest crepitations and drying of bronchial secretions—NOT pupil dilation or heart rate alone. — Goodman & Gilman's Pharmacological Basis of Therapeutics, 14th Ed."
    },
    {
      specialty: 'Obstetrics',
      q: "A 26-year-old P2L1 develops profuse vaginal bleeding following vaginal delivery. On palpation, the uterus is soft, boggy, and relaxed above the umbilicus. After securing two wide-bore IV cannulae, what is the mandatory immediate management combination?",
      options: [
        { text: 'A. Bimanual uterine compression massage + Intravenous Oxytocin infusion', correct: true },
        { text: 'B. Immediate surgical exploration and uterine artery ligation', correct: false },
        { text: 'C. Wait 30 minutes for placental bed natural clotting', correct: false },
        { text: 'D. Intramuscular Ergometrine in a patient with severe pre-eclampsia (BP 170/110 mmHg)', correct: false },
      ],
      rationale: "Uterine atony accounts for over 70% of primary postpartum hemorrhage (PPH). The first-line emergency intervention is physical bimanual uterine compression alongside rapid uterotonic administration with IV Oxytocin (10–20 IU in normal saline). — Williams Obstetrics, 26th Ed."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        if (prev.d > 0) return { ...prev, d: prev.d - 1, h: 23, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setShowScorecard(false);
  };

  const handleSelectOption = (idx, opt) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setShowExplanation(true);

    if (opt.correct) {
      setScore(s => s + 50);
      onAddCredits(50);
      onToast({ type: 'success', title: 'Spotter Mastered', message: '+50 Pulse Credits deposited. Textbook rationale unlocked.' });
    } else {
      onToast({ type: 'error', title: 'Clinical Flaw Flagged', message: 'Review textbook rationale below before advancing.' });
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < quizQuestions.length) {
      setCurrentQIndex(i => i + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizStarted(false);
      setShowScorecard(true);
      const today = new Date().toISOString().split('T')[0];
      setQuizHistory(prev => [{ date: today, specialty: 'Multi-Specialty Sprint', score, total: quizQuestions.length, percentile: '96.8%' }, ...prev.slice(0, 4)]);
      onToast({
        type: 'success',
        title: 'National Grand Prix Completed',
        message: `Total Score: ${score} PC. Placed in 96.8th National Percentile.`
      });
    }
  };

  const toggleFestRegistration = (fest) => {
    const exists = registeredFests.includes(fest.id);
    if (!exists) {
      setRegisteredFests(prev => [...prev, fest.id]);
      onToast({ type: 'success', title: fest.banner, message: fest.toastMsg });
    } else {
      onToast({ type: 'info', title: fest.banner, message: 'Delegate pass already active in your Medical Passport.' });
    }
  };

  return (
    <div className="space-y-5">
      <WorkstationHeader
        eyebrow="National Clinical Grand Prix Circuit"
        title="All-India Multi-Specialty Clinical Spotter Sprint"
        subtitle="Pediatrics, Cardiology, Trauma Surgery, Pharmacology & Obstetrics · High-Yield Vignettes · Reward: +250 PC + Laureate Rank"
        icon={Trophy}
        accent="amber"
        actions={
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 font-semibold">Next Live Round</p>
              <div className="font-mono font-extrabold text-xl text-amber-600 dark:text-amber-400">
                {String(countdown.d).padStart(2, '0')}:{String(countdown.h).padStart(2, '0')}:{String(countdown.m).padStart(2, '0')}:{String(countdown.s).padStart(2, '0')}
              </div>
            </div>
            <button
              onClick={handleStartQuiz}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
            >
              <Play size={14} fill="currentColor" />
              <span>{quizStarted ? 'Restart Sprint' : 'Enter 5-Q Arena'}</span>
            </button>
          </div>
        }
      />

      {/* Interactive Quiz Box */}
      {quizStarted && (
        <div className="clinical-card p-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-white/[0.06] pb-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 uppercase text-[10.5px] bg-emerald-500/12 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                {quizQuestions[currentQIndex].specialty}
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                Question {currentQIndex + 1} of {quizQuestions.length}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {quizQuestions.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center transition-all ${
                    idx === currentQIndex
                      ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-500/40'
                      : idx < currentQIndex
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-white/[0.06] text-slate-400'
                  }`}
                >
                  Q{idx + 1}
                </span>
              ))}
              <span className="ml-2 font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/12 border border-amber-500/25 px-2.5 py-0.5 rounded-full text-[11px]">
                {score} PC
              </span>
            </div>
          </div>

          <h3 className="font-semibold text-sm text-slate-900 dark:text-white leading-relaxed">
            {quizQuestions[currentQIndex].q}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quizQuestions[currentQIndex].options.map((opt, i) => {
              let style = 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-slate-200 hover:border-emerald-500/45';
              if (selectedOption !== null) {
                if (opt.correct) style = 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold';
                else if (selectedOption === i) style = 'bg-rose-500/12 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold';
              }

              return (
                <button
                  key={i}
                  disabled={selectedOption !== null}
                  onClick={() => handleSelectOption(i, opt)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium transition-all ${style}`}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-xs text-slate-800 dark:text-slate-200 space-y-2 animate-fadeIn">
              <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                <span>Textbook Diagnostic Rationale</span>
              </span>
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">{quizQuestions[currentQIndex].rationale}</p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuestion}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  {currentQIndex + 1 < quizQuestions.length ? 'Next Question →' : 'Finish & View Scorecard →'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* National Laureate Scorecard Modal */}
      {showScorecard && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-white/[0.14] rounded-2xl max-w-md w-full p-6 shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-500 flex items-center justify-center mx-auto">
              <Trophy size={26} />
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-500/12 px-2.5 py-0.5 rounded-full">
                Grand Prix Laureate Certificate
              </span>
              <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white mt-2">
                All-India Med-Q Laureate
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                National Medical Residency Diagnostic Sprint
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07] rounded-xl text-xs">
              <div>
                <p className="text-[10px] font-mono text-slate-400">Credits Earned</p>
                <p className="font-mono font-bold text-base text-amber-500">+{score} PC</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-400">National Percentile</p>
                <p className="font-mono font-bold text-base text-emerald-600 dark:text-emerald-400">96.8% (AIR #42)</p>
              </div>
            </div>

            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => setShowScorecard(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                  setShowScorecard(false);
                }}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5"
              >
                <Printer size={13} />
                <span>Print Certificate</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Medical College Fests Cards */}
      <div className="space-y-3">
        <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
          <Award size={16} className="text-amber-500" />
          <span>Premier Medical College Fests (Verified National Circuit)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fests.map(fest => {
            const isRegistered = registeredFests.includes(fest.id);
            return (
              <div
                key={fest.id}
                onClick={() => toggleFestRegistration(fest)}
                className="clinical-card overflow-hidden hover:-translate-y-0.5 cursor-pointer group"
              >
                <div className={`relative h-24 bg-gradient-to-br ${fest.gradient} flex flex-col items-center justify-center text-white px-4 overflow-hidden`}>
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
                      backgroundSize: '16px 16px',
                    }}
                  />
                  <span className="relative font-display font-black text-lg tracking-widest drop-shadow-sm">{fest.banner}</span>
                  <span className="relative text-[10px] font-mono text-white/75 flex items-center gap-1 mt-0.5">
                    <MapPin size={10} /> {fest.location}
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {fest.title}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 flex-shrink-0">
                      <Calendar size={10} /> {fest.date}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{fest.highlight}</p>
                  <div className="pt-2 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs">
                    <span className={`font-mono font-bold text-[11px] ${isRegistered ? 'text-emerald-600 dark:text-emerald-400' : fest.accent}`}>
                      {isRegistered ? 'Delegate Pass Active ✓' : '1-Click Register →'}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400 font-semibold">{fest.fee} Fee</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiz History Log */}
        <div className="clinical-card overflow-hidden">
          <button
            onClick={() => setShowHistory(h => !h)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
          >
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy size={15} className="text-amber-500" />
              <span>My Quiz History ({quizHistory.length} sessions)</span>
            </h4>
            {showHistory ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
          </button>
          {showHistory && (
            <div className="border-t border-slate-200 dark:border-white/[0.07] divide-y divide-slate-100 dark:divide-white/[0.05]">
              {quizHistory.map((h, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 text-xs">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{h.specialty}</p>
                    <p className="text-[10px] font-mono text-slate-400">{h.date} · {h.total} questions</p>
                  </div>
                  <div className="text-right font-mono">
                    <p className="font-bold text-amber-500">+{h.score} PC</p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{h.percentile} Percentile</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
