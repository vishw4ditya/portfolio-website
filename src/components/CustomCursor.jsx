import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor({ enabled = true }) {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.35 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled || prefersReduced) return;
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateDevice = () => setIsDesktopPointer(mediaQuery.matches);
    updateDevice();
    mediaQuery.addEventListener('change', updateDevice);
    return () => mediaQuery.removeEventListener('change', updateDevice);
  }, [enabled, prefersReduced]);

  useEffect(() => {
    if (!isDesktopPointer) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target?.closest?.('a, button, [data-cursor]');
      if (target) {
        setIsHovering(true);
        setCursorLabel(target.getAttribute('data-cursor') || '');
      } else {
        setIsHovering(false);
        setCursorLabel('');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isDesktopPointer, mouseX, mouseY, visible]);

  if (!isDesktopPointer || !enabled || prefersReduced || !visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden lg:flex items-center justify-center"
      style={{ x: smoothX, y: smoothY }}
    >
      <motion.div
        animate={{
          width: cursorLabel ? 76 : isHovering ? 42 : 16,
          height: cursorLabel ? 76 : isHovering ? 42 : 16,
          backgroundColor: cursorLabel ? '#E86648' : isHovering ? 'rgba(232, 102, 72, 0.25)' : '#FFFFFF',
          borderWidth: isHovering && !cursorLabel ? 1.5 : 0,
          borderColor: '#E86648',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="rounded-full flex items-center justify-center text-[10px] font-bold tracking-widest uppercase text-white"
      >
        {cursorLabel && <span>{cursorLabel}</span>}
      </motion.div>
    </motion.div>
  );
}
