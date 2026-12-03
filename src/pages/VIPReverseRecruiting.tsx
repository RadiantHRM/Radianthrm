import React, { useEffect } from 'react';
import { 
  Target, 
  Cpu, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award,
  Users,
  Briefcase
} from 'lucide-react';
import { sounds } from '../utils/audio.ts';

const VIPReverseRecruiting: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: <Target className="text-blue-500 w-6 h-6" />,
      title: "Confidential Market Mapping",
      desc: "We identify unlisted executive mandates that never appear on public job boards. Utilizing proprietary talent channels and private headhunter networks to position you directly before key decision-makers."
    },
    {
      icon: <Cpu className="text-blue-500 w-6 h-6" />,
      title: "Private Peer-to-Peer Outreach",
      desc: "Our specialized search agents conduct discreet, high-authority outbound campaigns on your behalf. We choreograph introductions with board members, founders, and managing partners while you remain fully anonymous."
    },
    {
      icon: <ShieldCheck className="text-blue-500 w-6 h-6" />,
      title: "Total Compensation Negotiation",
      desc: "We analyze comprehensive market compensation indices and guide multi-tier negotiations across base, performance bonuses, equity cliffs, severance packages, and sign-on incentives."
    }
  ];

  const steps = [
    { 
      step: "01", 
      title: "Executive Architecture Audit", 
      desc: "Deconstruct your career trajectory, quantifying key wins and aligning your leadership profile with the highest-tier target roles." 
    },
    { 
      step: "02", 
      title: "Target Mapping & Intel Dossier", 
      desc: "Build a bespoke universe of 50–150 target organizations, mapping hiring managers, recent executive departures, and funding milestones." 
    },
    { 
      step: "03", 
      title: "Active Outbound Representation", 
      desc: "Execute confidential outbound representation directly to C-suite and VP peers, managing applications, follow-ups, and recruiter coordination." 
    },
    { 
      step: "04", 
      title: "Anchor Negotiation Protocol", 
      desc: "Enter final offer discussions backed by comprehensive compensation benchmarks to secure maximum valuation and favorable equity covenants." 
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
            <Briefcase size={13} className="text-blue-400" />
            <span>CONFIDENTIAL TALENT REPRESENTATION</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 text-balance">
            Your Private Outsourced{' '}
            <span className="font-serif-luxury italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              Job Search Department.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            We handle role sourcing, outreach choreography, and executive positioning. You focus on your current responsibilities while we secure your next appointment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#/contact" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <span>Apply for VIP Representation</span>
              <ArrowRight size={16} />
            </a>
            <a 
              href="#the-process" 
              onClick={() => sounds.play('click')}
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition-all active:scale-95"
            >
              <span>How It Works</span>
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Private Representation</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mt-2 mb-4">
            A White-Glove Placement Pipeline
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Eliminating the friction of applying to jobs. We serve as your dedicated agents in the high-stakes executive hiring market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, i) => (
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

      {/* Process Section */}
      <section id="the-process" className="py-20 md:py-32 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Step-by-Step Execution</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 tracking-tight mt-2 mb-3">
              The Reverse Recruiting Process
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              From intake briefing to accepted offer, here is how our private placement mandate unfolds.
            </p>
          </div>

          <div className="space-y-6">
            {steps.map((item, i) => (
              <div 
                key={i} 
                className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:border-blue-400 transition-all"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 font-mono-luxury flex-shrink-0 w-14">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-1">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Final Callout */}
      <section className="py-20 md:py-28 bg-[#050B14] text-white relative overflow-hidden border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Award className="text-blue-500 w-12 h-12 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Private Executive Representation.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Due to the intensive hands-on nature of VIP Reverse Recruiting, we onboard a maximum of 6 executive clients each month.
          </p>
          <a 
            href="#/contact" 
            onClick={() => sounds.play('click')}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-blue-600/25 active:scale-95"
          >
            <span>Inquire About Availability</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default VIPReverseRecruiting;
