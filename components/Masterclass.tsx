
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Logo } from './Logo';
import {
  Chart,
  RadarController,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip as ChartTooltip,
  Legend
} from 'chart.js';

// Register Chart.js components
Chart.register(
  RadarController,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  ChartTooltip,
  Legend
);

const YEARLY_DATA: Record<number, { title: string; desc: string; news: string[]; tactic: string; chart: number[] }> = {
  2023: {
    title: "2023: Snapshot Era",
    desc: "Repair was about 'Snapshots.' The goal was to fix your score for a single day to get an approval. Paper letters were still 80% effective because bureaus were backlogged.",
    news: ["Weekly reports permanent.", "High backlog deletions.", "Paper letters = High Success."],
    tactic: "Wait for the 30-day clock to expire. Backlogs forced bureaus to delete by default.",
    chart: [90, 20, 10, 30, 80]
  },
  2024: {
    title: "2024: Compliance Shift",
    desc: "The **Medical Debt Threshold** was implemented. $500 became the magic number. Repair shifted from 'It's not mine' to 'Your reporting is non-compliant.'",
    news: ["$500 Medical Ban.", "Vantage 4.0 dominance.", "AI filter prototypes launched."],
    tactic: "Medical Nullification. We used the new $500 threshold to clear thousands in legacy debt.",
    chart: [70, 40, 30, 60, 60]
  },
  2025: {
    title: "2025: AI Counter-Ops",
    desc: "Bureaus launched e-OSCAR 2.0. AI started 'scanning' for repair templates. Strategy pivoted to **Unique Metadata Disputes** and secondary freezing.",
    news: ["BNPL accounts everywhere.", "Template rejections peak.", "LexisNexis freeze standard."],
    tactic: "Freezing the 'Source'. By blocking the data broker, the bureau AI couldn't verify the debt.",
    chart: [40, 70, 80, 85, 40]
  },
  2026: {
    title: "2026: Trended Mastery",
    desc: "Lenders now use **FICO 10T**. They see your last 24 months of behavior. Repair is now about **Trajectory Management** and UltraFICO cash-flow optimization.",
    news: ["FICO 10T (Trended) Era.", "UltraFICO Banking Link.", "AI-Dispute Human Rights."],
    tactic: "Staircase Payments. We optimize how you pay debt month-over-month to prove 'Low Risk' to AI lenders.",
    chart: [20, 95, 95, 90, 10]
  }
};

