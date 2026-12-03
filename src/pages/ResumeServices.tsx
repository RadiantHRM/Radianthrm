import React, { useEffect } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  ShieldCheck,
  Cpu,
  TrendingUp,
  Award
} from 'lucide-react';
import { sounds } from '../utils/audio.ts';

const ResumeServices: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: <FileText className="text-blue-500 w-6 h-6" />,
      title: "Executive Dossier Architecture",
      desc: "Comprehensive forensic rebuild of your professional legacy. We position your leadership around P&L management, EBITDA expansion, and strategic governance for board and C-level evaluation."
    },
    {
      icon: <Cpu className="text-blue-500 w-6 h-6" />,
      title: "Forensic ATS Algorithmic Mapping",
      desc: "Technical semantic alignment against enterprise ATS engines (Workday, Taleo, Greenhouse, Ashby). We ensure 99%+ parsing accuracy, weighted keyword density, and algorithm prioritization."
    },
    {
      icon: <TrendingUp className="text-blue-500 w-6 h-6" />,
      title: "High-Authority Market Repositioning",
      desc: "Transforming specialized or legacy domain experience into an undeniable high-growth commercial narrative. Aligned with current high-stakes executive hiring mandates."
    }
  ];

  const tiers = [
    {
      title: "Strategic Advisory",
      price: "$499",
      target: "Mid to Senior Managers",
      features: [
        "Forensic ATS Vulnerability Audit",
        "Algorithmic Semantic Keyword Alignment",
        "Executive Summary & Core Narrative Re-Engineering",
        "Direct 1-on-1 Consultation Call",
        "ATS-Compliant Source Files & Executive PDF"
      ]
    },
    {
      title: "Executive Dossier",
      price: "$999",
      target: "Directors, VPs & Senior Leaders",
      popular: true,
      features: [
        "Everything in Strategic Advisory",
        "Full C-Suite Narrative Deconstruction",
        "Executive LinkedIn Authority Profile Rebrand",
        "Strategic Cover Briefing for Headhunters",
        "Anchor Protocol Salary Negotiation Framework",
        "Priority 48-Hour Turnaround & Unlimited Revisions"
      ]
    },
    {
      title: "Board & C-Suite Suite",
      price: "$1,999",
      target: "C-Level, Managing Directors & Founders",
      features: [
        "Everything in Executive Dossier",
        "Board Bio & Executive Governance Dossier",
        "Private Headhunter Executive One-Sheet",
        "Direct Advisory with Founding Architect Isaac Ademola",
        "Confidential Outbound Representation Briefing",
        "6-Month Advisory Access for Ongoing Negotiations"
      ]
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
            <Sparkles size={13} className="text-blue-400" />
            <span>EXECUTIVE DOSSIER ARCHITECTURE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 text-balance">
            Engineered Resumes That Command{' '}
            <span className="font-serif-luxury italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              the Boardroom.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Deconstructing your professional legacy into an irresistible economic business case that bypasses algorithmic filters and commands executive compensation.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#/contact" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <span>Initiate Strategic Audit</span>
              <ArrowRight size={16} />
            </a>
            <a 
              href="#service-tiers" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all active:scale-95"
            >
              <span>Review Service Tiers</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">The Methodology</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mt-2 mb-4">
            Precision Career Re-Engineering
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Every document is treated as an investment memorandum detailing your past ROI and future commercial capacity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, i) => (
            <div 
              key={i} 
              className="p-8 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-950 mb-3 tracking-tight">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tiers Section */}
      <section id="service-tiers" className="py-20 md:py-32 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 md:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Engagement Levels</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mt-2 mb-3">
              Investment Tiers & Deliverables
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto">
              Transparent, flat-rate pricing. Full intellectual property ownership with guaranteed ATS compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {tiers.map((tier, i) => (
              <div 
                key={i} 
                className={`bg-white p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                  tier.popular 
                    ? 'border-blue-600 shadow-xl shadow-blue-600/10 relative' 
                    : 'border-slate-200/80 shadow-sm hover:shadow-lg'
                }`}
              >
                <div>
                  {tier.popular && (
                    <div className="inline-block bg-blue-600 text-white px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-4">
                      Most Selected by VPs & Directors
                    </div>
                  )}
                  
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{tier.target}</div>
                  <h3 className="text-2xl font-black text-slate-950 mb-2 tracking-tight">{tier.title}</h3>
                  
                  <div className="text-4xl font-extrabold text-blue-600 font-mono-luxury mb-6 tracking-tight">
                    {tier.price}
                  </div>

                  <div className="border-t border-slate-100 pt-6 mb-8">
                    <ul className="space-y-3.5">
                      {tier.features.map((f, fi) => (
                        <li key={fi} className="flex items-start gap-2.5 text-slate-700 text-sm leading-relaxed">
                          <CheckCircle2 size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a 
                  href="#/contact" 
                  onClick={() => sounds.play('click')}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all active:scale-95 block ${
                    tier.popular 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20' 
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  Select {tier.title}
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Final Callout */}
      <section className="py-20 md:py-28 bg-[#050B14] text-white relative overflow-hidden border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Award className="text-blue-500 w-12 h-12 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Ready to Position Your Career for Executive Elevation?
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Connect with our advisory team to diagnose your current materials and architect your high-authority narrative.
          </p>
          <a 
            href="#/contact" 
            onClick={() => sounds.play('click')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-blue-600/25 active:scale-95"
          >
            <span>Initiate Confidential Briefing</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default ResumeServices;
