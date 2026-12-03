import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Briefcase, Sparkles } from 'lucide-react';

interface PartnerOrg {
  name: string;
  category: 'Tech' | 'Finance' | 'Consulting' | 'Enterprise';
  recentPlacement: string;
  logo: React.ReactNode;
}

export const PARTNER_ORGANIZATIONS: PartnerOrg[] = [
  {
    name: 'Google',
    category: 'Tech',
    recentPlacement: 'Staff Product Manager • L7',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
        <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
      </svg>
    )
  },
  {
    name: 'Microsoft',
    category: 'Tech',
    recentPlacement: 'Principal Engineering Manager',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24">
        <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
        <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
        <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
        <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
      </svg>
    )
  },
  {
    name: 'Meta',
    category: 'Tech',
    recentPlacement: 'Director of Product Strategy',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="#0081FB">
        <path d="M12 6.5c-2.3 0-4.3 1.2-5.4 3-1.3 2.1-1.7 4.7-1.1 7.2.5 2 1.9 3.3 3.7 3.3 1.8 0 3.2-1.3 4.2-3 1-1.8 1.4-4 1.4-5.5 0-2.8-1.3-5-2.8-5zm-5 7.6c-.3-1.5 0-3.1.8-4.4.7-1.2 1.9-2 3.2-2 .8 0 1.6.4 2.2 1.1-1.4 2.4-2.8 4.4-4.2 5.3-.7 0-1.4 0-2-.0zm10-7.6c-1.5 0-2.8 2.2-2.8 5 0 1.5.4 3.7 1.4 5.5 1 1.7 2.4 3 4.2 3 1.8 0 3.2-1.3 3.7-3.3.6-2.5.2-5.1-1.1-7.2-1.1-1.8-3.1-3-5.4-3zm1 8.7c-1.4-.9-2.8-2.9-4.2-5.3.6-.7 1.4-1.1 2.2-1.1 1.3 0 2.5.8 3.2 2 .8 1.3 1.1 2.9.8 4.4z"/>
      </svg>
    )
  },
  {
    name: 'Amazon',
    category: 'Tech',
    recentPlacement: 'Senior Director of Operations',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="#FF9900">
        <path d="M13.9 14.8c-2.4 1.8-5.9 2.7-8.9 2.7-4.2 0-7.9-1.5-10.8-4.1-.2-.2 0-.5.3-.4 3.1 1.7 6.8 2.7 10.6 2.7 2.7 0 5.7-.6 8.5-2 .4-.2.7.2.3.6zm.9-1.2c-.3-.4-1.9-.2-2.7-.1-.2 0-.3-.2-.1-.3 1.1-.9 2.9-.6 3.2-.2.3.4-.1 2.2-1.1 3.2-.2.2-.3.1-.3-.1.3-.9.9-2.1.8-2.5z"/>
        <path fill="#232F3E" d="M14.5 9.7c0 1.8-.8 3-2.3 3-.7 0-1.3-.3-1.6-.9h-.1v.7c0 .9-.5 1.5-1.5 1.5-.7 0-1.3-.4-1.6-1l1.4-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.7V7.2h1.6v.9h.1c.4-.6 1-.9 1.7-.9 1.5 0 2.3 1.2 2.3 2.5zm-1.6.1c0-1-.4-1.6-1.2-1.6-.7 0-1.2.6-1.2 1.6 0 1 .5 1.6 1.2 1.6.8 0 1.2-.6 1.2-1.6z"/>
      </svg>
    )
  },
  {
    name: 'Apple',
    category: 'Tech',
    recentPlacement: 'Hardware Systems Architect',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.56.64-1.05 1.7-0.92 2.73 1 .08 2.03-.5 2.62-1.23"/>
      </svg>
    )
  },
  {
    name: 'NVIDIA',
    category: 'Tech',
    recentPlacement: 'Lead AI Infrastructure Engineer',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="#76B900">
        <path d="M7.7 7.3c-.4.4-.7.9-.7 1.6 0 1.1.8 1.9 2 2.2 1.8.4 3.7.8 5.5 1.3 2.2.6 3.8 2.2 3.8 4.7 0 2.9-2.3 5-5.6 5-3.2 0-5.4-1.8-5.9-4.3l3.2-.8c.3 1.3 1.3 2.2 2.7 2.2 1.5 0 2.5-.9 2.5-2.1 0-1.1-.7-1.8-2.3-2.3l-5.3-1.4c-2.2-.6-3.8-2.2-3.8-4.5 0-2.7 2.1-4.7 5.3-4.7 2.8 0 4.8 1.5 5.4 3.7l-3.1.8c-.3-1.1-1.1-1.8-2.3-1.8-.8 0-1.4.3-1.7.6z"/>
      </svg>
    )
  },
  {
    name: 'Goldman Sachs',
    category: 'Finance',
    recentPlacement: 'Vice President, Global Markets',
    logo: (
      <div className="w-6 h-6 rounded bg-[#276FBF] text-white flex items-center justify-center font-serif font-black text-[10px] flex-shrink-0">
        GS
      </div>
    )
  },
  {
    name: 'J.P. Morgan',
    category: 'Finance',
    recentPlacement: 'Executive Director, Investment Banking',
    logo: (
      <div className="w-6 h-6 rounded bg-[#1A1A1A] text-white flex items-center justify-center font-serif font-black text-[9px] flex-shrink-0 border border-white/20">
        JPM
      </div>
    )
  },
  {
    name: 'McKinsey & Co',
    category: 'Consulting',
    recentPlacement: 'Associate Partner, Digital Practice',
    logo: (
      <div className="w-6 h-6 rounded bg-[#002244] text-[#4169E1] flex items-center justify-center font-serif font-black text-[11px] flex-shrink-0 border border-[#4169E1]/30">
        M
      </div>
    )
  },
  {
    name: 'Deloitte',
    category: 'Consulting',
    recentPlacement: 'Managing Director, Risk & Strategy',
    logo: (
      <div className="w-6 h-6 rounded bg-[#000000] text-white flex items-center justify-center font-sans font-black text-[10px] flex-shrink-0 relative">
        D<span className="text-[#86BC25] text-base leading-none -ml-0.5">.</span>
      </div>
    )
  },
  {
    name: 'Tesla',
    category: 'Enterprise',
    recentPlacement: 'Director of Global Supply Chain',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="#E82127">
        <path d="M12 5.5c2.3 0 5 .4 7.2 1.3l.8-2.6C17.4 3.2 14.7 2.8 12 2.8c-2.7 0-5.4.4-8 1.4l.8 2.6c2.2-.9 4.9-1.3 7.2-1.3zm0 3.3c-1.3 0-2.6.2-3.8.5l-.5 2.1c1.4-.4 2.8-.6 4.3-.6 1.5 0 2.9.2 4.3.6l-.5-2.1c-1.2-.3-2.5-.5-3.8-.5zM12 13c-1 0-1.8.1-2.7.3l2.7 8.2 2.7-8.2c-.9-.2-1.7-.3-2.7-.3z"/>
      </svg>
    )
  },
  {
    name: 'Salesforce',
    category: 'Tech',
    recentPlacement: 'VP of Enterprise Sales',
    logo: (
      <svg className="h-6 w-6 flex-shrink-0" viewBox="0 0 24 24" fill="#00A1E0">
        <path d="M19.4 9.1c-.6-2.5-2.8-4.4-5.5-4.4-1.7 0-3.3.7-4.3 2-.9-.5-2-.8-3.1-.8-3.3 0-6 2.7-6 6s2.7 6 6 6c.7 0 1.4-.1 2-.4 1.1 1.4 2.8 2.3 4.7 2.3 2.7 0 5-1.8 5.7-4.3 1.9-.3 3.4-1.9 3.4-3.9-.1-2.1-1.7-3.8-3.9-3.9z"/>
      </svg>
    )
  },
  {
    name: 'Netflix',
    category: 'Tech',
    recentPlacement: 'Senior Principal Creative Technologist',
    logo: (
      <div className="w-6 h-6 rounded bg-black text-[#E50914] flex items-center justify-center font-sans font-black text-sm flex-shrink-0">
        N
      </div>
    )
  },
  {
    name: 'Morgan Stanley',
    category: 'Finance',
    recentPlacement: 'Executive Director, Quant Research',
    logo: (
      <div className="w-6 h-6 rounded bg-[#002B49] text-white flex items-center justify-center font-serif font-black text-[9px] flex-shrink-0 border border-white/20">
        MS
      </div>
    )
  }
];

