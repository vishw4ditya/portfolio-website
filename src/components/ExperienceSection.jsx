import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EDITORIAL_EASE, SectionHeading, SkeletonCard, WaveText } from './MotionPrimitives';

export default function ExperienceSection() {
  const { experiences, loading } = usePortfolio();

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#171717] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="04 / WORK HISTORY"
          title="PROFESSIONAL EXPERIENCE"
        />

        {loading && experiences.length === 0 ? (
          <SkeletonCard className="h-64" />
        ) : experiences.length === 0 ? (
          <div className="p-10 text-center border border-white/10 bg-[#222222] text-zinc-400">
            No experience entries published yet.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                className="relative p-6 sm:p-8 bg-[#222222] border border-white/10 hover:border-[#E86648]/60 transition-colors"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-8 w-3.5 h-3.5 rounded-full bg-[#E86648] ring-4 ring-[#171717]"
                />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="flex items-start gap-4">
                    {exp.companyLogoUrl ? (
                      <img
                        src={exp.companyLogoUrl}
                        alt={exp.company}
                        className="w-12 h-12 object-contain bg-[#171717] p-1.5 border border-white/10"
                      />
                    ) : (
                      <div className="w-12 h-12 flex items-center justify-center bg-[#171717] border border-white/10 text-[#E86648] shrink-0">
                        <Building2 className="w-6 h-6" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl text-white uppercase tracking-wide">
                        <WaveText text={exp.company} />
                      </h3>
                      <p className="text-base font-medium text-[#E86648] mt-0.5">
                        {exp.role}
                        {exp.employmentType ? ` · ${exp.employmentType}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#171717] border border-white/10 text-xs font-medium uppercase tracking-widest text-zinc-300 self-start">
                    <Calendar className="w-3.5 h-3.5 text-[#E86648]" />
                    <span>
                      {exp.startDate} – {exp.endDate || 'Present'}
                    </span>
                  </div>
                </div>

                {exp.description && (
                  <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {exp.description}
                  </p>
                )}

                {Array.isArray(exp.responsibilities) && exp.responsibilities.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#E86648] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {Array.isArray(exp.technologies) && exp.technologies.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-[#171717] text-zinc-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
