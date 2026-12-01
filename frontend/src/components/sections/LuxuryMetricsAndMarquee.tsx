import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  fallback: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  decimals = 0,
  fallback,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(fallback);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(fallback);
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayValue(decimals > 0 ? `${current.toFixed(decimals)}${suffix}` : `${Math.round(current)}${suffix}`);
      if (progress < 1) rafId = requestAnimationFrame(step);
      else setDisplayValue(fallback);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, suffix, decimals, fallback]);

  return <span ref={ref}>{displayValue}</span>;
};

export const LuxuryMetricsAndMarquee: React.FC = () => {
  const { accent } = useLuxuryTheme();

  return (
    <section id="architecture" className="relative w-full py-20 border-y border-white/5 bg-[#07070A]/70">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center gap-4 mb-10">
          <span className="font-mono text-[10px] tracking-editorial text-zinc-600">02</span>
          <span className="h-px w-8 bg-white/20" />
          <span className="eyebrow">Signature Metrics</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative px-5 sm:px-8 py-3 border-t border-white/5 lg:border-t-0 lg:border-l lg:first:border-l-0"
            >
              <span className="absolute top-0 left-5 sm:left-8 w-8 h-px lg:top-auto lg:-top-0" style={{ backgroundColor: accent.hex, opacity: 0.7 }} />
              <span className="display-font text-5xl sm:text-6xl text-[#F5F1E8] tracking-tight block leading-none">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  fallback={metric.value}
                />
              </span>
              <span className="mono-label mt-3 block">{metric.label}</span>
              <span className="text-[10px] text-zinc-600 font-mono mt-1 block">{metric.sublabel}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Infinite technology marquee */}
      <div className="relative w-full overflow-hidden py-4 mt-12 border-t border-white/5 bg-[#050507]">
        <div className="absolute left-0 inset-y-0 w-32 bg-gradient-to-r from-[#050507] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-32 bg-gradient-to-l from-[#050507] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee">
          {[...PORTFOLIO_DATA.techStackMarquee, ...PORTFOLIO_DATA.techStackMarquee].map((tech, idx) => (
            <div key={idx} className="flex items-center gap-4 px-5">
              <span className="text-[9px]" style={{ color: accent.hex }}>✦</span>
              <span className="text-xs font-mono font-medium text-zinc-200 tracking-wide">{tech.name}</span>
              <span className="text-zinc-700 font-mono text-[10px]">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