const MASTERCLASS_FAQS = [
  {
    q: "Is credit repair legal?",
    a: "Yes, it is 100% legal under the Fair Credit Reporting Act (FCRA).",
    detail: "<p>Many customers worry that disputing items is 'cheating' the system. You should explain that it is 100% legal under the <strong>Fair Credit Reporting Act (FCRA)</strong>.</p><p class='mt-4'>This federal law gives every American the right to dispute any item on their credit report that is inaccurate, unfair, or unverified. If a bureau cannot prove an item is correct within 30 days, they are legally required to remove it.</p>"
  },
  {
    q: "Can you guarantee a specific credit score increase?",
    a: "No. Federal law prohibits credit repair organizations from guaranteeing specific results.",
    detail: "<p>This is a 'trap' question. Legally, no company can guarantee a specific point increase (e.g., 'I'll give you a 100-point boost'). If you say yes, you're violating the <strong>Credit Repair Organizations Act (CROA)</strong>.</p><p class='mt-4'>The correct explanation is that results vary based on the individual's unique credit profile, but the goal is to maximize their score by removing negative inaccuracies.</p>"
  },
  {
    q: "How long does the process take?",
    a: "Most credit repair cycles take 3 to 6 months depending on the complexity of your case.",
    detail: "<p>Customers are usually in a rush (buying a home or car). Most credit repair cycles take 3 to 6 months.</p><p class='mt-4'>Explain that credit bureaus have 30–45 days to respond to each dispute. Some items fall off after the first round, while others require multiple 'rounds' of follow-up and deeper investigation.</p>"
  },
  {
    q: "Can you remove accurate negative information?",
    a: "Legally, no. However, we challenge items based on compliance and verification, not just accuracy.",
    detail: "<p>Legally, no. If a customer truly missed a payment and the bank has perfect records of it, that item is accurate.</p><p class='mt-4'>However, you should explain that you challenge items based on compliance. If the creditor has even one small detail wrong (like the date or the amount), or if they cannot produce the original signed contract upon request, that 'accurate' item might become 'unverifiable' and must be removed.</p>"
  },
  {
    q: "What do I need to do during this process?",
    a: "Provide access to reports, forward bureau mail, and avoid applying for new credit.",
    detail: "<p>Credit repair is a partnership. The customer needs to:</p><ul class='list-disc pl-5 space-y-2 mt-4'><li>Provide access to their credit reports (via services like IdentityIQ or SmartCredit).</li><li>Forward any letters they receive from bureaus (since bureaus often mail results directly to the consumer).</li><li>Stop applying for new credit or maxing out cards, which would undo the progress you're making.</li></ul>"
  },
  {
    q: "Do I have to pay upfront?",
    a: "No. Under the CROA, it is illegal to charge before services are performed.",
    detail: "<p>Under the <strong>CROA</strong>, it is illegal to charge a customer before any service has been performed.</p><p class='mt-4'>You should explain your billing model clearly—whether it is 'Pay Per Delete' (charging only after an item is removed) or a monthly subscription (charging at the end of each month for the work completed during that period).</p>"
  },
  {
    q: "What if the deleted items come back?",
    a: "It is rare, but if it happens without notice, we challenge it immediately.",
    detail: "<p>This is a major fear. Explain that while it is rare, a creditor can 're-report' an item if they verify its accuracy later.</p><p class='mt-4'>However, the <strong>FCRA</strong> requires the bureau to notify the consumer in writing before re-inserting it. A professional agency will continue to challenge the item if it reappears without proper legal notice.</p>"
  },
  {
    q: "Can't I just do this myself for free?",
    a: "Yes. You hire us for professional expertise, legal strategy, and time savings.",
    detail: "<p>Yes, and you should be honest about that. The explanation here is about expertise vs. effort.</p><p class='mt-4'>Just like people can cut their own hair or change their own oil, they hire a professional for the experience, the specialized 'legal language' used in dispute letters, and to save the dozens of hours required to track and follow up with three different bureaus.</p>"
  },
  {
    q: "Which negative items can be removed?",
    a: "Late payments, collections, charge-offs, bankruptcies, and inaccuracies.",
    detail: "<p>Most customers have specific 'pain points.' Explain that a wide variety of items can be challenged, including:</p><ul class='list-disc pl-5 space-y-2 mt-4'><li>Late payments and collections.</li><li>Charge-offs and repossessions.</li><li>Bankruptcies and foreclosures (if they contain errors).</li><li>Inaccurate personal information or duplicate accounts.</li></ul>"
  },
  {
    q: "Will this affect my current good accounts?",
    a: "No. The process specifically targets negative items to preserve your history.",
    detail: "<p>Customers fear that 'fixing' credit will delete their good history too. Reassure them that the process specifically targets negative, derogatory items.</p><p class='mt-4'>Your goal is to keep the 'aged' positive accounts (like an old credit card with a perfect payment history) because those are what actually build the score.</p>"
  }
];

const Tooltip: React.FC<{ text: string }> = ({ text }) => (
  <div className="group relative inline-flex items-center justify-center ml-1 align-text-bottom">
    <span className="cursor-help text-slate-500 hover:text-emerald-400 transition-colors">
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </span>
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-slate-800 text-slate-200 text-[11px] font-normal normal-case leading-relaxed rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-2xl border border-slate-700 z-[60] pointer-events-none text-left">
      {text}
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
    </div>
  </div>
);

