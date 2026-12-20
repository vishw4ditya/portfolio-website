import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, MagneticWrap } from './MotionPrimitives';

export default function Hero() {
  const { profile } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollY } = useScroll();
  const nameDriftX = useTransform(scrollY, [0, 600], [0, -60]);

  const roleLabel = profile?.roleLabel || 'FULL-STACK DEVELOPER';
  const line1 = profile?.heroHeadlineLine1 || 'BUILDING';
  const line2 = profile?.heroHeadlineLine2 || 'DIGITAL';
  const line3 = profile?.heroHeadlineLine3 || 'EXPERIENCES.';
  const fullName = profile?.fullName || 'ADITYA VISHWAKARMA';
  const ctaText = profile?.ctaText || 'HIRE ME NOW';
  const hasPortrait = Boolean(profile?.portraitUrl && !imgError);

  const headlineLines = [
    { text: line1, highlight: true },
    { text: line2, highlight: false },
    { text: line3, highlight: false },
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-8 flex flex-col justify-between overflow-hidden bg-[#171717] bg-grain"
    >
      {/* Subtle ambient background glow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.16, 0.24, 0.16],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#E86648] blur-[140px]"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-6 lg:pt-10">
        {/* Left Column: Role Label & Oversized Condensed Headline */}
        <div className="lg:col-span-6 flex flex-col justify-center z-20">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
            className="flex items-center gap-2.5 mb-5"
          >
            <span className="inline-block w-2 h-2 bg-[#E86648]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] text-zinc-400 uppercase">
              {roleLabel}
            </span>
          </motion.div>

          <h1 className="font-display uppercase leading-[0.88] tracking-tight text-[clamp(3.6rem,9vw,6.8rem)]">
            {headlineLines.map((line, lineIdx) => (
              <span key={line.text + lineIdx} className="block overflow-hidden">
                <span className={`inline-block ${line.highlight ? 'text-white' : 'text-zinc-500'}`}>
                  {Array.from(line.text).map((char, charIdx) => (
                    <motion.span
                      key={`${char}-${charIdx}`}
                      initial={
                        prefersReduced
                          ? false
                          : { y: '110%', opacity: 0 }
                      }
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.14 + lineIdx * 0.12 + charIdx * 0.022,
                        ease: [0.7, 0, 0.15, 1],
                      }}
                      className="inline-block whitespace-pre"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </span>
            ))}
          </h1>

          {/* Mobile/Tablet Quick Meta */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-md text-sm sm:text-base text-zinc-400 leading-relaxed"
          >
            Crafting scalable MERN stack applications, role-based dashboards, and
            cloud-powered interfaces with clean engineering precision.
          </motion.p>
        </div>

        {/* Right Column: Circular Orange Gradient Backdrop + Portrait */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
          <div className="relative w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] lg:w-[460px] lg:h-[460px] flex items-center justify-center">
            {/* Circular Orange/Brown Gradient Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? false : { scale: 0.88, opacity: 0 }}
              animate={
                prefersReduced
                  ? { scale: 1, opacity: 1 }
                  : {
                      scale: 1,
                      opacity: 1,
                      rotate: [0, 6, 0],
                    }
              }
              transition={{
                scale: { duration: 0.9, ease: EDITORIAL_EASE },
                opacity: { duration: 0.8 },
                rotate: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(145deg, #E86648 0%, #9E3F29 42%, #2B1A16 82%, #191919 100%)',
                boxShadow: '0 30px 90px -20px rgba(232, 102, 72, 0.35)',
              }}
            />

            {/* Portrait Container */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EDITORIAL_EASE }}
              className={`relative z-10 overflow-hidden flex items-end justify-center ${
                hasPortrait
                  ? 'w-[96%] h-[96%] rounded-full border border-white/10 bg-[#171717]'
                  : 'w-[86%] h-[86%] rounded-full border border-white/10 bg-[#1B1B1B]/40 backdrop-blur-[2px]'
              }`}
            >
              {hasPortrait ? (
                <img
                  src={profile.portraitUrl}
                  alt={fullName}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                /* Polished Architectural Placeholder when portraitUrl is not yet uploaded */
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-b from-transparent via-[#1C1C1C]/50 to-[#171717]/90">
                  <div className="w-20 h-20 rounded-full border border-[#E86648]/40 bg-[#222222]/80 flex items-center justify-center mb-4">
                    <Code2 className="w-9 h-9 text-[#E86648]" />
                  </div>
                  <span className="font-display text-5xl sm:text-6xl tracking-wider text-white/90">
                    AV
                  </span>
                  <span className="mt-2 text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                    MERN &amp; Cloud Architect
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Oversized Name + Overlapping Circular CTA */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 mt-8 lg:mt-4">
        {/* Overlapping Circular Orange CTA ("HIRE ME NOW") */}
        <div className="relative lg:absolute lg:left-[38%] lg:-top-10 z-30 flex justify-start mb-4 lg:mb-0">
          <MagneticWrap strength={0.3}>
            <motion.button
              type="button"
              onClick={scrollToContact}
              data-cursor="CONTACT"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={prefersReduced ? undefined : { scale: 1.06 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#E86648] hover:bg-[#F27A5E] text-white flex flex-col items-center justify-center gap-1 shadow-[0_18px_45px_rgba(232,102,72,0.45)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-center leading-tight px-2">
                {ctaText}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </MagneticWrap>
        </div>

        {/* Oversized Full Name Display */}
        <div className="overflow-hidden border-t border-white/10 pt-3">
          <motion.div
            style={prefersReduced ? undefined : { x: nameDriftX }}
            initial={prefersReduced ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EDITORIAL_EASE }}
          >
            <p className="font-display text-white uppercase leading-[0.84] tracking-tight text-[clamp(3.3rem,11.6vw,9.8rem)] whitespace-nowrap select-none">
              {fullName}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
