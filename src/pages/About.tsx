import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  XCircle
} from 'lucide-react';
import { CountUp } from '../constants.tsx';
import { COMPANY_DATA } from '../components/CompanyLogos';
import { sounds } from '../utils/audio.ts';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Forensic Audit & Market Calibration',
    description:
      'We dissect your existing career assets against real-time applicant tracking systems and hiring benchmarks to isolate positioning gaps.',
    icon: Compass
  },
  {
    step: '02',
    title: 'Business-Case Narrative Engineering',
    description:
      'Generic responsibility lists are replaced with quantified P&L impact, operational scale, and boardroom-ready executive leadership stories.',
    icon: Layers
  },
  {
    step: '03',
    title: 'Executive Footprint & LinkedIn Authority',
    description:
      'We optimize every recruiter-facing touchpoint—resume architecture, executive bio, and LinkedIn boolean relevance—so inbound opportunities find you.',
    icon: Target
  },
  {
    step: '04',
    title: 'VIP Reverse Recruiting & Offer Leverage',
    description:
      'Our specialists execute targeted outbound campaigns to hiring decision-makers and guide your compensation talks using the Anchor Protocol.',
    icon: Award
  }
];

const CORE_VALUES = [
  {
    title: 'Forensic Precision',
    description:
      'Every headline, metric, and keyword is intentional—calibrated for both algorithmic screening engines and human executives.',
    icon: Sparkles
  },
  {
    title: 'Unapologetic Authority',
    description:
      'We never write passive summaries. We frame your track record as the clear commercial solution to high-stakes organizational challenges.',
    icon: ShieldCheck
  },
  {
    title: 'Confidential Representation',
    description:
      'Senior transitions require discretion. All executive briefs, career dossiers, and outreach campaigns operate under strict privacy controls.',
    icon: Users
  }
];

const TRADITIONAL_VS_HIREABLE = {
  traditional: [
    'Generic visual templates that break ATS parsing',
    'Duty-based bullet points focused on past tasks',
    'Keyword stuffing without semantic role alignment',
    'Zero support once the document is emailed'
  ],
  hireable: [
    'Clean dual-parsed architecture built for modern ATS',
    'ROI-driven executive business cases & revenue impact',
    'Data-backed semantic mapping to target leadership tiers',
    'End-to-end VIP reverse recruiting & salary anchoring'
  ]
};