export const PartnerLogos: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [activePartner, setActivePartner] = useState<PartnerOrg | null>(null);

  // Duplicate for seamless 0% -> -50% loop
  const marqueeList = [...PARTNER_ORGANIZATIONS, ...PARTNER_ORGANIZATIONS];

  return (
    <section className="py-12 md:py-16 bg-slate-950 border-b border-white/10 relative overflow-hidden select-none">
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-32 bg-blue-600/20 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1 rounded-full text-slate-300 text-[10px] md:text-xs font-black tracking-[0.25em] uppercase mb-3">
          <ShieldCheck size={13} className="text-blue-400" />
          <span>EXECUTIVE PLACEMENT NETWORK</span>
        </div>
        
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
          Where Our Executives Have Been <span className="text-blue-400">Placed</span>
        </h2>
        
        <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-2 font-medium">
          Trusted by top candidates transitioning into leadership across Fortune 500 enterprises, tech unicorns, and tier-1 funds.
        </p>
      </div>

      {/* Marquee Track Container with Gradient Edge Fade */}
      <div 
        className="relative w-full overflow-hidden py-3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setActivePartner(null);
        }}
      >
        {/* Left Gradient Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 md:w-48 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-20" />
        
        {/* Right Gradient Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 md:w-48 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-20" />

        {/* Hardware-Accelerated Framer Motion Marquee */}
        <motion.div
          className="flex items-center gap-4 sm:gap-6 md:gap-8 w-max px-4"
          animate={isHovered ? {} : { x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 38,
            repeat: Infinity,
            repeatType: 'loop'
          }}
          style={{ willChange: 'transform' }}
        >
          {marqueeList.map((org, idx) => {
            const isCardActive = activePartner?.name === org.name;
            return (
              <div
                key={`${org.name}-${idx}`}
                onMouseEnter={() => setActivePartner(org)}
                className={`flex items-center gap-3.5 px-5 py-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isCardActive 
                    ? 'bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20 scale-105' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {/* Organization Icon / Logo glyph */}
                {org.logo}

                {/* Company Name & Category */}
                <div className="flex flex-col">
                  <span className="text-sm md:text-base font-black tracking-tight text-white whitespace-nowrap">
                    {org.name}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" />
                    {org.category}
                  </span>
                </div>

                {/* Recent Placement Badge */}
                <div className="hidden sm:inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl text-[10px] font-bold text-slate-300 whitespace-nowrap ml-1">
                  <Briefcase size={11} className="text-blue-400" />
                  <span className="truncate max-w-[150px]">{org.recentPlacement.split('•')[0].trim()}</span>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Active Partner Placement Spotlight Pill */}
      {activePartner && (
        <div className="mt-4 flex justify-center px-4 animate-in fade-in duration-300">
          <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-500/40 px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 shadow-xl backdrop-blur-md">
            <Sparkles size={13} className="text-blue-400" />
            <span className="font-bold text-white">{activePartner.name}:</span>
            <span className="text-blue-300 font-bold">{activePartner.recentPlacement}</span>
          </div>
        </div>
      )}

      {/* Trust metric footnote */}
      <div className="mt-6 flex items-center justify-center gap-6 text-[11px] font-bold uppercase tracking-widest text-slate-400">
        <span className="flex items-center gap-1.5">
          <Award size={13} className="text-amber-400" />
          500+ Verified Executive Placements
        </span>
        <span className="hidden sm:inline-block text-slate-500">•</span>
        <span className="hidden sm:inline-flex items-center gap-1.5">
          <ShieldCheck size={13} className="text-emerald-400" />
          Average Placement Turnaround: 28 Days
        </span>
      </div>
    </section>
  );
};

export default PartnerLogos;
