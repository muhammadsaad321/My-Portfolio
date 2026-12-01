import React from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { ArrowUp, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export const LuxuryFooter: React.FC = () => {
  const { accent } = useLuxuryTheme();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const quickLinks = [
    { name: 'Architecture', href: '#architecture' },
    { name: 'Selected Works', href: '#projects' },
    { name: 'Profile', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Inquire', href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050507] pt-16 pb-8 px-4 md:px-8">
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[300px] rounded-full blur-[130px] opacity-30 pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${accent.hex}, transparent 70%)` }}
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Closing invitation */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-white/10">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono text-[10px] tracking-editorial text-zinc-600">07</span>
              <span className="h-px w-8 bg-white/20" />
              <span className="eyebrow">Let's build something enduring</span>
            </div>
            <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-[#F5F1E8]">
              Ready to architect your <span className="display-italic">next system?</span>
            </h2>
          </div>
          <a
            href="#contact"
            className={`inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-mono text-[10px] font-bold tracking-editorial uppercase shadow-xl transition-transform hover:scale-[1.03] ${accent.buttonClass}`}
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12">
          {/* Oversized signature wordmark */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-full border flex items-center justify-center display-font text-xl"
                style={{ borderColor: accent.hex, color: accent.hex }}
              >
                {PORTFOLIO_DATA.personal.monogram.replace('.', '')}
              </span>
              <div>
                <p className="display-font text-2xl text-[#F5F1E8] leading-none">{PORTFOLIO_DATA.personal.name}</p>
                <p className="font-mono text-[9px] tracking-editorial uppercase text-zinc-500 mt-1.5">
                  Senior PHP &amp; .NET Backend Architect
                </p>
              </div>
            </div>
            <p className="mt-5 text-xs text-zinc-500 font-light leading-relaxed max-w-sm">
              Engineering resilient APIs, payment infrastructures, and high-concurrency backend systems —
              with precision, discipline, and an eye for detail.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3 flex flex-col gap-3">
            <span className="font-mono text-[9px] tracking-editorial uppercase text-zinc-600 mb-1">Navigate</span>
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs text-zinc-400 hover:text-luxury transition-colors w-fit"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-mono text-[9px] tracking-editorial uppercase text-zinc-600 mb-1">Direct</span>
            <a href={PORTFOLIO_DATA.personal.socials.email} className="text-xs text-zinc-300 hover:text-luxury transition-colors break-all">
              {PORTFOLIO_DATA.personal.email}
            </a>
            <span className="text-xs text-zinc-500">{PORTFOLIO_DATA.personal.location}</span>
            <div className="flex items-center gap-2 mt-3">
              {[
                { href: PORTFOLIO_DATA.personal.socials.github, icon: Github, label: 'GitHub' },
                { href: PORTFOLIO_DATA.personal.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: PORTFOLIO_DATA.personal.socials.email, icon: Mail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl glass-pill text-zinc-400 hover:text-luxury hover:border-white/25 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <button
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="p-2.5 rounded-xl glass-pill text-zinc-400 hover:text-luxury hover:border-white/25 transition-all ml-auto"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] text-zinc-600">
          <span>© {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All rights reserved.</span>
          <span className="tracking-editorial">ENGINEERED WITH PRECISION · KARACHI, PK</span>
        </div>
      </div>
    </footer>
  );
};
