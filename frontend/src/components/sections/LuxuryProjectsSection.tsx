import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectItem } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { useProjects } from '../../hooks/useProjects';
import { SectionHeading } from '../ui/SectionHeading';
import {
  ExternalLink,
  Github,
  BookOpen,
  X,
  Layers,
  CheckCircle2,
  Cpu,
  Database,
  Shield,
  Code2,
  Sparkles,
  Play
} from 'lucide-react';

export const LuxuryProjectsSection: React.FC = () => {
  const { accent } = useLuxuryTheme();
  const { projects } = useProjects();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [activeDrawerProject, setActiveDrawerProject] = useState<ProjectItem | null>(null);
  const [activeImages, setActiveImages] = useState<Record<string, string>>({});
  const [showAllProjects, setShowAllProjects] = useState(false);

  const categories = ['All Projects', 'PHP / Laravel', '.NET / C#', 'Enterprise Systems'];

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featuredProject =
    projects.find((p) => p.featured) || projects[0];
  const gridProjects = filteredProjects.filter(
    (p) => selectedCategory !== 'All Projects' || p.id !== featuredProject.id
  );
  const visibleProjects = showAllProjects ? gridProjects : gridProjects.slice(0, 4);
  const hiddenCount = gridProjects.length - visibleProjects.length;

  const getActiveImage = (project: ProjectItem) =>
    activeImages[project.id] || project.image;

  const handleSelectImage = (projectId: string, imgUrl: string) => {
    setActiveImages((prev) => ({ ...prev, [projectId]: imgUrl }));
  };

  return (
    <section id="projects" className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="03"
        eyebrow="Selected Works"
        title={<>Selected works &amp; <span className="display-italic">architectures.</span></>}
        description="Production systems built for high transaction volumes, low latency and zero-downtime operation."
        action={
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl glass-pill">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-[11px] font-mono transition-colors duration-300 ${active ? 'text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      className="absolute inset-0 rounded-xl bg-luxury shadow-lg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </motion.button>
              );
            })}
          </div>
        }
      />

      {/* 1. HERO SPOTLIGHT PROJECT (Featured at top when 'All Projects' is selected) */}
      {selectedCategory === 'All Projects' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="luxury-card p-6 md:p-8 mb-14 border-white/10 relative overflow-hidden group shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Media Display in Luxury Browser Window Frame */}
            <div className="lg:col-span-7 browser-mockup cursor-pointer group/browser relative">
              {/* Browser Window Chrome Top Bar */}
              <div className="browser-header">
                <div className="browser-dots">
                  <span className="browser-dot bg-[#FF5F56]" />
                  <span className="browser-dot bg-[#FFBD2E]" />
                  <span className="browser-dot bg-[#27C93F]" />
                </div>
                <div className="browser-search-bar">
                  🔒 {featuredProject.liveUrl ? featuredProject.liveUrl.replace('https://', '') : 'production.api.verified'}
                </div>
                <div className="text-[10px] font-mono text-zinc-500">
                  {featuredProject.gallery ? `${featuredProject.gallery.length} Views` : 'v2.4'}
                </div>
              </div>

              {/* Viewport Frame */}
              <div
                className="relative aspect-video overflow-hidden bg-[#060608]"
                onClick={() => setActiveDrawerProject(featuredProject)}
              >
                {featuredProject.videoPreview && (
                  <video
                    src={featuredProject.videoPreview}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="absolute inset-0 z-[5] w-full h-full object-cover"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent pointer-events-none opacity-80" />

                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060608]/85 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: accent.hex }} />
                  <span>FLAGSHIP SPOTLIGHT #01</span>
                </div>
              </div>

              {/* Every screen is revealed inside the looping video preview */}

            </div>

            {/* Right Meta & Details */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3 text-[10px] font-mono tracking-wider text-zinc-500">
                <span className="display-font text-3xl leading-none" style={{ color: accent.hex }}>01</span>
                <span className="w-8 h-px bg-white/20" />
                <span className="text-luxury font-semibold">{featuredProject.category}</span>
                <span className="text-zinc-700">/</span>
                <span>{featuredProject.year}</span>
              </div>

              <h3 className="display-font text-3xl sm:text-4xl text-[#F5F1E8] leading-tight group-hover:text-luxury transition-colors">
                {featuredProject.title}
              </h3>

              <p className="mt-1 text-xs font-mono text-zinc-400">
                {featuredProject.tagline}
              </p>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed font-normal">
                {featuredProject.summary}
              </p>

              {/* Impact Metric Card */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#14141E] border border-white/5 flex items-center gap-2.5">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-mono text-zinc-200">
                  {featuredProject.impactMetrics}
                </span>
              </div>

              {/* Tech Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {featuredProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#181824] text-zinc-300 text-[11px] font-mono border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveDrawerProject(featuredProject)}
                  className={`shimmer-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold tracking-wide shadow-xl ${accent.buttonClass}`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Case Study & Endpoints</span>
                </motion.button>

                {featuredProject.liveUrl && (
                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#14141E] text-white border border-white/10 hover:border-white/30 font-medium text-xs tracking-wide transition-all shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-luxury" />
                    <span>Live Site</span>
                  </motion.a>
                )}

                {featuredProject.githubUrl && (
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-[#181824] text-zinc-300 border border-white/10 hover:text-white hover:border-white/30 transition-colors shadow-md"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* 2. LUXURY 2-COLUMN PROJECTS GALLERY GRID WITH STAGGER ENTRANCE */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {visibleProjects.map((project, idx) => {
            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                key={project.id}
                className="luxury-card p-6 flex flex-col justify-between group border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl"
              >
                <div>
                  {/* Media Card with Luxury Browser Frame + Direct Gallery Thumbnail Switcher */}
                  <div className="browser-mockup mb-5 group/card relative">
                    <div className="browser-header">
                      <div className="browser-dots">
                        <span className="browser-dot bg-[#FF5F56]" />
                        <span className="browser-dot bg-[#FFBD2E]" />
                        <span className="browser-dot bg-[#27C93F]" />
                      </div>
                      <div className="browser-search-bar">
                        🔒 {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.id}.api.internal`}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500">
                        {project.gallery ? `${project.gallery.length} Views` : 'v2.4'}
                      </div>
                    </div>

                    {/* Main Screen View */}
                    <div
                      className="relative aspect-video overflow-hidden bg-[#060608] cursor-pointer"
                      onClick={() => setActiveDrawerProject(project)}
                    >
                      {project.videoPreview && (
                        <video
                          src={project.videoPreview}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          className="absolute inset-0 z-[5] w-full h-full object-cover"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-60 pointer-events-none" />

                      <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-[#060608]/85 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300">
                        {project.category}
                      </div>

                      {project.videoPreview && (
                        <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-[#060608]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 text-luxury" />
                          <span>Cinematic Preview</span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 z-20 opacity-0 group-hover/card:opacity-100 transition-opacity bg-black/80 px-2.5 py-1 rounded-lg text-[10px] font-mono text-white backdrop-blur-md border border-white/10 flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3 text-luxury" />
                        <span>Click to inspect full architecture</span>
                      </div>
                    </div>

                    {/* All screens cycle slowly inside the video above */}
                  </div>

                  {/* Title & Tagline */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="display-font text-2xl text-[#F5F1E8] leading-none group-hover:text-luxury transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-600 shrink-0">{String(idx + 2).padStart(2, '0')} / {project.year}</span>
                  </div>

                  <p className="mt-1 text-xs font-mono text-zinc-400">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-xs text-zinc-300 leading-relaxed font-normal">
                    {project.summary}
                  </p>

                  {/* Impact Metric Strip */}
                  <div className="mt-3 py-1.5 px-3 rounded-lg bg-[#14141E] border border-white/5 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{project.impactMetrics}</span>
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md bg-[#181824] text-zinc-300 text-[10.5px] font-mono border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2.5 py-0.5 rounded-md bg-[#181824] text-zinc-400 text-[10.5px] font-mono">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDrawerProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-luxury hover:underline group-hover:translate-x-1 transition-transform"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Architecture Case Study</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-[#14141E] text-zinc-400 hover:text-white border border-white/5 transition-colors"
                        title="Source Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#14141E] text-zinc-200 hover:text-white border border-white/10 hover:border-white/25 transition-colors text-[11px] font-mono"
                        title="Open Live Site"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3 text-luxury" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {(hiddenCount > 0 || showAllProjects) && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setShowAllProjects((prev) => !prev)}
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-full glass-pill font-mono text-[10px] tracking-editorial uppercase text-zinc-300 hover:text-white transition-all"
          >
            {showAllProjects ? 'Show fewer projects' : `View all ${gridProjects.length} projects`}
            <span
              className="transition-transform duration-300 group-hover:translate-y-0.5"
              style={{ color: accent.hex }}
            >
              {showAllProjects ? '↑' : '↓'}
            </span>
          </button>
        </div>
      )}

      {/* 3. SLIDE-OVER ARCHITECTURE CASE STUDY DRAWER */}
      <AnimatePresence>
        {activeDrawerProject && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDrawerProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Slide-over Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="relative w-full max-w-2xl h-full bg-[#0C0C10] border-l border-white/10 shadow-2xl z-10 flex flex-col overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#12121A]">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: accent.hex }}
                  />
                  <div>
                    <h3 className="display-font text-2xl text-[#F5F1E8] leading-none">
                      {activeDrawerProject.title}
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-400">
                      {activeDrawerProject.category} // Case Study & Architecture
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveDrawerProject(null)}
                  aria-label="Close case study drawer"
                  className="p-2 rounded-xl bg-[#1C1C26] text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm text-zinc-300">
                {/* Hero Media Preview */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-xl">
                  <img
                    src={getActiveImage(activeDrawerProject)}
                    alt={activeDrawerProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Multi-Image Luxury Gallery Showcase */}
                {activeDrawerProject.gallery && activeDrawerProject.gallery.length > 1 && (
                  <div>
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-luxury" />
                      Production Architecture Views & User Flows
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      {activeDrawerProject.gallery.map((imgUrl, gIdx) => {
                        const isSelected = getActiveImage(activeDrawerProject) === imgUrl;
                        return (
                          <button
                            type="button"
                            key={gIdx}
                            className={`relative aspect-video rounded-xl overflow-hidden bg-[#060608] border group cursor-pointer shadow-md transition-all text-left ${isSelected
                              ? 'border-luxury ring-1 ring-luxury'
                              : 'border-white/10 hover:border-white/30'
                              }`}
                            onClick={() => handleSelectImage(activeDrawerProject.id, imgUrl)}
                          >
                            <img
                              src={imgUrl}
                              alt={`${activeDrawerProject.title} view ${gIdx + 1}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-mono text-zinc-300">
                              Flow {gIdx + 1}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Problem & Solution */}
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#13131A] border border-white/5">
                    <span className="text-xs font-mono font-bold text-luxury uppercase tracking-wider block mb-1">
                      Problem Statement
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                      {activeDrawerProject.caseStudy.problemStatement}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#13131A] border border-white/5">
                    <span className="text-xs font-mono font-bold text-luxury uppercase tracking-wider block mb-1">
                      Engineering Solution & Architecture
                    </span>
                    <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                      {activeDrawerProject.caseStudy.solutionArchitecture}
                    </p>
                  </div>
                </div>

                {/* Architecture Highlights Bullets */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-luxury" />
                    Key Architectural Pillars
                  </h4>
                  <ul className="space-y-2">
                    {activeDrawerProject.architectureDetails.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-luxury mt-0.5 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key REST / System Endpoints */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-luxury" />
                    Core API Endpoints
                  </h4>
                  <div className="space-y-2 font-mono text-xs">
                    {activeDrawerProject.keyEndpoints.map((ep, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#060608] border border-white/5 flex flex-col gap-1"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${ep.method === 'GET'
                              ? 'bg-blue-500/10 text-blue-400'
                              : ep.method === 'POST'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'bg-amber-500/10 text-amber-400'
                              }`}
                          >
                            {ep.method}
                          </span>
                          <span className="text-white font-medium">{ep.path}</span>
                        </div>
                        <span className="text-[11px] text-zinc-400">{ep.description}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Database & Performance Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#13131A] border border-white/5">
                    <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5 mb-1">
                      <Database className="w-3.5 h-3.5 text-luxury" />
                      Database Design
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      {activeDrawerProject.caseStudy.databaseDesign}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#13131A] border border-white/5">
                    <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5 mb-1">
                      <Cpu className="w-3.5 h-3.5 text-luxury" />
                      Performance Benchmark
                    </span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      {activeDrawerProject.caseStudy.performanceHighlights}
                    </p>
                  </div>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="p-6 border-t border-white/10 bg-[#12121A] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-500">
                  Ready to deploy a similar system?
                </span>
                <div className="flex items-center gap-3">
                  {activeDrawerProject.liveUrl && (
                    <a
                      href={activeDrawerProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#181822] text-white border border-white/10 hover:border-white/30 text-xs font-mono"
                    >
                      <span>Open Live App</span>
                      <ExternalLink className="w-3.5 h-3.5 text-luxury" />
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() => setActiveDrawerProject(null)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg ${accent.buttonClass}`}
                  >
                    Schedule Technical Call
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
