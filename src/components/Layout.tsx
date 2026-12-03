import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Mail, 
  Instagram, 
  MessageCircle, 
  User as UserIcon, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  HelpCircle, 
  Zap, 
  ShieldCheck 
} from 'lucide-react';
import { CONTACT_INFO, HireableLogo } from '../constants.tsx';
import { sounds } from '../utils/audio.ts';
import AIAssistant from './AIAssistant.tsx';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const toggleMenu = () => {
    sounds.play('click');
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    sounds.play('click');
    setIsSubscribing(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsSubscribing(false);
    setIsSubscribed(true);
    sounds.play('success');
    setEmail('');
  };

  const navLinks = [
    { label: 'Home', href: '#/' },
    { label: 'About', href: '#/about' },
    { label: 'Portfolio', href: '#/portfolio' },
    { label: 'ATS Scanner', href: '#/scanner' },
    { label: 'Resume', href: '#/resume-services' },
    { label: 'VIP Recruiting', href: '#/reverse-recruiting' },
    { label: 'Results', href: '#/results' },
    { label: 'Blog', href: '#/blog' },
    { label: 'Support', href: '#/support' },
    { label: 'Contact', href: '#/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans-luxury bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-[60] bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <a href="#/" className="flex items-center" onClick={() => sounds.play('click')}>
              <HireableLogo className="h-9 md:h-11" />
            </a>

            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => sounds.play('click')}
                  className="text-slate-700 hover:text-[#071933] font-bold text-sm tracking-tight transition-colors"
                >
                  {link.label}
                </a>
              ))}
              
              {user ? (
                <a 
                  href="#/dashboard" 
                  onClick={() => sounds.play('click')}
                  className="flex items-center space-x-2 text-[#071933] font-bold text-sm bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl transition"
                >
                  <UserIcon size={16} />
                  <span>Portal</span>
                </a>
              ) : (
                <a 
                  href="#/login" 
                  onClick={() => sounds.play('click')}
                  className="bg-[#071933] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#0A254C] transition shadow-lg shadow-slate-900/10 text-sm"
                >
                  Login
                </a>
              )}
            </nav>

            <button 
              onClick={toggleMenu} 
              aria-label="Toggle navigation"
              className="lg:hidden text-[#071933] p-2 rounded-lg hover:bg-slate-100"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 py-6 px-4 space-y-3 shadow-xl">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={() => { sounds.play('click'); setIsMenuOpen(false); }}
                className="block text-[#071933] font-bold text-base hover:text-blue-600 transition-colors py-1.5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-100">
              <a 
                href="#/scanner" 
                onClick={() => { sounds.play('click'); setIsMenuOpen(false); }}
                className="block w-full text-center bg-blue-600 text-white font-bold py-3 rounded-xl text-sm"
              >
                Scan Resume Free
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Viewport */}
      <main className="flex-grow">{children}</main>

      <AIAssistant />

      {/* Footer */}
      <footer className="bg-[#050E1A] text-white pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
            
            {/* Brand Section */}
            <div className="lg:col-span-4 space-y-6">
              <a href="#/" onClick={() => sounds.play('click')}>
                <HireableLogo dark className="h-8 md:h-10" />
              </a>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-sm">
                Engineering high-authority professional narratives. We empower high-achievers to bypass algorithms and dominate the modern executive job market through forensic career branding.
              </p>
              <div className="flex items-center space-x-4">
                <a 
                  href={CONTACT_INFO.whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-all"
                >
                  <MessageCircle size={18} />
                </a>
                <a 
                  href={`mailto:${CONTACT_INFO.email}`} 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-all"
                >
                  <Mail size={18} />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-all"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            {/* Links Section */}
            <div className="lg:col-span-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-6">SERVICE SUITE</h4>
              <ul className="space-y-3.5 text-sm">
                <li><a href="#/about" className="text-slate-300 hover:text-white transition-colors font-bold">About Hireable Co.</a></li>
                <li><a href="#/portfolio" className="text-slate-300 hover:text-white transition-colors font-bold">Forensic Portfolio</a></li>
                <li><a href="#/resume-services" className="text-slate-300 hover:text-white transition-colors font-bold">Resume Engineering</a></li>
                <li><a href="#/reverse-recruiting" className="text-slate-300 hover:text-white transition-colors font-bold">VIP Recruiting</a></li>
                <li><a href="#/scanner" className="text-slate-300 hover:text-white transition-colors font-bold">ATS Resume Scanner</a></li>
                <li><a href="#/support" className="text-slate-300 hover:text-white transition-colors font-bold">Help & Support</a></li>
                <li>
                  <a href="#faq" onClick={() => { if(window.location.hash !== '#/') window.location.hash = '#/'; }} className="text-blue-400 hover:text-white transition-colors font-bold flex items-center">
                    <HelpCircle size={15} className="mr-1.5" />
                    Strategic FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter Section */}
            <div className="lg:col-span-5">
              <div className="bg-white/5 p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-4">WEEKLY EXECUTIVE BRIEF</h4>
                 <p className="text-white text-lg sm:text-xl font-bold tracking-tight mb-8 leading-relaxed">
                   Join 5,000+ executives receiving high-paying job alerts and negotiation strategies every Tuesday.
                 </p>
                 
                 {isSubscribed ? (
                   <div className="p-4 bg-blue-600/20 border border-blue-600/30 rounded-xl flex items-center space-x-3 text-blue-400">
                      <CheckCircle2 size={20} />
                      <span className="font-bold text-xs">Uplink Verified. Welcome to Hireable Co.</span>
                   </div>
                 ) : (
                   <form onSubmit={handleSubscribe} className="space-y-3">
                     <input 
                       type="email" 
                       placeholder="Work Email Address" 
                       required
                       value={email}
                       onChange={e => setEmail(e.target.value)}
                       className="w-full bg-[#071933] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-slate-500 font-medium text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                     />
                     <button 
                       type="submit" 
                       disabled={isSubscribing}
                       className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-xl transition-all shadow-lg shadow-blue-900/30 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 text-sm"
                     >
                        {isSubscribing ? <Loader2 className="animate-spin" size={18} /> : (
                          <>
                            <span>Secure Free Access</span>
                            <ArrowRight size={16} />
                          </>
                        )}
                     </button>
                   </form>
                 )}
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p className="font-mono text-[11px]">
              &copy; {new Date().getFullYear()} Hireable Co. Founded by Isaac Ademola. All Rights Reserved.
            </p>
            <div className="flex items-center space-x-6 text-[11px] font-bold">
              <a href="#/policy/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#/policy/terms" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#/policy/integrity" className="hover:text-white transition-colors">Forensic Integrity</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
