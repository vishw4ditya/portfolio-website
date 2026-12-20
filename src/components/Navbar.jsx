import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MagneticWrap, WaveText } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'WORKS', target: 'works' },
  { label: 'ABOUT', target: 'about' },
  { label: 'EXPERIENCE', target: 'experience' },
  { label: 'CONTACT', target: 'contact' },
];

export default function Navbar() {
  const { profile } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (targetId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const monogram = (profile?.monogram || 'ADITYA').toUpperCase();
  const firstPart = monogram.slice(0, 2);
  const accentChar = monogram.slice(2, 3);
  const restPart = monogram.slice(3);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#171717]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Monogram */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="font-display text-2xl sm:text-3xl tracking-wider text-white flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86648] cursor-pointer"
          aria-label="Aditya Vishwakarma Home"
        >
          <span>{firstPart}</span>
          {accentChar && <span className="text-[#E86648]">{accentChar}</span>}
          <span>{restPart}</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleNavClick(item.target)}
              className="group relative py-1 text-xs font-medium tracking-[0.2em] text-zinc-300 hover:text-white transition-colors uppercase cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86648]"
            >
              <WaveText text={item.label} />
              <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#E86648] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right CTA: LET'S TALK (matching Portix reference) */}
        <div className="hidden md:block">
          <MagneticWrap strength={0.2}>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="group flex items-center border border-white/15 bg-[#1D1D1D]/80 hover:border-[#E86648]/70 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86648]"
            >
              <span className="flex items-center justify-center w-9 h-9 bg-[#E86648] text-white transition-transform duration-300 group-hover:bg-[#F27A5E]">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
              <span className="px-4 text-[11px] font-semibold tracking-[0.18em] text-white uppercase">
                LET&apos;S TALK
              </span>
            </button>
          </MagneticWrap>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-zinc-200 hover:text-[#E86648] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86648]"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#191919] border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavClick(item.target)}
                  className="text-left font-display text-3xl tracking-wider text-zinc-200 hover:text-[#E86648] transition-colors"
                >
                  <WaveText text={item.label} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-2 flex items-center justify-between border border-white/15 bg-[#222222] pr-4"
              >
                <span className="flex items-center justify-center w-11 h-11 bg-[#E86648] text-white">
                  <ArrowRight className="w-5 h-5" />
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] text-white uppercase">
                  LET&apos;S TALK
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
