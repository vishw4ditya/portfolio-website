import { motion } from 'framer-motion';
import { Briefcase, MapPin, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, RevealSection, SectionHeading, WordIlluminateText } from './MotionPrimitives';

export default function AboutSection() {
  const { profile, experiences } = usePortfolio();
  const currentRole = experiences?.[0];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#191919] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="CRAFTING SYSTEMS THAT SCALE"
          rightElement={
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-[#E86648]" />
              <span>{profile?.location || 'Maharajganj, Uttar Pradesh, India'}</span>
            </div>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <RevealSection className="lg:col-span-5">
            <WordIlluminateText
              text={profile?.aboutTitle || 'ENGINEERING SCALABLE WEB SYSTEMS WITH PRECISION.'}
              className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.02] uppercase tracking-wide"
            />

            {/* Current Role Highlight Card */}
            {currentRole && (
              <div className="mt-8 p-6 bg-[#222222] border border-white/10 hover:border-[#E86648]/50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E86648]">
                    <Briefcase className="w-3.5 h-3.5" />
                    Current Role
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-zinc-400">
                    {currentRole.startDate} – {currentRole.endDate}
                  </span>
                </div>
                <p className="font-display text-2xl text-white tracking-wide uppercase">
                  {currentRole.company}
                </p>
                <p className="text-sm text-zinc-300 mt-1">{currentRole.role}</p>
              </div>
            )}
          </RevealSection>

          {/* Right Narrative + Technical Interests */}
          <RevealSection delay={0.12} className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
              {profile?.aboutSummary}
            </p>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {profile?.aboutJourney}
            </p>

            {/* Technical Interests */}
            {Array.isArray(profile?.aboutInterests) && profile.aboutInterests.length > 0 && (
              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#E86648]" />
                  <span>Technical Focus &amp; Interests</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {profile.aboutInterests.map((interest, idx) => (
                    <motion.span
                      key={interest}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                      className="px-3.5 py-2 text-xs font-medium tracking-wide bg-[#222222] text-zinc-200 border border-white/10 hover:border-[#E86648]/60 hover:text-white transition-colors"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
