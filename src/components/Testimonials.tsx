import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Shield
} from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { sounds } from '../utils/audio';

export const Testimonials: React.FC = () => {
  const [scrollIndex, setScrollIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Use the exact testimonials from constants with full-resolution portraits
  const testimonials = [
    {
      id: '2',
      name: 'Michael Chen',
      role: 'DIRECTOR OF ENGINEERING',
      content: 'Hireable Co. transformed my resume from a simple list of tasks into a high-impact narrative of achievements.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+$30k Increase'
    },
    {
      id: '3',
      name: 'David Rodriguez',
      role: 'VP OF OPERATIONS',
      content: 'The Forensic Audit identified clear gaps in my executive branding. Secured an offer with a $55k base increase.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+$55k Increase'
    },
    {
      id: '4',
      name: 'Dr. Elena Vance',
      role: 'CHIEF NURSING OFFICER',
      content: 'Transitioning from clinical to executive healthcare leadership felt impossible. Hireable Co. re-mapped my nursing background into a high-authority operational narrative.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+$40k Increase'
    },
    {
      id: '1',
      name: 'Sarah Jenkins',
      role: 'SENIOR PRODUCT MANAGER',
      content: 'The VIP Reverse Recruiting service changed my life. I landed a role at a FAANG company with a 45% salary increase within 6 weeks.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+45% Increase'
    },
    {
      id: '5',
      name: 'Marcus Thorne',
      role: 'SENIOR HEDGE FUND ANALYST',
      content: 'The forensic ATS scan revealed why I was being ghosted by Wall Street ATS engines. Within two weeks of my re-brand, I had three first-round partner interviews.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+$75k Increase'
    },
    {
      id: '6',
      name: 'Aisha Kareem',
      role: 'GENERAL COUNSEL',
      content: 'As a legal professional, precision is everything. The forensic audit of my executive brand was the most thorough and strategic review I have ever received.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+35% Increase'
    },
    {
      id: '8',
      name: 'Robert Sterling',
      role: 'VP OF GLOBAL SALES',
      content: 'The "Done-For-You" VIP service is worth every penny. I didn\'t touch a single application and landed a role with a $290k compensation package within a month.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=240',
      salaryIncrease: '+$90k Increase'
    }
  ];

  const scrollLeft = () => {
    sounds.play('click');
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    sounds.play('click');
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[#F8FAFC] text-slate-900 overflow-hidden font-sans-luxury border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Exact Header from Screenshot: "Impact Reports" */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight mb-4">
            Impact Reports
          </h2>
          <p className="text-slate-500 text-base sm:text-lg font-medium leading-relaxed">
            Real placement outcomes, compensation leaps, and executive trajectory shifts.
          </p>
        </div>

        {/* Carousel Container with Controls */}
        <div className="relative group">
          
          {/* Subtle Left Fade */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 hidden md:block" />
          
          {/* Subtle Right Fade */}
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 hidden md:block" />

          {/* Previous Button */}
          <button 
            onClick={scrollLeft}
            aria-label="Scroll left"
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg text-slate-700 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next Button */}
          <button 
            onClick={scrollRight}
            aria-label="Scroll right"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-lg text-slate-700 hover:text-blue-600 hover:border-blue-300 flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-105 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>

          {/* Horizontal Scrollable Track */}
          <div 
            ref={containerRef}
            className="flex items-stretch gap-6 overflow-x-auto pb-8 pt-2 px-2 scrollbar-none snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ 
                  y: -6,
                  boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.08)'
                }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 w-[320px] sm:w-[360px] md:w-[390px] bg-white rounded-3xl p-7 sm:p-8 border border-slate-100 shadow-sm flex flex-col justify-between snap-start cursor-default"
              >
                <div>
                  {/* Top Header Row: Avatar + Gold Shield Badge + Name + Uppercase Role */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-14 h-14 rounded-2xl object-cover"
                      />
                      {/* Orange/Amber Shield Icon Badge from Screenshot */}
                      <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-lg p-1 shadow-xs flex items-center justify-center">
                        <Shield size={12} className="fill-current text-white stroke-amber-500" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-black text-xl text-slate-950 truncate tracking-tight">
                        {item.name}
                      </h3>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate mt-0.5">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  {/* 5 Golden Stars Row from Screenshot */}
                  <div className="flex items-center gap-1 text-amber-400 my-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Testimonial Quote in Italic */}
                  <p className="italic text-slate-600 font-medium text-sm sm:text-[15px] leading-relaxed mb-6">
                    "{item.content}"
                  </p>
                </div>

                {/* Footer Badges Row from Screenshot: Amber Increase Pill + Green Verified Result */}
                <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-50 mt-auto">
                  {/* Amber Comp Increase Pill */}
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 text-amber-800 font-bold text-xs px-3 py-1.5 rounded-full">
                    <TrendingUp size={13} className="text-amber-600 stroke-[2.5]" />
                    <span>{item.salaryIncrease}</span>
                  </div>

                  {/* Green Verified Result Pill */}
                  <div className="inline-flex items-center gap-1 text-emerald-600 font-bold text-xs">
                    <CheckCircle2 size={14} className="text-emerald-500 stroke-[2.5]" />
                    <span className="uppercase tracking-wider text-[11px]">VERIFIED RESULT</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