export const Masterclass: React.FC = () => {
  const [year, setYear] = useState(2026);
  const [score, setScore] = useState(580);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [modalData, setModalData] = useState<{ q: string, detail: string } | null>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  // Chart Initialization
  useEffect(() => {
    if (!chartRef.current) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (ctx) {
      chartInstance.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Templates', 'Trended Data', 'AI Hardness', 'Compliance', 'Snapshots'],
          datasets: [{
            data: YEARLY_DATA[year].chart,
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            borderColor: '#10b981',
            borderWidth: 3,
            pointBackgroundColor: '#10b981'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { display: false },
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: { display: false, backdropColor: 'transparent' },
              pointLabels: {
                font: { size: 10 }
              }
            }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [year]);

  // Calculator Logic
  const calculations = useMemo(() => {
    let apr = 8.4;
    if (score > 620) apr = 7.2;
    if (score > 680) apr = 6.1;
    if (score > 740) apr = 5.2;
    if (score > 800) apr = 4.8;

    const principal = 450000;
    const monthlyRate = apr / 100 / 12;
    const months = 360; // 30 years

    const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

    // Max Rate Calculation (Bad Credit Baseline)
    const maxApr = 8.4;
    const maxMonthlyRate = maxApr / 100 / 12;
    const maxMonthlyPayment = (principal * maxMonthlyRate) / (1 - Math.pow(1 + maxMonthlyRate, -months));

    const lifetimeSavings = (maxMonthlyPayment - monthlyPayment) * months;

    return {
      apr: apr.toFixed(1),
      monthly: Math.round(monthlyPayment).toLocaleString(),
      savings: Math.round(lifetimeSavings).toLocaleString()
    };
  }, [score]);

  const currentData = YEARLY_DATA[year];

  return (
    <div className="font-[Plus_Jakarta_Sans,sans-serif] bg-slate-50 text-slate-900 min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 py-3 md:py-4 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Left Side: Logo + Text */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-start">
              <Logo className="h-7 md:h-10 w-auto" />
              {/* Increased top margin to strictly prevent mobile overlap */}
              <span className="text-[9px] font-bold lowercase text-emerald-600 leading-none mt-1 ml-0.5">credit master</span>
            </div>
          </div>

          {/* Right Side: Buttons/Badges */}
          <div className="flex items-center space-x-2 md:space-x-6 pr-10 md:pr-0">
            <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest hidden md:block">
              Expert Architecture Enabled
            </div>
            <button className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Master Blueprint</button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="pt-24 pb-8 md:pt-32 md:pb-12 px-6 max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <Logo className="h-16 md:h-24 w-auto" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 md:mb-6 text-slate-900">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 lowercase">credit master</span>
        </h2>
        <div className="max-w-2xl mx-auto p-4 md:p-6 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/50">
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            New to Credit Repair? It's not a secret—it's a <strong>Legal Audit</strong>. We use federal law to remove any error that isn't 100% accurate. Start your journey below.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 pb-24 md:pb-40 space-y-16 md:space-y-32">

        {/* TIMELINE SECTION */}
        <section className="scroll-mt-32">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
            {[2023, 2024, 2025, 2026].map(y => (
              <button
                key={y}
                onClick={() => setYear(y)}
                className={`px-4 py-2 text-sm md:px-10 md:py-4 md:text-base rounded-2xl border font-bold transition-all hover:bg-slate-50 ${year === y
                    ? 'bg-slate-900 text-white shadow-xl -translate-y-0.5 border-slate-900'
                    : 'bg-transparent text-slate-900 border-slate-200'
                  }`}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 items-start">
            <div className="lg:col-span-3 bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-sm border border-slate-200 animate-[fadeIn_0.4s_ease-out] min-h-[350px] md:min-h-[400px]">
              <h3 className="text-2xl md:text-4xl font-extrabold mb-4 uppercase tracking-tighter">{currentData.title}</h3>
              <p className="text-sm md:text-base text-slate-600 mb-6 md:mb-8 leading-relaxed font-medium whitespace-pre-line">{currentData.desc}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                {currentData.news.map((n, i) => (
                  <div key={i} className="p-3 md:p-4 bg-slate-50 rounded-2xl border border-slate-100 text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {n}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200 shadow-sm">
                <h4 className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 md:mb-8">Algorithm Evolution</h4>
                <div className="relative w-full max-w-[600px] mx-auto h-[250px] md:h-[320px]">
                  <canvas ref={chartRef}></canvas>
                </div>
              </div>

              {/* Expert Border Styling via Tailwind arbitrary values for gradient border simulation */}
              <div
                className="p-6 rounded-3xl bg-white shadow-lg relative"
                style={{
                  border: '2px solid transparent',
                  background: 'linear-gradient(white, white) padding-box, linear-gradient(to right, #10b981, #3b82f6) border-box'
                }}
              >
                <h4 className="font-bold text-emerald-700 text-sm mb-2 flex items-center uppercase tracking-tighter">
                  <span className="mr-2">⚡</span> Expert Strategy
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  {currentData.tactic}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* THE COST OF WAITING */}
        <section className="bg-slate-900 rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-16 text-white overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold mb-4 md:mb-6">The Cost of Waiting</h2>
              <p className="text-sm md:text-base text-slate-400 mb-8 md:mb-10 leading-relaxed">
                In 2026, interest rates are volatile. A 100-point difference in your score can save you over **$150,000** over the life of a mortgage. Use the slider to see the impact.
              </p>

              <div className="space-y-6 md:space-y-8 bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10">
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-xs md:text-sm font-bold uppercase tracking-widest text-emerald-400">Your Current Score</label>
                    <span className="text-lg md:text-xl font-black">{score}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="850"
                    value={score}
                    onChange={(e) => setScore(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg cursor-pointer accent-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10 relative group/card">
                    <div className="flex items-center mb-1">
                      <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase">Estimated APR</p>
                      <Tooltip text="Based on 2026 projected market rates for a 30-year fixed mortgage. Scores below 620 trigger subprime rates (8.4%+), while scores above 740 unlock prime rates (~5.2%)." />
                    </div>
                    <p className="text-xl md:text-2xl font-black text-white">{calculations.apr}%</p>
                  </div>
                  <div className="p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10 relative group/card">
                    <div className="flex items-center mb-1">
                      <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase">Monthly Payment</p>
                      <Tooltip text="Principal & interest for a $450k loan (30-year fixed). Does not include taxes or insurance. Improving your score lowers your rate, directly reducing this monthly obligation." />
                    </div>
                    <p className="text-xl md:text-2xl font-black text-emerald-400">${calculations.monthly}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center lg:text-left">
              <div className="inline-block p-6 md:p-10 bg-emerald-500 rounded-[2.5rem] md:rounded-[3rem] text-slate-900 shadow-2xl shadow-emerald-500/20 w-full">
                <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] opacity-70 mb-2">Total Lifetime Interest Savings</p>
                <h3 className="text-4xl md:text-6xl font-black mb-4">${calculations.savings}</h3>
                <p className="text-xs md:text-sm font-medium leading-relaxed opacity-80">
                  By moving from <span className="font-bold">{score}</span> to <span className="font-bold">750</span>, you stop paying the "Bad Credit Tax" to the banks.
                </p>
              </div>
              <p className="text-[9px] md:text-[10px] text-slate-500 mt-6 md:mt-8 italic uppercase tracking-widest">Calculated based on $450k Mortgage at 2026 Market Projected Averages</p>
            </div>
          </div>
        </section>

        {/* THE EXPERT "BLACK BOX" */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="bg-white p-6 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Secondary Suppression</h3>
            <p className="text-slate-600 text-sm mb-6 md:mb-8 leading-relaxed">
              While beginners focus on the "Big Three," masters focus on the <strong>Source</strong>. Freezing these data brokers is the secret to 2026 permanent removals.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-black text-[10px] uppercase text-emerald-600 mb-1">LexisNexis</h4>
                <p className="text-[10px] text-slate-500">Public record repository. Freeze this to delete Bankruptcies.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-black text-[10px] uppercase text-emerald-600 mb-1">SageStream</h4>
                <p className="text-[10px] text-slate-500">Retail credit data. Freeze this to delete Store Card lates.</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">2026 Action Roadmap</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-sm">Audit Your Metadata</h4>
                  <p className="text-xs text-slate-500 mt-1">Check the 'Date of Last Activity'—if it's wrong, the law mandates a deletion.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-sm">Freeze the Brokers</h4>
                  <p className="text-xs text-slate-500 mt-1">Opt-out of LexisNexis and CoreLogic to blindfold the bureau's AI.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-extrabold text-center mb-8 md:mb-12 uppercase tracking-tighter">Knowledge Base</h3>
          <div className="space-y-4">
            {MASTERCLASS_FAQS.map((f, idx) => (
              <div key={idx} className={`bg-white border transition-all duration-300 rounded-2xl overflow-hidden shadow-sm ${activeFaq === idx ? 'border-emerald-200 ring-4 ring-emerald-50' : 'border-slate-200 hover:border-emerald-200'
                }`}>
                <button
                  className="w-full text-left p-4 md:p-6 font-bold flex justify-between items-center hover:bg-slate-50 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                >
                  <span className="text-slate-900 text-base md:text-lg">{f.q}</span>
                  <span className={`text-xl md:text-2xl font-light transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-emerald-600' : 'text-slate-300'}`}>
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeFaq === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 md:p-6 pt-0">
                      <div className="text-slate-500 text-sm leading-relaxed mb-4">
                        {f.a}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalData(f);
                        }}
                        className="inline-flex items-center gap-2 text-emerald-600 font-bold text-xs md:text-sm uppercase tracking-wider hover:text-emerald-700 hover:underline transition-all group"
                      >
                        Learn More
                        <svg className="w-3 h-3 md:w-4 md:h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Info Modal */}
        {modalData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
            <div
              className="bg-white rounded-[2rem] md:rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-slate-200 relative flex flex-col"
              role="dialog"
              aria-modal="true"
            >
              <div className="p-6 md:p-8 border-b border-slate-100 sticky top-0 bg-white z-10 flex justify-between items-start">
                <h3 className="text-lg md:text-2xl font-bold text-slate-900 pr-8">{modalData.q}</h3>
                <button
                  onClick={() => setModalData(null)}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-2 -mr-2 -mt-2 rounded-full hover:bg-slate-50"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-6 md:p-8 text-slate-600 leading-relaxed text-base md:text-lg space-y-4">
                <div dangerouslySetInnerHTML={{ __html: modalData.detail }} />
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
                <button
                  onClick={() => setModalData(null)}
                  className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
            {/* Click outside to close */}
            <div className="absolute inset-0 -z-10" onClick={() => setModalData(null)}></div>
          </div>
        )}

      </main>

      <footer className="bg-slate-900 py-24 px-6 text-white text-center">
        <div className="max-w-xl mx-auto flex flex-col items-center">
          <Logo className="h-16 w-auto mb-2" />
          <div className="text-sm font-bold lowercase text-emerald-500 mb-6 tracking-widest">credit master</div>
          <p className="text-slate-400 text-xs leading-relaxed mb-8 opacity-60 uppercase tracking-widest">
            FCRA (15 U.S.C. § 1681) & CROA (§ 1679) COMPLIANT REPOSITORY
          </p>
          <div className="text-[10px] uppercase tracking-[0.3em] text-slate-700 font-black">
            &copy; 2026 UCHVA GLOBAL FINAL MASTER ARCHIVE
          </div>
        </div>
      </footer>
    </div>
  );
};
