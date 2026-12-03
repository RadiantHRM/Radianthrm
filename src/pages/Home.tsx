import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Star,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Plus,
  Minus,
  Quote,
  Info,
  Sparkles,
  Target,
  Briefcase,
  Award,
  ArrowUpRight
} from 'lucide-react';
import { SERVICE_PILLARS, TESTIMONIALS, CountUp } from '../constants.tsx';
import { sounds } from '../utils/audio';
import { COMPANY_DATA } from '../components/CompanyLogos';

const HERO_CHIPS = [
  {
    label: 'ATS-Engineered',
    icon: Sparkles,
    dotClass: 'bg-sky-400 text-slate-950',
    pos: 'top-[2%] left-[10%] md:left-[18%]',
    mobileOffset: '-translate-x-1',
    duration: 2.8,
    delay: 0
  },
  {
    label: 'Strategic Brand',
    icon: Target,
    dotClass: 'bg-blue-500 text-white',
    pos: 'top-[9%] right-[8%] md:right-[16%]',
    mobileOffset: 'translate-y-3 translate-x-1',
    duration: 3.1,
    delay: 0.35
  },
  {
    label: 'Reverse Recruiting',
    icon: Briefcase,
    dotClass: 'bg-indigo-400 text-slate-950',
    pos: 'top-[54%] left-[2%] lg:left-[4%]',
    mobileOffset: 'translate-x-2',
    duration: 3.3,
    delay: 0.7
  },
  {
    label: 'LinkedIn Authority',
    icon: TrendingUp,
    dotClass: 'bg-emerald-400 text-slate-950',
    pos: 'top-[44%] right-[2%] lg:right-[4%]',
    mobileOffset: 'translate-y-3 -translate-x-1',
    duration: 2.9,
    delay: 0.5
  },
  {
    label: 'Executive Bio',
    icon: ShieldCheck,
    dotClass: 'bg-blue-400 text-slate-950',
    pos: 'bottom-[3%] left-[10%] md:left-[16%]',
    mobileOffset: '-translate-x-1',
    duration: 3.2,
    delay: 0.2
  },
  {
    label: 'Offer Leverage',
    icon: Award,
    dotClass: 'bg-cyan-400 text-slate-950',
    pos: 'bottom-[10%] right-[10%] md:right-[17%]',
    mobileOffset: 'translate-y-3 translate-x-2',
    duration: 3.0,
    delay: 0.85
  }
];

const SHOWCASE_PILLS = [
  { label: 'ATS Audits', href: '#/scanner' },
  { label: 'Executive Brand', href: '#/resume-services' },
  { label: 'VIP Recruiting', href: '#/reverse-recruiting' },
  { label: 'Anchor Protocol', href: '#/coaching' },
  { label: 'LinkedIn Authority', href: '#/linkedin-optimization' },
  { label: 'Direct Outreach', href: '#/contact' }
];

