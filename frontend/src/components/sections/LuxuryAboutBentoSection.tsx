import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { SectionHeading } from '../ui/SectionHeading';
import {
  GraduationCap,
  Layers,
  Terminal,
  Server,
  Zap,
  CreditCard,
  Database,
  Radio,
  FileCode,
  Sparkles,
  Download,
  ShieldCheck
} from 'lucide-react';

export const LuxuryAboutBentoSection: React.FC = () => {
  const { accent } = useLuxuryTheme();
  const [activeCodeTab, setActiveCodeTab] = useState<'profile' | 'stack' | 'principles'>('profile');

  const services = [
    {
      title: "Enterprise API Architecture",
      desc: "Clean onion & CQRS architectures in ASP.NET Core 8 & Laravel 11. Built with robust domain boundaries, automated request validation, and zero memory leaks.",
      icon: Server,
    },
    {
      title: "Fintech & Payment Pipelines",
      desc: "Idempotent payment gateways (Stripe, Escrow, Local Wallets). Transactional ledger integrity, automatic webhook reconciliation, and compliance audit logging.",
      icon: CreditCard,
    },
    {
      title: "Distributed Caching & Realtime",
      desc: "Sub-millisecond Redis distributed cache-aside layers, stampede prevention, SignalR / WebSockets live data broadcast telemetry.",
      icon: Zap,
    },
    {
      title: "Database Performance & Schemas",
      desc: "Partitioned SQL Server & PostgreSQL schemas, stored procedures, execution plan query optimization, and zero-downtime database migrations.",
      icon: Database,
    },
  ];

  return (
    <section id="about" className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="04"
        eyebrow="Executive Profile"
        title={<>Architectural philosophy &amp; <span className="display-italic">engineering roots.</span></>}
        description="A disciplined approach to backends that stay predictable under real-world load."
      />

      {/* Bento Grid with Stagger Viewport Entrances */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Card 1: Portrait Photo & Personal Story (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 luxury-card p-6 md:p-8 flex flex-col justify-between shadow-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            {/* Real Portrait Image Container with Luxury Glow */}
            <div className="sm:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#060608] border border-white/15 shadow-2xl group ring-1 ring-white/5">
              <img
                src={PORTFOLIO_DATA.personal.portraitImage}
                alt={PORTFOLIO_DATA.personal.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Dynamic Theme Radial Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-80 pointer-events-none" />
              <div
                className="absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-40"
                style={{
                  background: `radial-gradient(circle at 50% 20%, ${accent.hex}40, transparent 70%)`
                }}
              />

              {/* Engraved inner frame + metallic corner marks */}
              <div className="absolute inset-2 rounded-xl border border-white/10 pointer-events-none z-[5]" />
              <span className="absolute top-2 left-2 w-6 h-6 border-t border-l pointer-events-none z-[6]" style={{ borderColor: accent.hex }} />
              <span className="absolute bottom-2 right-2 w-6 h-6 border-b border-r pointer-events-none z-[6]" style={{ borderColor: accent.hex }} />

              {/* Status Badge Over Portrait */}
              <div className="absolute top-5 left-5 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060608]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent.hex }} />
                <span>ARCHITECT</span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-center z-10">
                <span className="text-[10px] font-mono text-zinc-200 bg-[#060608]/90 px-3.5 py-1.5 rounded-full backdrop-blur-md border border-white/15 shadow-xl inline-block">
                  📍 {PORTFOLIO_DATA.personal.location}
                </span>
              </div>
            </div>

            {/* Bio Prose */}
            <div className="sm:col-span-7 flex flex-col justify-center">
              <span className="eyebrow mb-3">Executive Background</span>
              <h3 className="display-font text-4xl text-[#F5F1E8] mb-3 leading-none">
                {PORTFOLIO_DATA.personal.name}
              </h3>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-[1.8] font-light mb-5">
                {PORTFOLIO_DATA.personal.bio}
              </p>
              <div>
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  href={PORTFOLIO_DATA.personal.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className={`shimmer-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold shadow-xl transition-all ${accent.buttonClass}`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV / Resume</span>
                </motion.a>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Core Focus: Scalable Distributed APIs</span>
            <span className="text-luxury font-semibold">2+ Years Production</span>
          </div>
        </motion.div>

        {/* Card 2: Academic Credentials (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="md:col-span-5 luxury-card p-6 md:p-8 flex flex-col justify-between shadow-2xl"
        >
          <div>
            <div
              className="w-12 h-12 rounded-2xl bg-[#14141E] border border-white/10 flex items-center justify-center text-luxury mb-4 shadow-inner"
              style={{ color: accent.hex }}
            >
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-luxury uppercase tracking-wider block">
              Academic Honors
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {PORTFOLIO_DATA.personal.education.degree}
            </h3>
            <p className="text-xs font-mono text-zinc-400 mt-1">
              {PORTFOLIO_DATA.personal.education.institution} • {PORTFOLIO_DATA.personal.education.years}
            </p>

            <div className="mt-6 p-4 rounded-xl bg-[#060608] border border-white/10 flex items-center justify-between shadow-inner">
              <div>
                <span className="text-[10.5px] font-mono text-zinc-500 uppercase">Final Graduation GPA</span>
                <div className="text-3xl font-mono font-bold text-white mt-0.5">
                  {PORTFOLIO_DATA.personal.education.gpa}
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono">
                {PORTFOLIO_DATA.personal.education.status}
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs text-zinc-400 leading-relaxed font-normal">
            Solid foundations in Relational Database Management Systems (RDBMS), Operating Systems, Distributed Computing, Network Protocols, and Algorithm Design.
          </p>
        </motion.div>

        {/* Card 3: Interactive Code & Architecture Tabbed Card (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="md:col-span-6 luxury-card p-6 flex flex-col justify-between shadow-2xl"
        >
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
              <span className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-luxury" />
                TECHNICAL SPECIFICATION
              </span>

              {/* Tabs */}
              <div className="flex items-center bg-[#151520] p-1 rounded-xl border border-white/10 text-[10.5px] font-mono">
                <button
                  onClick={() => setActiveCodeTab('profile')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    activeCodeTab === 'profile' ? 'bg-luxury text-zinc-950 font-bold shadow' : 'text-zinc-400'
                  }`}
                >
                  Architect.cs
                </button>
                <button
                  onClick={() => setActiveCodeTab('stack')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    activeCodeTab === 'stack' ? 'bg-luxury text-zinc-950 font-bold shadow' : 'text-zinc-400'
                  }`}
                >
                  Stack.json
                </button>
                <button
                  onClick={() => setActiveCodeTab('principles')}
                  className={`px-2.5 py-1 rounded-lg transition-all ${
                    activeCodeTab === 'principles' ? 'bg-luxury text-zinc-950 font-bold shadow' : 'text-zinc-400'
                  }`}
                >
                  Principles.md
                </button>
              </div>
            </div>

            {/* Code Body */}
            <pre className="mt-4 p-4 rounded-xl bg-[#060608] border border-white/5 text-[11px] font-mono text-zinc-300 overflow-x-auto leading-relaxed max-h-[220px]">
              <code>
                {activeCodeTab === 'profile' && `// Core Backend Identity Contract
public record BackendArchitectProfile
{
    public string Name => "Muhammad Saad";
    public string Specialization => "ASP.NET Core & Laravel Enterprise APIs";
    public string ReliabilityTarget => "99.9% Uptime";
    public string[] ArchitecturalPatterns => [
        "CQRS with MediatR",
        "Clean Onion Architecture",
        "Repository & Unit of Work",
        "Distributed Redis Cache-Aside"
    ];
}`}
                {activeCodeTab === 'stack' && `{
  "frameworks": ["ASP.NET Core 8", "Laravel 11"],
  "languages": ["C#", "PHP 8.3", "SQL", "TypeScript"],
  "databases": ["SQL Server 2022", "PostgreSQL 16", "MySQL 8"],
  "caching": ["Redis Cluster", "MemoryCache"],
  "devops": ["Docker", "Linux Ubuntu", "GitHub Actions CI/CD"]
}`}
                {activeCodeTab === 'principles' && `# Architectural Principles
1. Never let unindexed queries reach production.
2. Ensure every financial API mutation is idempotent.
3. Design for graceful cache degradation.
4. Separate Domain business logic completely from DB persistence.`}
              </code>
            </pre>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-zinc-500">
            Validated across 15+ live production APIs
          </div>
        </motion.div>

        {/* Card 4: Core Engineering Capabilities (6 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-6 luxury-card p-6 shadow-2xl"
        >
          <span className="text-xs font-mono text-luxury uppercase tracking-wider block mb-4">
            Core Specialized Capabilities
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  whileHover={{ y: -3 }}
                  key={idx}
                  className="relative p-4 rounded-xl bg-[#14141E] border border-white/5 flex flex-col justify-between hover:border-white/20 transition-all overflow-hidden"
                >
                  <span className="absolute top-3 right-4 font-mono text-[9px] text-zinc-700">0{idx + 1}</span>
                  <div>
                    <div
                      className="w-8 h-8 rounded-lg bg-[#060608] border border-white/10 flex items-center justify-center text-luxury mb-2.5 shadow-inner"
                      style={{ color: accent.hex }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-white mb-1.5">{svc.title}</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">{svc.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
