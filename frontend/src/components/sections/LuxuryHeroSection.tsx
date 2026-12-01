import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import {
  Activity,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Terminal,
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  ArrowDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';

const INITIAL_SPARK = [18, 21, 17, 19, 16, 22, 18, 20, 15, 19, 17, 21];

export const LuxuryHeroSection: React.FC = () => {
  const { accent } = useLuxuryTheme();
  const [activeStackTab, setActiveStackTab] = useState<'dotnet' | 'laravel' | 'database'>('dotnet');
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({ latency: 18, throughput: 5240, cacheHit: 99.4 });
  const [spark, setSpark] = useState<number[]>(INITIAL_SPARK);

  // Magnetic 3D tilt for the telemetry object
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 140, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 140, damping: 22 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const latency = Math.floor(16 + Math.random() * 6);
      setLiveMetrics({
        latency,
        throughput: Math.floor(5100 + Math.random() * 250),
        cacheHit: +(99.3 + Math.random() * 0.4).toFixed(1),
      });
      setSpark((prev) => [...prev.slice(1), latency]);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const triggerRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLiveMetrics({
        latency: Math.floor(14 + Math.random() * 4),
        throughput: Math.floor(5300 + Math.random() * 200),
        cacheHit: 99.8,
      });
      setSpark((prev) => [...prev.slice(1), Math.floor(14 + Math.random() * 4)]);
      setIsRefreshing(false);
    }, 700);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const sparkPoints = spark
    .map((v, i) => `${(i / (spark.length - 1)) * 100},${34 - (v - 13) * 2.2}`)
    .join(' ');

  const snippet =
    activeStackTab === 'dotnet'
      ? PORTFOLIO_DATA.codeSnippets.csharp
      : activeStackTab === 'laravel'
      ? PORTFOLIO_DATA.codeSnippets.php
      : PORTFOLIO_DATA.codeSnippets.architecture;

  const snippetName =
    activeStackTab === 'dotnet'
      ? 'SettleOrderCommandHandler.cs'
      : activeStackTab === 'laravel'
      ? 'OrderSettlementService.php'
      : 'Architecture.spec';

  const credentials = [
    PORTFOLIO_DATA.personal.productionProjectsCount + ' Production APIs',
    PORTFOLIO_DATA.personal.apiReliability + ' Reliability',
    'BS SE Honors · GPA ' + PORTFOLIO_DATA.personal.gpa,
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] pt-32 md:pt-40 pb-24 px-4 md:px-8 max-w-7xl mx-auto flex flex-col justify-center cyber-grid"
    >
      <div className="aurora-bg-primary" />
      <div className="aurora-bg-secondary" />

      {/* Editorial side rail */}
      <div className="hidden xl:flex absolute left-0 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20">
        <span className="font-mono text-[9px] tracking-editorial text-zinc-600 [writing-mode:vertical-rl] rotate-180">
          01 — INTRODUCTION
        </span>
        <span className="w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="flex flex-col gap-3 text-zinc-500">
          <a href={PORTFOLIO_DATA.personal.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-luxury transition-colors">
            <Github className="w-3.5 h-3.5" />
          </a>
          <a href={PORTFOLIO_DATA.personal.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-luxury transition-colors">
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a href={PORTFOLIO_DATA.personal.socials.email} aria-label="Email" className="hover:text-luxury transition-colors">
            <Mail className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center relative z-10">
        {/* LEFT — Editorial masthead */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-7"
          >
            <span className="font-mono text-[10px] tracking-editorial text-zinc-600">PORTFOLIO / 2026</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="eyebrow">Backend Architecture</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="display-heading text-[3.2rem] sm:text-6xl lg:text-[4.7rem] text-[#F5F1E8]"
          >
            Architecting <span className="display-italic">enterprise</span>
            <br className="hidden sm:block" /> systems &amp; financial APIs.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-7 flex items-center gap-3"
          >
            <span className="h-px w-10" style={{ backgroundColor: accent.hex }} />
            <p className="font-mono text-[11px] tracking-wide text-zinc-300">
              {PORTFOLIO_DATA.personal.name}
              <span className="text-zinc-600 mx-2">/</span>
              <span className="text-zinc-400">{PORTFOLIO_DATA.personal.title}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-5 text-[15px] sm:text-base text-zinc-400 font-light max-w-xl leading-[1.85]"
          >
            I build resilient, zero-downtime systems with{' '}
            <span className="font-mono text-[13px] text-zinc-200">ASP.NET Core (C#)</span> and{' '}
            <span className="font-mono text-[13px] text-zinc-200">PHP 8 (Laravel 11)</span> —
            specializing in high-concurrency payment pipelines, CQRS clean architecture, and distributed Redis caching.
          </motion.p>

          {/* Availability + credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="glass-pill inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inset-0 rounded-full opacity-70" style={{ backgroundColor: accent.hex }} />
                <span className="relative rounded-full h-2 w-2" style={{ backgroundColor: accent.hex }} />
              </span>
              Available for select engagements
            </span>
            {credentials.map((item) => (
              <span key={item} className="text-[11px] font-mono text-zinc-500 flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-luxury" />
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className={`shimmer-btn inline-flex items-center gap-3 px-7 py-3.5 rounded-xl text-[11px] font-bold tracking-editorial uppercase shadow-xl transition-all ${accent.buttonClass}`}
            >
              View Selected Works
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="glass-pill inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-[11px] font-semibold tracking-editorial uppercase text-zinc-100 hover:text-white hover:border-white/25 transition-all"
            >
              <Terminal className="w-4 h-4 text-luxury" />
              Start an Engagement
            </motion.a>
          </motion.div>

          {/* Scroll invitation */}
          <motion.a
            href="#architecture"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 hidden md:flex items-center gap-3 text-[10px] font-mono tracking-editorial text-zinc-600 hover:text-zinc-300 transition-colors"
          >
            <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
            Scroll to explore
          </motion.a>
        </div>

        {/* RIGHT — Tilted telemetry instrument */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
          style={{ perspective: 1100 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="absolute -inset-6 rounded-[2rem] opacity-50 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% 40%, ${accent.hex}26, transparent 70%)` }}
          />

          <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="luxury-card p-6 md:p-7 border-white/15 bg-[#0B0B10]/95 relative"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inset-0 rounded-full opacity-70" style={{ backgroundColor: accent.hex }} />
                  <span className="relative rounded-full h-2.5 w-2.5" style={{ backgroundColor: accent.hex }} />
                </span>
                <span className="font-mono text-[10px] font-semibold text-white tracking-editorial uppercase">
                  System Telemetry
                </span>
              </div>
              <div className="flex items-center bg-[#15151E] p-1 rounded-xl border border-white/10 text-[10px] font-mono">
                {([
                  ['dotnet', '.NET 8'],
                  ['laravel', 'Laravel'],
                  ['database', 'Redis/SQL'],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setActiveStackTab(id)}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeStackTab === id ? 'bg-luxury text-zinc-950 font-bold shadow' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Metric triptych */}
            <div className="grid grid-cols-3 gap-3 my-5">
              <div className="p-3.5 rounded-xl bg-[#13131A] border border-white/5">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 tracking-wider">
                  <span>LATENCY</span>
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="mt-2 text-xl font-mono font-bold text-white flex items-baseline gap-1">
                  {liveMetrics.latency}<span className="text-xs text-zinc-500 font-normal">ms</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono mt-1 block">p99 verified</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#13131A] border border-white/5">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 tracking-wider">
                  <span>THROUGHPUT</span>
                  <Cpu className="w-3.5 h-3.5 text-luxury" />
                </div>
                <div className="mt-2 text-xl font-mono font-bold text-white flex items-baseline gap-1">
                  {liveMetrics.throughput.toLocaleString()}<span className="text-xs text-zinc-500 font-normal">/s</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono mt-1 block">stress tested</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#13131A] border border-white/5">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 tracking-wider">
                  <span>CACHE HIT</span>
                  <Sparkles className="w-3.5 h-3.5" style={{ color: accent.soft }} />
                </div>
                <div className="mt-2 text-xl font-mono font-bold text-white flex items-baseline gap-1">
                  {liveMetrics.cacheHit}<span className="text-xs text-zinc-500 font-normal">%</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-mono mt-1 block">Redis Cluster</span>
              </div>
            </div>

            {/* Live latency sparkline */}
            <div className="mb-5 rounded-xl bg-[#08080C] border border-white/5 px-3 pt-3 pb-2 relative overflow-hidden">
              <div className="flex items-center justify-between text-[9px] font-mono text-zinc-600 tracking-widest mb-1">
                <span>LATENCY / LIVE TRACE</span>
                <span style={{ color: accent.hex }}>STABLE</span>
              </div>
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-10 overflow-visible">
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent.hex} stopOpacity="0.28" />
                    <stop offset="100%" stopColor={accent.hex} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={`0,40 ${sparkPoints} 100,40`} fill="url(#sparkFill)" />
                <polyline points={sparkPoints} fill="none" stroke={accent.hex} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>

            {/* Code specimen */}
            <div className="rounded-xl bg-[#060608] border border-white/10 overflow-hidden shadow-inner">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/5 bg-[#121218] text-[10px] font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <span className="w-2 h-2 rounded-full bg-green-500/80" />
                  <span className="ml-1 text-zinc-200 font-medium truncate">{snippetName}</span>
                </div>
                <button onClick={() => copyCode(snippet)} className="p-1 hover:text-white transition-colors" title="Copy snippet">
                  {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <pre className="p-4 text-[10px] font-mono text-zinc-300 overflow-x-auto leading-relaxed max-h-[170px]">
                <code>{snippet}</code>
              </pre>
            </div>

            {/* Instrument footer */}
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-zinc-500 pt-1">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Idempotent · Zero vulnerabilities
              </span>
              <button
                onClick={triggerRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#161620] border border-white/5 hover:border-white/20 text-zinc-300 hover:text-white transition-all"
              >
                <RefreshCw className={`w-3 h-3 text-luxury ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Pinging...' : 'Ping'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
