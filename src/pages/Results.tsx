import React, { useEffect } from 'react';
import { 
  Trophy, 
  TrendingUp, 
  Users, 
  Globe, 
  Award, 
  ArrowRight, 
  Quote,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { sounds } from '../utils/audio.ts';

const Results: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const metrics = [
    { label: "Average Comp Leap", value: "+42%", description: "Verified compensation increase across all executive tiers" },
    { label: "Executive Placements", value: "500+", description: "Appointed into Fortune 500, tier-1 funds, and AI scale-ups" },
    { label: "Algorithm Pass Rate", value: "98.4%", description: "First-round ATS screening bypass accuracy" },
    { label: "Client Recommendation", value: "99.1%", description: "Based on 3-year verified post-placement surveys" }
  ];

  const caseStudies = [
    {
      title: "The $250k AI Architecture Pivot",
      role: "VP of Engineering • Series C AI Scale-Up",
      impact: "+110% Total Comp",
      timeframe: "5 Weeks",
      desc: "Repositioned a senior distributed systems architect into an executive technical strategist. Bypassed cold applications via direct CTO peer outreach, resulting in two competing $450k+ total compensation packages.",
      tags: ["AI Strategy", "Executive Narrative", "Anchor Negotiation"]
    },
    {
      title: "Global Supply Chain COO Transition",
      role: "Chief Operating Officer • Enterprise Logistics",
      impact: "+$95,000 Base",
      timeframe: "6 Weeks",
      desc: "Constructed an operational sovereignty dossier highlighting $140M in multi-regional supply optimization. Secured a direct board introduction and appointment over 80+ candidates.",
      tags: ["Global Logistics", "Board Presentation", "C-Suite Search"]
    },
    {
      title: "Private Equity MD Lateral Move",
      role: "Managing Director • Middle-Market Fund",
      impact: "+45% Carried Interest",
      timeframe: "4 Weeks",
      desc: "Executed a forensic deal-sheet audit, restructuring track-record attribution to emphasize proprietary deal origination and portfolio EBITDA expansion.",
      tags: ["Private Equity", "Deal Attribution", "Carried Interest"]
    }
  ];

  return (
    <div className="bg-white min-h-screen font-sans-luxury text-slate-900">
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 md:pt-32 md:pb-28 bg-[#050B14] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-slate-300 text-xs font-semibold tracking-wider uppercase mb-8">
            <Trophy size={13} className="text-amber-400" />
            <span>VERIFIED PLACEMENT OUTCOMES</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 text-balance">
            Forensic Proof of{' '}
            <span className="font-serif-luxury italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              Executive Impact.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Data-backed validation of our strategic positioning, algorithmic optimization, and high-authority placements across elite global enterprises.
          </p>

          <div className="flex justify-center">
            <a 
              href="#/contact" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <span>Schedule Strategy Briefing</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 mb-2 font-mono-luxury tracking-tight">
                  {m.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                  {m.label}
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pt-4 border-t border-slate-100">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Case Deconstructions</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mt-2 mb-3">
                High-Stakes Placements
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Examining the strategic narrative re-engineering behind recent six-figure transitions.
              </p>
            </div>

            <a 
              href="#/contact" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors"
            >
              <span>Submit Your Briefing</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((cs, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg">
                      {cs.impact}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{cs.timeframe}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 mb-1 tracking-tight">
                    {cs.title}
                  </h3>
                  
                  <div className="text-xs font-medium text-blue-600 mb-4">
                    {cs.role}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {cs.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {cs.tags.map((tag, ti) => (
                    <span key={ti} className="text-[11px] font-medium text-slate-500 bg-slate-50 px-2.5 py-0.5 rounded-md border border-slate-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Featured Testimonial Quote */}
      <section className="py-20 md:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Quote className="w-10 h-10 text-blue-500 mx-auto mb-6" />
        <blockquote className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight leading-snug mb-8">
          "Hireable Co. did not simply reformat my credentials; they uncovered my true economic value and structured a compelling narrative that commanded respect from the board."
        </blockquote>
        <div className="flex flex-col items-center">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
            alt="Sarah Jenkins" 
            className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 mb-3 shadow-md" 
          />
          <div className="font-bold text-slate-950 text-base">Sarah Jenkins</div>
          <div className="text-xs text-slate-500 font-medium mt-0.5">Senior Product Manager • FAANG Placement</div>
        </div>
      </section>

      {/* Final Action */}
      <section className="py-20 md:py-28 bg-[#050B14] text-white relative overflow-hidden border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Award className="w-12 h-12 text-blue-500 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Command Your True Market Valuation.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Stop leaving compensation on the table. Partner with career architects who understand high-stakes executive recruitment.
          </p>
          <a 
            href="#/contact" 
            onClick={() => sounds.play('click')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all shadow-xl shadow-blue-600/25 active:scale-95"
          >
            <span>Initiate Confidential Assessment</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default Results;
