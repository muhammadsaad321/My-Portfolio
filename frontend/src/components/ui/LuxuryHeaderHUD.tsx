import React, { useEffect, useState } from 'react';
import { useLuxuryTheme, LuxuryThemeAccent } from '../../hooks/useLuxuryTheme';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { Clock, ArrowUpRight, Menu, X } from 'lucide-react';

export const LuxuryHeaderHUD: React.FC = () => {
  const { theme, setTheme, accent } = useLuxuryTheme();
  const [karachiTime, setKarachiTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setKarachiTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);

    const onScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const themeOptions: { id: LuxuryThemeAccent; label: string; color: string }[] = [
    { id: 'gold', label: 'Champagne Gold', color: 'bg-[#D4AF37]' },
    { id: 'cyan', label: 'Titanium Cyan', color: 'bg-[#56C7F5]' },
    { id: 'emerald', label: 'Emerald Noir', color: 'bg-[#34D399]' },
    { id: 'amethyst', label: 'Royal Amethyst', color: 'bg-[#B57BFA]' },
  ];

  const navLinks = [
    { name: 'Architecture', href: '#architecture' },
    { name: 'Selected Works', href: '#projects' },
    { name: 'Profile', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Inquire', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 ${
          scrolled
            ? 'py-3 bg-[#050507]/85 backdrop-blur-2xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'py-4 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Signature monogram */}
          <a href="#hero" className="group flex items-center gap-3 shrink-0">
            <span
              className="w-9 h-9 rounded-full border flex items-center justify-center display-font text-lg leading-none transition-all duration-500 group-hover:scale-105"
              style={{ borderColor: accent.hex, color: accent.hex, boxShadow: `0 0 0 3px ${accent.hex}14` }}
            >
              {PORTFOLIO_DATA.personal.monogram.replace('.', '')}
            </span>
            <span className="flex flex-col">
              <span className="display-font text-lg leading-none text-[#F5F1E8] group-hover:text-luxury transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <span className="font-mono text-[9px] tracking-editorial uppercase text-zinc-500 mt-1">
                Backend Architect
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1 px-1.5 py-1.5 rounded-full glass-pill">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-wide uppercase text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Status + controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden xl:flex items-center gap-3 px-3.5 py-2 rounded-full glass-pill font-mono text-[10px] tracking-wide text-zinc-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inset-0 rounded-full opacity-75" style={{ backgroundColor: accent.hex }} />
                <span className="relative rounded-full h-1.5 w-1.5" style={{ backgroundColor: accent.hex }} />
              </span>
              <span>Available for hire</span>
              <span className="text-zinc-700">|</span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Clock className="w-3 h-3 text-luxury" />
                {karachiTime || 'PKT'}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-full glass-pill">
              {themeOptions.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  title={`Switch to ${t.label}`}
                  aria-label={`Switch to ${t.label}`}
                  className={`w-3 h-3 rounded-full transition-all ${t.color} ${
                    theme === t.id
                      ? 'scale-125 ring-2 ring-white/80 shadow-md'
                      : 'opacity-40 hover:opacity-100 hover:scale-110'
                  }`}
                />
              ))}
            </div>

            <a
              href="#contact"
              className={`hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[10px] font-bold tracking-editorial uppercase transition-all duration-300 hover:scale-[1.03] shadow-lg ${accent.buttonClass}`}
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl glass-pill text-zinc-300"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[68px] z-40 bg-[#050507]/96 backdrop-blur-2xl border-b border-white/10 p-6 lg:hidden shadow-2xl">
          <div className="max-w-7xl mx-auto flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10 font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-2 text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent.hex }} />
                Available for contracts &amp; remote
              </span>
              <span>{karachiTime}</span>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="display-font text-2xl text-zinc-200 hover:text-luxury py-2 border-b border-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`mt-5 w-full py-3 rounded-xl text-center font-mono text-[10px] font-bold tracking-editorial uppercase ${accent.buttonClass}`}
            >
              Start an Architectural Consultation
            </a>
          </div>
        </div>
      )}
    </>
  );
};
