import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import { LuxuryThemeProvider } from './hooks/useLuxuryTheme';
import { LuxuryHeaderHUD } from './components/ui/LuxuryHeaderHUD';
import { LuxuryHeroSection } from './components/sections/LuxuryHeroSection';
import { LuxuryMetricsAndMarquee } from './components/sections/LuxuryMetricsAndMarquee';
import { LuxuryProjectsSection } from './components/sections/LuxuryProjectsSection';
import { LuxuryAboutBentoSection } from './components/sections/LuxuryAboutBentoSection';
import { LuxuryExperienceSection } from './components/sections/LuxuryExperienceSection';
import { LuxuryContactSection } from './components/sections/LuxuryContactSection';
import { LuxuryFooter } from './components/ui/LuxuryFooter';
import { CustomCursor } from './components/ui/CustomCursor';
import { AdminDashboard } from './components/admin/AdminDashboard';
import './app/globals.css';

export function App() {
  const isAdminRoute = window.location.pathname.startsWith('/admin');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Initialize Lenis smooth scroll on the public site only
  useEffect(() => {
    if (isAdminRoute) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isAdminRoute]);

  return (
    <LuxuryThemeProvider>
      {isAdminRoute ? (
        <AdminDashboard />
      ) : (
      <div className="relative min-h-screen bg-transparent text-zinc-100 overflow-x-hidden selection:bg-[#D4AF37] selection:text-black">
        {/* Top Smooth Reading Scroll Progress Bar */}
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />

        {/* Editorial vignette + fine film grain */}
        <div className="site-vignette" />
        <div className="film-grain" />

        {/* Custom Subtle Magnetic Cursor */}
        <CustomCursor />

        {/* Top Floating Luxury Header HUD */}
        <LuxuryHeaderHUD />

        {/* 1. Luxury Hero Section */}
        <LuxuryHeroSection />

        {/* 2. Signature Metrics & Infinite Stack Marquee */}
        <LuxuryMetricsAndMarquee />

        {/* 3. Flagship Projects Showcase & Slide-Over Architecture Drawer */}
        <LuxuryProjectsSection />

        {/* 4. About & Executive Profile Bento Grid */}
        <LuxuryAboutBentoSection />

        {/* 5. Career Experience Timeline */}
        <LuxuryExperienceSection />

        {/* 6. Contact Concierge with 2-Step OTP Verification */}
        <LuxuryContactSection />

        {/* 7. Minimalist Luxury Footer */}
        <LuxuryFooter />
      </div>
      )}
    </LuxuryThemeProvider>
  );
}

export default App;