const About: React.FC = () => {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 98, suffix: '%', label: 'Interview Conversion Rate' },
    { value: 500, suffix: '+', label: 'Leaders Placed Globally' },
    { value: 38, suffix: '%', label: 'Avg. Compensation Lift' },
    { value: 48, suffix: 'h', label: 'Forensic Audit Turnaround' }
  ];

  return (
    <div className="bg-white text-[#071933] overflow-hidden">
      {/* 1. Full-Bleed Architectural Hero */}
      <section className="relative bg-[#040D1B] text-white py-24 sm:py-32 md:py-40 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/assets/about-hq.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/65 via-[#071933]/55 to-[#040D1B]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_60%_at_50%_50%,rgba(4,13,27,0.86)_0%,rgba(4,13,27,0.52)_60%,rgba(4,13,27,0.3)_100%)]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#071933]/85 backdrop-blur-sm border border-blue-400/35 px-4 py-1.5 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-300 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>About Hireable Co.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.06] text-white text-balance mb-6 drop-shadow-[0_4px_24px_rgba(4,13,27,0.9)]">
            We architect executive careers <br className="hidden md:block" />
            <span className="text-blue-400">with forensic precision.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed mb-10">
            Hireable Co. is a strategic career engineering firm built for high-performing specialists, directors, and executives ready to command market-leading offers without leaving their trajectory to chance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#/resume-services"
              onClick={() => sounds.play('click')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 text-sm font-bold tracking-wide shadow-lg shadow-blue-600/30 transition-all active:scale-95"
            >
              <span>Explore Engagement Tiers</span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href="#/contact"
              onClick={() => sounds.play('click')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-8 py-3.5 text-sm font-bold tracking-wide transition-all active:scale-95"
            >
              <span>Book Strategy Briefing</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Origin Story & Visual Collage */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Story */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-700">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Why We Exist</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#071933] tracking-tight leading-[1.12]">
                Talented leaders rarely stall from lack of skill. They stall from weak positioning.
              </h2>

              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Modern enterprise hiring filters candidates through layered applicant tracking algorithms long before a hiring partner reads a single sentence. Brilliant operators lose out daily because their credentials are formatted like historical job logs instead of commercial value propositions.
              </p>

              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Hireable Co. bridges that gap. Combining executive search intelligence, semantic ATS calibration, and hands-on reverse recruiting, we turn your professional history into an undeniable business case that commands interviews and higher compensation bands.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="text-sm font-bold text-[#071933] mb-1">Built for High Stakes</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Tailored for mid-career climbers, VP candidates, and C-Suite leaders navigating competitive transitions.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="text-sm font-bold text-[#071933] mb-1">Global Search Reach</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Proven client placements across North America, Europe, and high-growth remote ecosystems.
                  </p>
                </div>
              </div>
            </div>

            {/* Layered 2-Photo Collage */}
            <div className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3]">
                  <img
                    src="/assets/about-advisory.jpg"
                    alt="Executive career strategy consultation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-4 rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[3/4]">
                  <img
                    src="/assets/hero-exec.jpg"
                    alt="Executive readiness and leadership positioning"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Secondary Wide Frame Below */}
                <div className="col-span-7 rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] mt-2">
                  <img
                    src="/assets/about-craft.jpg"
                    alt="Forensic resume engineering and portfolio drafting"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Midnight Navy Floating Highlight Card */}
                <div className="col-span-5 bg-[#040D1B] text-white p-6 rounded-3xl shadow-2xl border border-slate-800 mt-2">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono-luxury uppercase tracking-[0.2em] text-blue-400 mb-3">
                    <TrendingUp size={13} />
                    <span>Verified Impact</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-white font-mono-luxury tracking-tight mb-1">
                    98%
                  </div>
                  <p className="text-xs text-slate-400 leading-snug">
                    Interview conversion rate across audited executive dossiers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Impact Metrics & Partner Ecosystem */}
      <section className="bg-[#040D1B] text-white py-20 md:py-28 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-400 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>Measured Trajectory</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                Results engineered, never left to luck.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Every narrative overhaul and outreach sprint is measured by real hiring manager engagement, screening pass rates, and total compensation uplift across Fortune 500 enterprises and venture-backed scale-ups.
              </p>
            </div>
          </div>

          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-10 border-t border-white/10"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#071933]/70 border border-white/10 p-6 sm:p-7"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-400 font-mono-luxury tracking-tight mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} shouldAnimate={statsVisible} />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* White Company Logo Card Marquee */}
        <div className="mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5">
            <p className="text-[10px] font-mono-luxury uppercase tracking-[0.35em] text-slate-500">
              Where our clients secure roles
            </p>
          </div>
          <div className="relative flex overflow-x-hidden w-full select-none py-2">
            <motion.div
              className="flex items-center gap-4 md:gap-5 px-4 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                ease: 'linear',
                duration: 38,
                repeat: Infinity,
                repeatType: 'loop'
              }}
              style={{ willChange: 'transform' }}
            >
              {COMPANY_DATA.concat(COMPANY_DATA).map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="inline-flex items-center gap-3 flex-shrink-0 bg-white text-slate-900 rounded-xl px-6 py-3.5 shadow-md"
                >
                  <span className="flex items-center justify-center flex-shrink-0">{item.logo}</span>
                  <span className="text-sm md:text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Methodology & Visual Workshop Banner */}
      <section className="py-20 md:py-32 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-700 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>Our 4-Phase Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#071933] tracking-tight leading-[1.12] mb-5">
                A disciplined methodology built around hiring psychology.
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                We reject cookie-cutter templates. Each client moves through a four-stage forensic transformation that aligns executive documents, digital authority, and outbound market access.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] relative">
                <img
                  src="/assets/about-workshop.jpg"
                  alt="Career strategy mapping session"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
                  <span className="text-xs font-mono-luxury uppercase tracking-widest text-blue-300">
                    Hireable Co. Strategic Desk
                  </span>
                  <span className="text-xs font-semibold bg-white/15 backdrop-blur-md px-3 py-1 rounded-full">
                    4-Phase Protocol
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#F0F6FF] text-blue-600 flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-mono-luxury font-bold text-slate-400">
                      PHASE {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#071933] mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-grow">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Standard Comparison + Core Values */}
      <section className="py-20 md:py-32 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-700 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>The Hireable Standard</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#071933] tracking-tight mb-4">
              Why Leaders Choose Forensic Representation
            </h2>
            <p className="text-slate-600 text-base md:text-lg">
              The difference between a decorative document and an executive placement engine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-8 sm:p-10">
              <div className="text-xs font-mono-luxury uppercase tracking-[0.2em] text-slate-500 mb-3">
                Conventional Approach
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Standard Resume Writers
              </h3>
              <ul className="space-y-4">
                {TRADITIONAL_VS_HIREABLE.traditional.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                    <XCircle size={18} className="text-slate-400 flex-shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#040D1B] text-white border border-slate-800 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
              />
              <div className="relative z-10">
                <div className="text-xs font-mono-luxury uppercase tracking-[0.2em] text-blue-400 mb-3">
                  Hireable Co. Protocol
                </div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Executive Career Architecture
                </h3>
                <ul className="space-y-4">
                  {TRADITIONAL_VS_HIREABLE.hireable.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-slate-200 text-sm sm:text-base">
                      <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-8 rounded-3xl bg-[#F0F6FF]/60 border border-blue-100"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-[#071933] mb-2">{val.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Founder & Leadership Spotlight */}
      <section className="py-20 md:py-32 bg-[#040D1B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-md mx-auto rounded-[2.25rem] overflow-hidden border-4 border-white/10 shadow-2xl relative group">
                <img
                  src="/assets/about-founder.jpg"
                  alt="Isaac Ademola, Founder & Chief Architect"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-2xl font-extrabold tracking-tight text-white">
                    ISAAC ADEMOLA
                  </div>
                  <div className="text-[11px] font-mono-luxury uppercase tracking-[0.25em] text-blue-400 mt-1">
                    Founder & Chief Architect
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>Leadership</span>
              </div>

              <Quote className="text-blue-500" size={40} />

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                "We democratized executive search intelligence so ambitious professionals control their own market value."
              </h2>

              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                With over a decade across executive search, growth strategy, and professional narrative architecture, Isaac Ademola founded Hireable Co. to eliminate guesswork for high-impact talent. Every engagement is guided by a clear mandate: turn unseen accomplishments into boardroom-level leverage.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="#/founder"
                  onClick={() => sounds.play('click')}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#071933] hover:bg-blue-50 px-7 py-3.5 text-sm font-bold transition-colors"
                >
                  <span>Read Full Founder Manifesto</span>
                  <ChevronRight size={16} />
                </a>
                <a
                  href="#/results"
                  onClick={() => sounds.play('click')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:bg-white/10 text-white px-7 py-3.5 text-sm font-bold transition-colors"
                >
                  <span>View Client Results</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Conversion Banner */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-[#071933] via-[#0A254C] to-[#1D4ED8] text-white p-10 sm:p-14 md:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-300 mb-3">
                Ready for Your Next Tier
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                Start with a forensic baseline or partner with our desk directly.
              </h2>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                Benchmark your current resume against enterprise screening filters in seconds, or book a confidential strategy session.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full sm:w-auto flex-shrink-0">
              <a
                href="#/scanner"
                onClick={() => sounds.play('click')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#071933] hover:bg-blue-50 px-8 py-4 text-sm font-bold shadow-lg transition-all"
              >
                <span>Run Free ATS Scan</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="#/contact"
                onClick={() => sounds.play('click')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-8 py-4 text-sm font-bold transition-all"
              >
                <span>Schedule Strategy Call</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
