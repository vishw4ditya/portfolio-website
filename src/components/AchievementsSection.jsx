import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading } from './MotionPrimitives';

export default function AchievementsSection() {
  const { achievements } = usePortfolio();

  return (
    <section id="achievements" className="py-24 sm:py-32 bg-[#191919] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="07 / RECOGNITION" title="ACHIEVEMENTS" />

        {achievements.length === 0 ? (
          <div className="p-10 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No achievements published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="p-6 sm:p-8 bg-[#222222] border border-white/10 hover:border-[#E86648] transition-colors flex items-start gap-5"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[#171717] border border-white/10 text-[#E86648] shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  {item.year && (
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E86648]">
                      {item.year}
                    </span>
                  )}
                  <h3 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide mt-1">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
