import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (target) {
        const clickable = target.closest('button, a, input, textarea, select, [role="button"], .cursor-pointer');
        setIsPointer(!!clickable);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Ambient Ring synced to active Luxury Theme Accent */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border mix-blend-screen"
        animate={{
          x: position.x - (isPointer ? 24 : 16),
          y: position.y - (isPointer ? 24 : 16),
          width: isPointer ? 48 : 32,
          height: isPointer ? 48 : 32,
          scale: isClicking ? 0.82 : 1,
          borderColor: isPointer ? 'var(--color-accent)' : 'rgba(255, 255, 255, 0.3)',
          backgroundColor: isPointer ? 'var(--color-accent-glow)' : 'transparent',
        }}
        transition={{ type: 'spring', damping: 26, stiffness: 280, mass: 0.45 }}
      />

      {/* Precision Center Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full bg-white shadow-[0_0_10px_var(--color-accent)]"
        animate={{
          x: position.x - 2.5,
          y: position.y - 2.5,
          width: 5,
          height: 5,
          scale: isPointer ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 32, stiffness: 420 }}
      />
    </>
  );
};
