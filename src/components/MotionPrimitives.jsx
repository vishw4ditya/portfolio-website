import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
export const SAINT_EASE = [0.7, 0, 0.15, 1];

/**
 * Scroll-triggered editorial reveal wrapper.
 */
export function RevealSection({ children, className = '', delay = 0, y = 28 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * FalseSaint-inspired per-character wave lift on hover with color illumination.
 */
export function WaveText({ text = '', className = '' }) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-block ${className}`}
    >
      {chars.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className="inline-block whitespace-pre"
          animate={
            hovered
              ? { y: [0, -5, 0] }
              : { y: 0 }
          }
          transition={{
            duration: 0.42,
            delay: hovered ? idx * 0.018 : 0,
            ease: [0.2, 0.7, 0.2, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * FalseSaint-inspired clip-path masked text reveal.
 */
export function KineticClipReveal({ children, className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0, y: 18 }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, delay, ease: SAINT_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * FalseSaint-inspired word-by-word illumination from muted grey to crisp white on scroll.
 */
export function WordIlluminateText({ text = '', className = '' }) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ color: '#52525B', opacity: 0.65 }}
          whileInView={{ color: '#FFFFFF', opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.45,
            delay: Math.min(idx * 0.035, 0.9),
            ease: 'easeOut',
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

/**
 * Section header with orange square indicator, uppercase eyebrow, and clip-revealed Bebas Neue title.
 */
export function SectionHeading({ eyebrow, title, rightElement = null }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-6 mb-12">
      <div>
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-zinc-400 mb-3"
        >
          <span className="inline-block w-2 h-2 bg-[#E86648]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.div>
        <KineticClipReveal delay={0.05}>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-white uppercase">
            {title}
          </h2>
        </KineticClipReveal>
      </div>
      {rightElement && <div>{rightElement}</div>}
    </div>
  );
}

/**
 * Magnetic button/element wrapper for desktop pointer devices.
 */
export function MagneticWrap({ children, className = '', strength = 0.25 }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reusable loading skeleton block.
 */
export function SkeletonCard({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-sm bg-[#222222] border border-white/5 ${className}`}
      aria-hidden="true"
    />
  );
}
