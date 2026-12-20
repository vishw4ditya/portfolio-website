import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading, SkeletonCard } from './MotionPrimitives';

export default function SkillsSection() {
  const { skills, loading } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('ALL');

  const categories = ['ALL', ...skills.map((s) => s.category)];
  const visibleGroups =
    activeCategory === 'ALL'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#171717] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="02 / CAPABILITIES"
          title="SKILLS & TECHNOLOGIES"
          rightElement={
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Production Stack &amp; Core CS Foundations
            </p>
          }
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-12"
          role="tablist"
          aria-label="Skill categories"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E86648] text-white border-[#E86648]'
                    : 'bg-[#222222] text-zinc-300 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading && skills.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} className="h-44" />
            ))}
          </div>
        ) : visibleGroups.length === 0 ? (
          <div className="p-10 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No skill categories published yet.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleGroups.map((group, idx) => (
                <motion.div
                  key={group.id || group.category}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  className="group p-6 bg-[#222222] border border-white/10 hover:border-[#E86648]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
                      <h3 className="font-display text-2xl tracking-wider text-white uppercase">
                        {group.category}
                      </h3>
                      <span className="text-xs font-mono text-[#E86648]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(group.items || []).map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-xs font-medium bg-[#171717] text-zinc-200 border border-white/10 group-hover:border-white/20 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
