import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Shared editorial section masthead.
 * Numbered index + hairline + serif display title keeps every section
 * visually consistent with the luxury editorial direction.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-14 ${className}`}
    >
      <div className="flex items-center gap-4 mb-5">
        <span className="font-mono text-[10px] tracking-editorial text-zinc-600">{index}</span>
        <span className="h-px w-8 bg-white/20" />
        <span className="eyebrow">{eyebrow}</span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-3xl">
          <h2 className="display-heading text-4xl sm:text-5xl lg:text-[3.4rem] text-[#F5F1E8]">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-sm sm:text-[15px] text-zinc-400 font-light leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div className="hairline mt-9 origin-left animate-line-reveal" />
    </motion.div>
  );
};
