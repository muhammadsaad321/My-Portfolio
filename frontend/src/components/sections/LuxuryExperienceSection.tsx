import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { SectionHeading } from '../ui/SectionHeading';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const LuxuryExperienceSection: React.FC = () => {
  const { accent } = useLuxuryTheme();

  return (
    <section id="experience" className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="05"
        eyebrow="Career Trajectory"
        title={<>Production experience &amp; <span className="display-italic">timeline.</span></>}
        description="Enterprise APIs, payment reconciliation engines and scalable relational backends."
      />

      {/* Luxury Vertical Timeline */}
      <div className="relative border-l border-white/10 ml-4 md:ml-36 space-y-12">
        {PORTFOLIO_DATA.experience.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: idx * 0.1 }}
            className="relative pl-6 md:pl-10 group"
          >
            {/* Milestone Node */}
            <div
              className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#040406] border-2 transition-all duration-300 group-hover:scale-125 shadow-lg"
              style={{ borderColor: accent.hex, boxShadow: `0 0 12px ${accent.hex}66` }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full mx-auto mt-[3px]"
                style={{ backgroundColor: accent.hex }}
              />
            </div>

            {/* Left Timestamp Floating Badge (Desktop) */}
            <div className="hidden md:block absolute -left-40 top-1 text-right w-32">
              <span className="text-xs font-mono font-semibold text-white block">
                {exp.period.split('—')[0].trim()}
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                {exp.type}
              </span>
            </div>

            {/* Content Card */}
            <div className="luxury-card p-6 md:p-8 border-white/10 group-hover:border-white/20 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/5 gap-2">
                <div>
                  <span className="eyebrow text-[9px]">{exp.company}</span>
                  <h3 className="display-font text-2xl sm:text-3xl text-[#F5F1E8] mt-2 leading-none">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col sm:items-end text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5 text-zinc-300">
                    <Calendar className="w-3.5 h-3.5 text-luxury" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5 text-zinc-500 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Summary */}
              <p className="mt-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                {exp.summary}
              </p>

              {/* Bullet Points */}
              <div className="mt-5 space-y-2.5">
                {exp.keyContributions.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-luxury mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {exp.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-[#181822] text-zinc-300 text-[10.5px] font-mono border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