const Home: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  const statsRef = useRef<HTMLDivElement>(null);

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

  const trackRecordStats = [
    {
      value: 98,
      suffix: '%',
      caption: 'Interview conversion rate across audited client resumes'
    },
    {
      value: 500,
      suffix: '+',
      caption: 'Executives & specialists placed in leading organizations'
    },
    {
      value: 38,
      suffix: '%',
      caption: 'Average total compensation jump via Anchor Protocol'
    }
  ];

  const faqs = [
    {
      q: 'How does the VIP Reverse Recruiting service work?',
      a: 'Our team acts as your dedicated career agents. We source hidden roles, handle the aggressive outbound applications, and network directly with decision-makers to land you interviews while you focus on your current role. We effectively become your outsourced job search department.'
    },
    {
      q: 'Are your resumes truly ATS-optimized?',
      a: "Yes. We use forensic keyword mapping and semantic intent analysis based on current FAANG-grade screening algorithms. Unlike basic 'stuffing', we align your achievements with the specific data points that internal hiring software is programmed to prioritize."
    },
    {
      q: 'What makes Hireable Co. different from standard resume writers?',
      a: 'Standard writers provide summaries; we provide business cases. We re-engineer your professional narrative to focus on impact quantification and high-authority positioning. We treat your career as a revenue-generating asset that needs a compelling ROI presentation.'
    },
    {
      q: 'How do I securely transmit my current documents?',
      a: "You can use our 'Direct Briefing' portal on the Contact page. All documents are processed via an encrypted link and stored in an isolated registry accessible only by our founding architect."
    },
    {
      q: 'Do you offer coaching for salary negotiation?',
      a: 'Our Executive and VIP tiers include intensive negotiation sessions where we teach you the Anchor Protocol. This framework ensures you enter conversations with a pre-calculated market value that commands respect and maximizes total compensation packages.'
    },
    {
      q: 'What is the typical turnaround time?',
      a: 'Our standard forensic audit is delivered within 24-48 hours. Full narrative re-engineering typically takes 5-7 business days to ensure the quality required for high-stakes executive placement.'
    }
  ];

  return (
    <div className="overflow-hidden bg-white">
      {/* Band 1: Niche-Aligned Full-Bleed Executive Career Hero */}
      <section className="relative bg-[#040D1B] text-white overflow-hidden py-16 sm:py-24 md:py-28">
        {/* Full-Bleed Executive Tailored Suit & Corporate Staircase Backdrop */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/assets/hero-exec.jpg"
            alt=""
            className="w-full h-full object-cover object-[center_24%] opacity-90"
          />
          {/* Subtle Navy Grading + Seamless Transition into Band 2 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/35 via-[#040D1B]/25 to-[#040D1B]" />
          {/* Localized Center Radial Cushion for Crisp Typography Contrast */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_54%_54%_at_50%_54%,rgba(4,13,27,0.78)_0%,rgba(4,13,27,0.42)_58%,transparent_100%)]" />
        </div>

        {/* Bounded Stage so Scattered Badges Frame Text Across Split-Pane & Desktop Viewports */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Scattered Bouncing Capability Badges (Tablet & Desktop >= 640px) */}
          <div aria-hidden="true" className="hidden sm:block">
            {HERO_CHIPS.map((chip) => {
              const Icon = chip.icon;
              return (
                <motion.div
                  key={chip.label}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: chip.duration,
                    delay: chip.delay,
                    repeat: Infinity,
                    repeatType: 'loop',
                    ease: 'easeInOut'
                  }}
                  whileHover={{ scale: 1.07 }}
                  style={{ willChange: 'transform' }}
                  className={`absolute ${chip.pos} z-20 inline-flex items-center gap-2 rounded-full bg-[#071933]/85 backdrop-blur-md border border-white/20 px-3.5 py-1.5 shadow-xl shadow-black/35 cursor-default`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center ${chip.dotClass}`}>
                    <Icon size={11} strokeWidth={2.5} />
                  </span>
                  <span className="text-xs font-semibold tracking-tight text-slate-100 whitespace-nowrap">
                    {chip.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Hero Typography & Dual Pill CTAs */}
          <div className="relative z-20 max-w-3xl mx-auto text-center py-6 sm:py-20 md:py-24">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#071933]/80 backdrop-blur-sm border border-blue-400/35 px-3.5 py-1 text-[11px] font-mono-luxury uppercase tracking-[0.2em] text-blue-300 mb-6 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span>Global Career Architects</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.06] text-white text-balance mb-6 drop-shadow-[0_4px_24px_rgba(4,13,27,0.9)]">
              Forensic clarity. Real strategy. <br className="hidden sm:block" />
              <span className="text-blue-400">Career dominance.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-md mx-auto leading-relaxed font-normal mb-9 drop-shadow-[0_2px_12px_rgba(4,13,27,0.95)]">
              We help professionals and executives bypass algorithmic filters, re-engineer their narrative, and command market-leading offers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#/resume-services"
                onClick={() => sounds.play('click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3.5 text-sm font-bold tracking-wide transition-all active:scale-95"
              >
                <span>Explore Services</span>
              </a>
              <a
                href="#/contact"
                onClick={() => sounds.play('click')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 text-sm font-bold tracking-wide shadow-lg shadow-blue-600/30 transition-all active:scale-95"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="mt-6">
              <a
                href="#/scanner"
                onClick={() => sounds.play('click')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300/90 hover:text-blue-200 transition-colors"
              >
                <span>Or run a free ATS Resume Audit</span>
                <ChevronRight size={14} />
              </a>
            </div>

            {/* Staggered Bouncing Capability Grid on Small Mobile (< 640px) */}
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-4 max-w-xs mx-auto sm:hidden">
              {HERO_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <div key={chip.label} className={`flex justify-center ${chip.mobileOffset}`}>
                    <motion.span
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: chip.duration,
                        delay: chip.delay,
                        repeat: Infinity,
                        repeatType: 'loop',
                        ease: 'easeInOut'
                      }}
                      style={{ willChange: 'transform' }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#071933]/90 border border-white/15 px-3 py-1.5 text-[11px] font-medium text-slate-200 shadow-md"
                    >
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center ${chip.dotClass}`}>
                        <Icon size={9} strokeWidth={2.5} />
                      </span>
                      <span className="whitespace-nowrap">{chip.label}</span>
                    </motion.span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Dark Split Track Record + Sliding White Company Logo Cards */}
      <section className="bg-[#040D1B] text-white border-t border-white/5 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Kicker */}
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>Placement Track Record</span>
              </div>
            </div>

            {/* Right Narrative + 3-Column Metrics */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.14] text-blue-400 mb-5 max-w-2xl">
                Over a decade helping ambitious leaders break career ceilings.
              </h2>
              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-2xl mb-12">
                From forensic ATS re-engineering to direct executive outreach and compensation negotiation, we combine market intelligence with sharp positioning so top-tier employers compete for your candidacy.
              </p>

              <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 pt-4 border-t border-white/10">
                {trackRecordStats.map((stat, idx) => (
                  <div key={idx} className="group">
                    <div className="text-4xl md:text-5xl font-bold text-blue-400 font-mono-luxury tracking-tight mb-2">
                      <CountUp end={stat.value} suffix={stat.suffix} shouldAnimate={statsVisible} />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-snug">
                      {stat.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal White Rounded Company Cards Marquee */}
        <div className="mt-16 md:mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5">
            <p className="text-[10px] font-mono-luxury uppercase tracking-[0.35em] text-slate-500">
              Helping clients get hired at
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
                  className="inline-flex items-center gap-3 flex-shrink-0 bg-white text-slate-900 rounded-xl px-6 py-4 shadow-md border border-white/10 hover:scale-[1.02] transition-transform duration-300"
                >
                  <span className="flex items-center justify-center flex-shrink-0">
                    {item.logo}
                  </span>
                  <span className="text-base md:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Band 3: Light Editorial About Split + Dark Placement Lift UI Card */}
      <section className="py-20 md:py-32 bg-white text-[#071933]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-slate-500 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>About Hireable Co.</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#071933] tracking-tight leading-[1.12] mb-6">
                We help professionals sharpen their narrative and advance with clarity.
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl mb-9">
                We bring forensic resume precision, ATS keyword architecture, and VIP reverse recruiting to ensure decision-makers recognize your business ROI on sight.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#/about"
                  onClick={() => sounds.play('click')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#071933] hover:bg-blue-700 text-white px-7 py-3.5 text-sm font-bold tracking-wide transition-colors shadow-lg shadow-slate-900/15"
                >
                  <span>Learn More</span>
                  <ChevronRight size={16} />
                </a>
                <a
                  href="#/scanner"
                  onClick={() => sounds.play('click')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 px-3 py-2 transition-colors"
                >
                  <span>Run ATS Scanner</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Dark Performance / Placement Lift Card */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <div className="relative w-full max-w-md rounded-3xl bg-[#040D1B] text-white p-7 sm:p-8 shadow-2xl border border-slate-800 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-blue-600/20 blur-3xl pointer-events-none"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-10">
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">Placement Lift</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Verified client trajectory & screening metrics
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 border border-blue-400/25 px-3 py-1 text-[11px] font-semibold text-blue-300">
                      <TrendingUp size={12} />
                      <span>Verified ROI</span>
                    </span>
                  </div>

                  {/* Hero Metric inside Card */}
                  <div className="mb-10">
                    <div className="flex items-baseline gap-3">
                      <span className="text-5xl sm:text-6xl font-bold text-blue-400 font-mono-luxury tracking-tight">
                        +38%
                      </span>
                      <span className="inline-flex items-center rounded-full bg-blue-500/20 border border-blue-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-blue-200">
                        Avg. Salary Jump
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      Backed by a 98% ATS screening pass rate across executive tiers
                    </p>
                  </div>

                  {/* Capability Pill Grid */}
                  <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                    {SHOWCASE_PILLS.map((pill) => (
                      <a
                        key={pill.label}
                        href={pill.href}
                        onClick={() => sounds.play('click')}
                        className="rounded-full bg-white/5 hover:bg-blue-600/30 border border-white/10 hover:border-blue-400/40 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors"
                      >
                        {pill.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Core Methodology Section */}
      <section className="py-20 md:py-32 bg-[#F8FAFC] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-luxury uppercase tracking-[0.22em] text-blue-700 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span>Service Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#071933] mb-5 tracking-tight">
              Our Core Methodology
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg font-medium leading-relaxed">
              End-to-end career acceleration through authority branding and strategic placement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white p-8 sm:p-10 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-200/70 hover:border-blue-300 hover:-translate-y-2 transition-all duration-500 flex flex-col group"
              >
                <div className="w-14 h-14 bg-[#F0F6FF] rounded-2xl flex items-center justify-center mb-8 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  {pillar.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#071933] mb-4 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 mb-8 text-sm md:text-base leading-relaxed flex-grow">
                  {pillar.description}
                </p>
                <a
                  href={pillar.link}
                  onClick={() => sounds.play('click')}
                  className="inline-flex items-center text-blue-600 font-bold uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform"
                >
                  <span>Explore Protocol</span>
                  <ChevronRight size={16} className="ml-1.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5: Impact Reports Horizontal Marquee */}
      <section className="py-20 md:py-32 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 mb-14 text-center">
          <div className="inline-flex items-center space-x-2 bg-[#F0F6FF] border border-blue-200 px-4 py-1.5 rounded-full text-blue-700 text-[11px] font-bold mb-4 tracking-widest uppercase">
            <TrendingUp size={14} className="text-blue-600" />
            <span>Verified Client Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#071933] mb-4 tracking-tight">
            Impact Reports
          </h2>
          <p className="text-slate-600 font-medium text-sm md:text-base max-w-xl mx-auto">
            Real placement outcomes, compensation leaps, and executive trajectory shifts.
          </p>
        </div>

        <div className="relative flex overflow-x-hidden w-full select-none py-4">
          <motion.div
            className="flex items-stretch gap-6 md:gap-8 px-4 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: 48,
              repeat: Infinity,
              repeatType: 'loop'
            }}
            style={{ willChange: 'transform' }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
              <div
                key={`${t.id}-${idx}`}
                className="w-[310px] sm:w-[380px] md:w-[440px] flex-shrink-0 bg-white p-7 sm:p-8 rounded-3xl shadow-lg shadow-slate-200/60 border border-slate-200/80 hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3.5 mb-4">
                    <div className="relative flex-shrink-0">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-12 h-12 md:w-14 md:h-14 rounded-2xl object-cover border-2 border-slate-100 shadow-sm"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-lg shadow-sm">
                        <ShieldCheck size={12} />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-base sm:text-lg font-bold text-[#071933] leading-tight truncate">
                        {t.name}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5 truncate">
                        {t.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 text-amber-400 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={15} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-slate-700 text-sm sm:text-[15px] md:text-base font-normal leading-relaxed italic line-clamp-4">
                    "{t.content}"
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                  {t.salaryIncrease ? (
                    <div className="inline-flex items-center gap-1.5 bg-[#F0F6FF] text-blue-700 border border-blue-200/80 px-3 py-1.5 rounded-xl font-bold text-xs tracking-tight">
                      <TrendingUp size={14} className="text-blue-600 flex-shrink-0" />
                      <span>{t.salaryIncrease} Increase</span>
                    </div>
                  ) : (
                    <div />
                  )}

                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
                    <CheckCircle2 size={12} className="text-emerald-500" />
                    <span>Verified Result</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Band 6: Strategic Briefing FAQ */}
      <section id="faq" className="py-20 md:py-32 bg-[#F8FAFC] border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#071933] tracking-tight mb-4">
              Strategic Briefing
            </h2>
            <p className="text-slate-500 font-mono-luxury uppercase tracking-[0.25em] text-[11px]">
              Frequently Asked Protocols
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200/80 rounded-3xl bg-white overflow-hidden transition-all duration-300 hover:border-blue-200 shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => {
                    sounds.play('click');
                    setActiveFaq(activeFaq === i ? null : i);
                  }}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left gap-4"
                >
                  <span
                    className={`text-base sm:text-lg md:text-xl font-bold tracking-tight transition-colors ${
                      activeFaq === i ? 'text-blue-600' : 'text-[#071933]'
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      activeFaq === i ? 'rotate-180 text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {activeFaq === i ? <Minus size={22} /> : <Plus size={22} />}
                  </div>
                </button>
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    activeFaq === i ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <div className="px-6 sm:px-8 pb-8">
                    <div className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-100">
                      <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed">
                        {faq.a}
                      </p>
                      <div className="mt-5 flex items-center text-blue-600 text-xs font-bold uppercase tracking-widest">
                        <Info size={14} className="mr-2" />
                        <span>Protocol Verified Information</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="text-slate-500 font-medium mb-5">
              Still have questions about our specific engagement models?
            </p>
            <a
              href="#/contact"
              onClick={() => sounds.play('click')}
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-bold uppercase tracking-[0.18em] text-xs transition-colors"
            >
              <span>Request Private Briefing</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Band 7: Founder Quote */}
      <section className="py-20 md:py-32 bg-[#040D1B] text-white relative">
        <div className="absolute inset-0 bg-blue-600/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full md:w-5/12 max-w-md">
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-white/5 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200"
                  alt="Isaac Ademola"
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <div className="text-2xl font-extrabold tracking-tight">ISAAC ADEMOLA</div>
                  <div className="text-[10px] font-mono-luxury uppercase tracking-[0.3em] text-blue-400">
                    Founder & Chief Architect
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-7/12 text-center md:text-left">
              <Quote className="text-blue-500 mb-6 mx-auto md:mx-0" size={48} />
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-[1.12] tracking-tight">
                "Every professional deserves a <span className="text-blue-400">voice</span> that commands respect."
              </h2>
              <p className="text-slate-300 text-lg md:text-xl mb-10 leading-relaxed italic font-medium">
                "Your value shouldn't be trapped in a document. We set your narrative free and align it with market reality."
              </p>
              <a
                href="#/founder"
                onClick={() => sounds.play('click')}
                className="bg-white text-[#071933] px-9 py-4 rounded-full font-bold text-base hover:bg-blue-50 transition shadow-xl inline-flex items-center space-x-2 active:scale-95"
              >
                <span>Meet the Founder</span>
                <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
